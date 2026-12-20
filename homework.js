// Homework set by a parent on parent.html and ticked by the child on homework.html.
// Prototype: one row per child in the existing Supabase table learning_progress (kid = 'bryan' / 'jordan', app = 'homework'),
// so no new database setup is needed. A copy is kept on the device for when the internet is down.
// data = { _t: last change (ms), items: [{ id, title, note, subject, due: 'YYYY-MM-DD' | '', created, done, doneAt }] }
(function () {
  var URL = 'https://uscpgatqeeqejbwnvyoh.supabase.co';
  var KEY = 'sb_publishable_Tc5qBurC5SnTyNjB2jtA2A_jFs9T3og';
  var db = null;
  try { db = window.supabase.createClient(URL, KEY); } catch (e) {}
  function lk(kid) { return 'homework_' + kid; }
  function local(kid) { try { return JSON.parse(localStorage.getItem(lk(kid)) || 'null'); } catch (e) { return null; } }
  function keep(kid, d) { try { localStorage.setItem(lk(kid), JSON.stringify(d)); } catch (e) {} }
  function fill(d) { d = d || {}; d.items = Array.isArray(d.items) ? d.items : []; d._t = d._t || 0; return d; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  var H = window.Homework = {
    online: !!db,
    today: function () { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); },
    // Newest of the online copy and the device copy.
    load: function (kid) {
      var mine = fill(local(kid));
      if (!db) return Promise.resolve(mine);
      return db.from('learning_progress').select('data').eq('kid', kid).eq('app', 'homework').maybeSingle().then(function (res) {
        if (res.error) throw res.error;
        var remote = fill(res.data && res.data.data);
        var best = remote._t >= mine._t ? remote : mine;
        keep(kid, best);
        return best;
      }).catch(function () { H.online = false; return mine; });
    },
    // Read the newest copy, apply change(data), then save it. Keeps a parent's new item and a child's tick from overwriting each other.
    change: function (kid, change) {
      return H.load(kid).then(function (d) {
        change(d);
        d._t = Date.now();
        keep(kid, d);
        if (!db) return d;
        return db.from('learning_progress').upsert({ kid: kid, app: 'homework', data: d, updated_at: new Date().toISOString() }, { onConflict: 'kid,app' })
          .then(function (res) { if (res.error) throw res.error; H.online = true; return d; })
          .catch(function () { H.online = false; return d; });
      });
    },
    open: function (d) { return d.items.filter(function (i) { return !i.done; }); },
    newId: function () { return 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  };
})();
