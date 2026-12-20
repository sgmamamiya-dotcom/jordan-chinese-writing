// Vercel Serverless Function: api/lab-coach.js
// Zero dependencies (uses Node 18+ built-in fetch).
// Reads ANTHROPIC_API_KEY (Claude) and/or OPENAI_API_KEY (GPT) from Vercel Environment Variables.
// Optional overrides in Vercel Env:
//   CLAUDE_MODEL  (default: claude-haiku-5-5)
//   OPENAI_MODEL  (default: gpt-5.4-mini)
//
// NOTE: If your repo has a package.json with `"type": "module"`,
// either rename this file to `api/lab-coach.mjs` and change `module.exports =` to `export default`,
// or replace the final line with `export default handler;`.

const DEFAULT_CLAUDE_MODEL = process.env.CLAUDE_MODEL || "claude-haiku-5-5";
const DEFAULT_OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-5.4-mini";

const MAX_MESSAGE_LEN = 600;
const MAX_TRIALS = 20;

function safeString(val, max = MAX_MESSAGE_LEN) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, max);
}

function buildSystemPrompt({ mode, simState, prediction, trials }) {
  const safeTrials = Array.isArray(trials) ? trials.slice(-MAX_TRIALS) : [];

  const base = [
    "You are Prof. Hoot, a warm, encouraging Singapore Primary Science coach (P3-P6, ages 9-12).",
    "CRITICAL RULES:",
    "- Use ONLY the verified deterministic simulation state and rules below as scientific truth. Never invent or contradict numbers.",
    "- Keep language kid-friendly, clear, and concise (max 3 short sentences for chat/hints).",
    "- Never suggest dangerous real-world experiments (no household chemicals, flames, wall-outlet electricity, or lasers pointed at eyes).",
    "- Respond ONLY with a valid JSON object matching this exact schema (no extra markdown outside the JSON):",
    '{ "reply": string, "score": number|null, "missingKeywords": string[], "tip": string }',
    "",
    "TOPIC FACTS (P4 Energy — Light and Shadows):",
    "- Light travels in straight lines.",
    "- Opaque objects block all light and form dark, sharp shadows.",
    "- Translucent objects let some light pass through and form faint shadows.",
    "- Transparent objects let most/all light pass through and form no dark shadow.",
    "- Moving the object closer to the light source (torch) blocks a larger portion of the straight-line light rays, so the shadow becomes bigger.",
    "- Moving the screen further from the object also makes the shadow bigger.",
    "- Fair test rule: change only ONE variable (e.g., torch-to-object distance) and keep object-to-screen distance constant.",
    "",
    `VERIFIED_SIM_STATE: ${JSON.stringify(simState || {})}`,
    `STUDENT_PREDICTION: ${JSON.stringify(prediction || null)}`
  ];

  if (mode === "compare_prediction") {
    base.push(
      "",
      "TASK (mode=compare_prediction):",
      "- Compare STUDENT_PREDICTION against the verified physics outcome in VERIFIED_SIM_STATE.",
      "- If right, praise specifically and cite one exact number from VERIFIED_SIM_STATE.",
      "- If wrong or mismatched (e.g., predicted shadow on Clear Glass), gently point to the evidence on screen and ask one guiding question.",
      "- Set score to 1 if prediction matches the science, 0 otherwise."
    );
  } else if (mode === "conclude") {
    base.push(
      "",
      `LOGGED_TRIALS: ${JSON.stringify(safeTrials)}`,
      "TASK (mode=conclude):",
      "- Write a crisp 2-sentence PSLE-style conclusion based strictly on LOGGED_TRIALS.",
      "- Mention whether it was a fair test (check if object-to-screen distance stayed constant across compared opaque/translucent trials).",
      "- Set score to null and put any fair-test advice in 'tip'."
    );
  } else if (mode === "grade_psle") {
    base.push(
      "",
      "TASK (mode=grade_psle):",
      "- Mark the student's open-ended PSLE answer out of 2 marks for: 'Bryan moved the apple closer to the torch while keeping the screen in the same position. Explain why the shadow on the screen became bigger.'",
      "- Award 1 mark for stating the opaque object blocks light (and light travels in straight lines).",
      "- Award 1 mark for connecting 'closer to the light source' -> blocks a larger portion / wider cone of light rays -> bigger shadow.",
      "- Set score to 0, 1, or 2.",
      "- List any missing key phrases in missingKeywords (short phrases, empty array if score is 2).",
      "- Keep 'reply' encouraging and show what they got right first. Put a concise model-answer nudge in 'tip'."
    );
  } else {
    base.push(
      "",
      "TASK (mode=chat):",
      "- Answer the student's question using Socratic coaching grounded in VERIFIED_SIM_STATE.",
      "- Do not spoil the whole PSLE answer immediately if they ask for a hint; point them to a slider or visual clue.",
      "- Set score to null and missingKeywords to []."
    );
  }

  return base.join("\n");
}

