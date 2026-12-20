// Lab Kit: shared engine for Bryan's virtual science labs.
// Each experiment page loads lab-kit.css + this file, then calls LabKit.start(config).
// Everything runs in the browser: rule-based coach, no AI APIs, progress saved in localStorage.
//
// config = {
//   id, emoji, title, subtitle, topicLabel,            // text for banner + saved mistakes
//   initial: { ...setup values },                       // starting state for the controls
//   controls: [ { type: "chips", key, label, options: [{ id, label }] },
//               { type: "slider", key, label, min, max, step, unit } ],
//   predict: { question: html, options: [{ id, label }] },
//   canvasTitle, canvasHeight,
//   compute(s) -> plain object of results (one trial),
//   draw(ctx, width, height, s, r),
//   readout(r) -> string for the canvas bar,
//   foot: { label, value(r) },
//   table: [ { h, v(trial) } ],
//   logMsg(r, n) -> string,
//   missions: [ { text, check(s, r, trials) } ],
//   coach: { compare(pred, s, r) -> { reply, score }, conclude(trials) -> { reply, tip }, chat(low, s, r) -> string },
//   quick: [ { label, msg } ],
//   psle: { question, points: [ { label, any: [phrases] } ], weak, strong, model, saveQ, good },
//   greeting
// }
(function () {
  "use strict";

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function loadJSON(key, fallback) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
  }
  const $ = id => document.getElementById(id);

  function start(cfg) {
    const LS = k => `bryan_${cfg.id}_lab_${k}_v1`;
    const state = Object.assign({}, cfg.initial, {
      prediction: null,
      points: Number(localStorage.getItem(LS("points")) || 0),
      trials: loadJSON(LS("trials"), []),
      mistakes: loadJSON(LS("mistakes"), []),
      missionIndex: 0,
      missionDone: false,
      lastDraft: "",
      lastTip: ""
    });
    const results = () => cfg.compute(state);

    function save() {
      try {
        localStorage.setItem(LS("trials"), JSON.stringify(state.trials));
        localStorage.setItem(LS("mistakes"), JSON.stringify(state.mistakes));
        localStorage.setItem(LS("points"), String(state.points));
      } catch { /* ignore storage quota issues */ }
    }

    // ---------- Build page ----------
    const controlsHTML = cfg.controls.map(c => {
      if (c.type === "chips") {
        return `<div class="chips"><strong style="font-size:13px; margin-right:4px;">${c.label}</strong>${
          c.options.map(o => `<button type="button" class="pill sm" aria-pressed="${String(state[c.key] === o.id)}" data-ctl="${c.key}" data-val="${esc(o.id)}">${o.label}</button>`).join("")
        }</div>`;
      }
      return "";
    }).join("");
    const sliders = cfg.controls.filter(c => c.type === "slider");
    const slidersHTML = sliders.length ? `<div class="sliders">${sliders.map(c => `
      <label class="slider-label">
        <div class="slider-head"><span>${c.label}</span><span id="val-${c.key}"></span></div>
        <input id="sl-${c.key}" data-slider="${c.key}" type="range" min="${c.min}" max="${c.max}" step="${c.step || 1}" value="${state[c.key]}" />
      </label>`).join("")}</div>` : "";

    document.body.innerHTML = `
  <div class="wrap">
    <div class="topbar">
      <a class="back" href="science.html">← Bryan's Science Lab</a>
      <div class="status-row"><span id="xpBadge" class="lab-badge yellow">⭐ 0 Lab Points</span></div>
    </div>

    <div class="banner">
      <div>
        <h1><span class="dot"></span> ${cfg.emoji} ${cfg.title}</h1>
        <p>${cfg.subtitle}</p>
      </div>
      <button id="newMissionBtn" type="button" class="pill sm">🎲 New Mission</button>
    </div>

    <div class="mission">
      <span id="missionText"></span>
      <span id="missionStatus" class="lab-badge">In progress</span>
    </div>

    <div class="panel">
      <div class="tabs" role="tablist">
        <button type="button" class="pill" aria-pressed="true" data-tab="lab">🧪 Experiment + Lab Buddy</button>
        <button type="button" class="pill" aria-pressed="false" data-tab="table">📊 Data Log (<span id="trialCount">0</span>)</button>
        <button type="button" class="pill" aria-pressed="false" data-tab="psle">📝 PSLE Explain</button>
        <button type="button" class="pill" aria-pressed="false" data-tab="mistakes">📒 Lab Mistakes (<span id="mistakeCount">0</span>)</button>
      </div>

      <section id="tab-lab">
        <div class="lab-grid">
          <div>
            <div class="out">
              <div class="flex-between">
                <h3>Step 1 · Predict first!</h3>
                <span id="predictBadge" class="small-mute">Pick one before testing</span>
              </div>
              <p style="margin:4px 0 8px; font-size:14px; font-weight:700;">${cfg.predict.question}</p>
              <div class="chips">${cfg.predict.options.map(o => `<button type="button" class="pill sm" aria-pressed="false" data-pred="${esc(o.id)}">${o.label}</button>`).join("")}</div>
            </div>

            <div class="canvas-box">
              <div class="canvas-bar">
                <span>${cfg.canvasTitle}</span>
                <span id="liveReadout" class="readout"></span>
              </div>
              <canvas id="labCanvas" class="lab-canvas" style="height:${cfg.canvasHeight || 225}px"></canvas>
            </div>

            <div class="controls">
              ${controlsHTML}
              ${slidersHTML}
              <div class="ctrl-foot">
                <div class="small-mute">${cfg.foot.label}: <strong id="footVal" style="color:var(--ink);"></strong></div>
                <div class="chips">
                  <button id="checkPredBtn" type="button" class="btn purple">🔍 Check Prediction</button>
                  <button id="logTrialBtn" type="button" class="btn yellow">+ Log Trial</button>
                </div>
              </div>
            </div>
          </div>

          <div class="buddy">
            <div class="buddy-head">
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:24px;">🦉</span>
                <div>
                  <strong>Prof. Hoot — Lab Buddy</strong>
                  <small>Sees your live setup &amp; coaches gently</small>
                </div>
              </div>
              <span class="lab-badge yellow" style="font-size:11.5px; padding:2px 9px;">Socratic</span>
            </div>
            <div id="chatBox" class="buddy-msgs"></div>
            <div class="quick-row">
              ${(cfg.quick || []).map(q => `<button type="button" class="pill sm" data-quick="${esc(q.msg)}">${q.label}</button>`).join("")}
            </div>
            <form id="chatForm" class="chat-form">
              <input id="chatInput" type="text" maxlength="500" placeholder="Ask Prof. Hoot anything…" />
              <button id="chatSendBtn" type="submit" class="btn yellow">Send</button>
            </form>
          </div>
        </div>
      </section>

      <section id="tab-table" class="hidden">
        <div class="flex-between">
          <h3 style="margin:0; font-family:var(--display); font-size:22px;">My Experiment Data Log</h3>
          <div class="chips">
            <button id="clearTrialsBtn" type="button" class="pill sm">Clear log</button>
            <button id="concludeBtn" type="button" class="btn purple">✨ Write My Conclusion</button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="res">
            <thead><tr><th>#</th>${cfg.table.map(c => `<th>${c.h}</th>`).join("")}</tr></thead>
            <tbody id="trialTableBody"></tbody>
          </table>
        </div>
        <div id="conclusionBox" class="out hidden" style="margin-top:12px;"></div>
      </section>

      <section id="tab-psle" class="hidden">
        <div class="out">
          <div style="font-size:12.5px; font-weight:800; color:var(--energy);">PSLE Open-Ended Question (${cfg.psle.points.length} marks)</div>
          <p style="margin:4px 0 0; font-weight:800; font-size:15.5px;">${cfg.psle.question}</p>
        </div>
        <div class="chips" style="margin-top:10px;">
          <span class="small-mute">Try a sample:</span>
          <button type="button" class="pill sm" data-sample="weak">Weak answer</button>
          <button type="button" class="pill sm" data-sample="strong">Strong answer</button>
        </div>
        <textarea id="psleInput" class="psle" rows="4" maxlength="600" placeholder="Type your PSLE explanation here…"></textarea>
        <div class="chips">
          <button id="gradePsleBtn" type="button" class="btn purple">📝 Mark My Answer (PSLE Style)</button>
          <button id="saveMistakeBtn" type="button" class="btn yellow hidden">📒 Save to Lab Mistakes</button>
        </div>
        <div id="psleFeedback" class="fb hidden"></div>
      </section>

      <section id="tab-mistakes" class="hidden">
        <div class="flex-between" style="margin-bottom:10px;">
          <h3 style="margin:0; font-family:var(--display); font-size:22px;">📒 Saved Lab Mistakes</h3>
          <div class="chips">
            <a class="pill sm" href="science-mistakes.html" style="text-decoration:none;">Open School Paper Mistakes →</a>
            <button id="clearMistakesBtn" type="button" class="pill sm">Clear all</button>
          </div>
        </div>
        <p class="small-mute" style="margin:0 0 12px;">
          Saved in your browser on this device so Bryan can revisit weak open-ended explanations before exams.
        </p>
        <div id="mistakesList"></div>
      </section>
    </div>
  </div>`;

    // ---------- Drawing ----------
    const canvas = $("labCanvas");
    const ctx = canvas.getContext("2d");

    function drawScene() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return; // tab hidden
      const width = Math.max(300, rect.width);
      const height = cfg.canvasHeight || 225;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const r = results();
      cfg.draw(ctx, width, height, state, r);
      sliders.forEach(c => { $(`val-${c.key}`).textContent = `${state[c.key]}${c.unit ? " " + c.unit : ""}`; });
      $("liveReadout").textContent = cfg.readout(r);
      $("footVal").textContent = cfg.foot.value(r);
    }

    // ---------- UI helpers ----------
    const chatBox = $("chatBox");
    function addMsg(sender, text) {
      const div = document.createElement("div");
      div.className = `msg ${sender}`;
      div.innerHTML = `<div class="who">${sender === "ai" ? "Prof. Hoot" : "Bryan"}</div><div>${esc(text)}</div>`;
      chatBox.appendChild(div);
      chatBox.scrollTop = chatBox.scrollHeight;
      return div;
    }
    function awardPoints(n) {
      state.points += n;
      save();
      $("xpBadge").textContent = `⭐ ${state.points} Lab Points`;
    }
    function showMission() {
      $("missionText").textContent = cfg.missions[state.missionIndex].text;
      const st = $("missionStatus");
      st.textContent = "In progress";
      st.className = "lab-badge";
    }
    function checkMission() {
      const cur = cfg.missions[state.missionIndex];
      if (!state.missionDone && cur.check(state, results(), state.trials)) {
        state.missionDone = true;
        awardPoints(20);
        const st = $("missionStatus");
        st.textContent = "✅ Complete! (+20 pts)";
        st.className = "lab-badge green";
        addMsg("ai", "WOO-HOO! You completed your mission! Click 🎲 New Mission for another one, or test your skills in the PSLE Explain tab.");
      }
    }
    function renderTrials() {
      $("trialCount").textContent = state.trials.length;
      const body = $("trialTableBody");
      if (!state.trials.length) {
        body.innerHTML = `<tr><td colspan="${cfg.table.length + 1}" style="text-align:center; color:var(--mute); padding:18px;">No trials logged yet! Click <strong>+ Log Trial</strong> on the Experiment tab.</td></tr>`;
        return;
      }
      body.innerHTML = state.trials.map((t, i) => `<tr><td><strong>${i + 1}</strong></td>${
        cfg.table.map(c => `<td>${esc(c.v(t))}</td>`).join("")}</tr>`).join("");
    }
    function renderMistakes() {
      $("mistakeCount").textContent = state.mistakes.length;
      const box = $("mistakesList");
      if (!state.mistakes.length) {
        box.innerHTML = `<div class="out" style="text-align:center; color:var(--mute);">Nothing saved yet! Try the <strong>PSLE Explain</strong> tab and save any tricky answer here.</div>`;
        return;
      }
      box.innerHTML = state.mistakes.map((m, i) => `
        <div class="mistake-card">
          <div class="flex-between">
            <strong style="color:var(--energy);">${esc(m.topic)}</strong>
            <span style="color:#CF3F3F; font-weight:800;">Needs redo</span>
          </div>
          <div style="font-weight:800; margin-top:4px;">Q${i + 1}: ${esc(m.q)}</div>
          <div class="small-mute" style="margin-top:2px;">Your draft: "${esc(m.yourAns)}"</div>
          <div class="tip"><strong>Tip:</strong> ${esc(m.tip)}</div>
        </div>`).join("");
    }

    // ---------- PSLE marking (keyword based) ----------
    function gradePsle(ans) {
      const low = ans.toLowerCase();
      const missing = [];
      let score = 0;
      cfg.psle.points.forEach(p => {
        if (p.any.some(k => low.includes(k))) score += 1; else missing.push(p.label);
      });
      return { score, missing };
    }

    // ---------- Events ----------
    document.querySelectorAll("[data-slider]").forEach(input => {
      input.addEventListener("input", () => {
        state[input.dataset.slider] = Number(input.value);
        drawScene();
        checkMission();
      });
    });
    document.querySelectorAll("[data-ctl]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.ctl;
        state[key] = btn.dataset.val;
        document.querySelectorAll(`[data-ctl="${key}"]`).forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
        drawScene();
        checkMission();
      });
    });
    document.querySelectorAll("[data-pred]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.prediction = btn.dataset.pred;
        document.querySelectorAll("[data-pred]").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
        const badge = $("predictBadge");
        badge.textContent = "Locked in! Now test it";
        badge.style.color = "var(--purple)";
      });
    });
    $("checkPredBtn").addEventListener("click", () => {
      if (!state.prediction) {
        addMsg("ai", "Pick a prediction in Step 1 first — real scientists always guess before checking!");
        return;
      }
      const opt = cfg.predict.options.find(o => o.id === state.prediction);
      addMsg("kid", `Check my prediction: "${opt ? opt.label : state.prediction}"`);
      const res = cfg.coach.compare(state.prediction, state, results());
      addMsg("ai", res.reply);
      if (res.score === 1) awardPoints(10);
      checkMission();
    });
    $("logTrialBtn").addEventListener("click", () => {
      const r = results();
      state.trials.push(r);
      save();
      awardPoints(5);
      renderTrials();
      addMsg("ai", `${cfg.logMsg(r, state.trials.length)} (+5 pts)`);
      checkMission();
    });
    function answerChat(text, shown) {
      addMsg("kid", shown || text);
      addMsg("ai", cfg.coach.chat(text.toLowerCase(), state, results()));
    }
    document.querySelectorAll("[data-quick]").forEach(btn => {
      btn.addEventListener("click", () => answerChat(btn.dataset.quick, btn.textContent.trim()));
    });
    $("chatForm").addEventListener("submit", e => {
      e.preventDefault();
      const input = $("chatInput");
      const q = input.value.trim();
      if (!q) return;
      input.value = "";
      answerChat(q);
    });
    $("concludeBtn").addEventListener("click", () => {
      const box = $("conclusionBox");
      box.classList.remove("hidden");
      if (state.trials.length < 2) {
        box.innerHTML = `<strong>Prof. Hoot:</strong> Log at least 2 trials first so I can spot a pattern from your real data!`;
        return;
      }
      const res = cfg.coach.conclude(state.trials);
      box.innerHTML = `
        <strong>✨ Draft Conclusion</strong>
        <p style="margin:6px 0;">${esc(res.reply)}</p>
        ${res.tip ? `<div class="small-mute"><strong>Fair-test note:</strong> ${esc(res.tip)}</div>` : ""}`;
    });
    $("clearTrialsBtn").addEventListener("click", () => {
      state.trials = [];
      save();
      renderTrials();
      $("conclusionBox").classList.add("hidden");
    });
    document.querySelectorAll("[data-sample]").forEach(btn => {
      btn.addEventListener("click", () => {
        $("psleInput").value = btn.dataset.sample === "weak" ? cfg.psle.weak : cfg.psle.strong;
      });
    });
    $("gradePsleBtn").addEventListener("click", () => {
      const ans = $("psleInput").value.trim();
      const box = $("psleFeedback");
      const saveBtn = $("saveMistakeBtn");
      box.classList.remove("hidden");
      if (!ans) {
        box.className = "fb bad";
        box.textContent = "Write your explanation (or click a sample answer above) first!";
        saveBtn.classList.add("hidden");
        return;
      }
      const total = cfg.psle.points.length;
      const { score, missing } = gradePsle(ans);
      state.lastDraft = ans;
      state.lastTip = `Model answer: ${cfg.psle.model}`;
      if (score >= total) {
        awardPoints(15);
        box.className = "fb good";
        box.innerHTML = `<strong>✅ Score: ${total} / ${total} marks! (+15 pts)</strong><p style="margin:6px 0 0;">${esc(cfg.psle.good)}</p>`;
        saveBtn.classList.add("hidden");
      } else {
        box.className = "fb mid";
        box.innerHTML = `
          <strong>💡 Score: ${score} / ${total} marks — ${score ? "Almost there!" : "Not yet — let's fix it!"}</strong>
          <p style="margin:6px 0;">${score ? "Good start!" : "PSLE examiners look for key science words."} Add the missing key idea(s) below to lock in all ${total} marks.</p>
          <div style="margin:6px 0;"><strong>Missing key idea(s):</strong> ${missing.map(k => `<span class="kw">${esc(k)}</span>`).join("")}</div>
          <div class="small-mute" style="margin-top:6px;">${esc(state.lastTip)}</div>`;
        saveBtn.classList.remove("hidden");
      }
    });
    $("saveMistakeBtn").addEventListener("click", () => {
      state.mistakes.push({ topic: cfg.topicLabel, q: cfg.psle.saveQ, yourAns: state.lastDraft, tip: state.lastTip });
      save();
      renderMistakes();
      $("saveMistakeBtn").classList.add("hidden");
      $("psleFeedback").innerHTML += `<div style="margin-top:8px; font-weight:800; color:#1f7a3f;">📒 Saved to Lab Mistakes!</div>`;
    });
    $("clearMistakesBtn").addEventListener("click", () => {
      state.mistakes = [];
      save();
      renderMistakes();
    });
    $("newMissionBtn").addEventListener("click", () => {
      state.missionIndex = (state.missionIndex + 1) % cfg.missions.length;
      state.missionDone = false;
      showMission();
      checkMission();
    });
    document.querySelectorAll("[data-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        document.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
        ["lab", "table", "psle", "mistakes"].forEach(id => $(`tab-${id}`).classList.toggle("hidden", id !== target));
        if (target === "lab") drawScene();
      });
    });
    window.addEventListener("resize", drawScene);

    // ---------- Boot ----------
    $("xpBadge").textContent = `⭐ ${state.points} Lab Points`;
    showMission();
    renderTrials();
    renderMistakes();
    addMsg("ai", cfg.greeting);
    drawScene();
  }

  // Small shared helpers for experiment pages.
  function groupBy(list, keyFn) {
    const m = new Map();
    list.forEach(x => { const k = keyFn(x); if (!m.has(k)) m.set(k, []); m.get(k).push(x); });
    return m;
  }

  window.LabKit = { start, esc, groupBy };
})();