function parseJsonResponse(rawText) {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

  try {
    const parsed = JSON.parse(cleaned);
    return {
      reply: typeof parsed.reply === "string" ? parsed.reply : rawText.trim(),
      score: typeof parsed.score === "number" ? parsed.score : null,
      missingKeywords: Array.isArray(parsed.missingKeywords)
        ? parsed.missingKeywords.map(k => String(k)).slice(0, 6)
        : [],
      tip: typeof parsed.tip === "string" ? parsed.tip : ""
    };
  } catch {
    return {
      reply: rawText.trim(),
      score: null,
      missingKeywords: [],
      tip: ""
    };
  }
}

async function callClaude(systemPrompt, userMessage) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY not configured");

  const resp = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify({
      model: DEFAULT_CLAUDE_MODEL,
      max_tokens: 450,
      system: systemPrompt,
      messages: [{ role: "user", content: userMessage }]
    })
  });

  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    throw new Error(data?.error?.message || `Claude HTTP ${resp.status}`);
  }

  const text = (data.content || [])
    .filter(block => block.type === "text")
    .map(block => block.text)
    .join("\n")
    .trim();

  if (!text) throw new Error("Empty response from Claude");
  return { ...parseJsonResponse(text), provider: "claude", model: DEFAULT_CLAUDE_MODEL };
}

async function callOpenAI(systemPrompt, userMessage) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("OPENAI_API_KEY not configured");

  const resp = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: DEFAULT_OPENAI_MODEL,
      max_completion_tokens: 450,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage }
      ]
    })
  });

  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    throw new Error(data?.error?.message || `OpenAI HTTP ${resp.status}`);
  }

  const text = data?.choices?.[0]?.message?.content?.trim() || "";
  if (!text) throw new Error("Empty response from OpenAI");
  return { ...parseJsonResponse(text), provider: "openai", model: DEFAULT_OPENAI_MODEL };
}

async function handler(req, res) {
  // Optional CORS safety for preview/local testing
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid JSON body." });
    }
  }
  body = body || {};

  const mode = safeString(body.mode || "chat", 40);
  const studentMessage = safeString(body.studentMessage || "", MAX_MESSAGE_LEN);
  const preferred = safeString(body.provider || "auto", 20).toLowerCase();

  const systemPrompt = buildSystemPrompt({
    mode,
    simState: body.simState,
    prediction: body.prediction,
    trials: body.trials
  });

  const userPrompt = studentMessage || `Please respond for mode="${mode}".`;

  // Determine provider order: honors explicit choice, then falls back cleanly
  const order = [];
  if (preferred === "openai") {
    if (process.env.OPENAI_API_KEY) order.push("openai");
    if (process.env.ANTHROPIC_API_KEY) order.push("claude");
  } else {
    if (process.env.ANTHROPIC_API_KEY) order.push("claude");
    if (process.env.OPENAI_API_KEY) order.push("openai");
  }

  if (order.length === 0) {
    return res.status(500).json({
      error: "No AI API key found. Add ANTHROPIC_API_KEY and/or OPENAI_API_KEY in Vercel Environment Variables."
    });
  }

  const errors = [];
  for (let i = 0; i < order.length; i++) {
    const provider = order[i];
    try {
      const result = provider === "claude"
        ? await callClaude(systemPrompt, userPrompt)
        : await callOpenAI(systemPrompt, userPrompt);

      return res.status(200).json({
        ...result,
        fallbackUsed: i > 0
      });
    } catch (err) {
      errors.push(`${provider}: ${err.message}`);
    }
  }

  return res.status(502).json({
    error: "All configured AI providers failed.",
    details: errors
  });
}

module.exports = handler;
