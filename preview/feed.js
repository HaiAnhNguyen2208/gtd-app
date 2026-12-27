// Workout feed: finished sessions shared between the people in one Supabase project
// (`supabase/feed.sql`). Plain script, loaded after workout.js and before app.js.
//
// Only a session's title, time and `workout` field leave the device, never tasks or notes. The
// owner's own data still lives in localStorage and OneDrive: this is a copy for the others to read.
// FEED_KEY is the project's *publishable* key, public by design: row-level security does the guarding.
const FEED_URL = "";   // https://<project>.supabase.co; blank hides the feed
const FEED_KEY = "";
const FEED_LS = "gtd_feed_v1";   // this device's sign-in, never synced
const FEED_DAYS = 30;

const feedCut = now => new Date(now - FEED_DAYS * 86400000).toISOString();
const feedMine = (state, now) => ((state && state.done) || [])
  .filter(i => i.workout && Array.isArray(i.workout.ex) && (i.doneAt || "") >= feedCut(now));
// What the server lacks and what was deleted here. A session merely missing on this device is left
// alone, since another device may have logged it: only a tombstone removes one.
const feedDiff = (state, remote, now) => {
  const mine = feedMine(state, now), there = new Map(remote.map(r => [r.id, r.upd])), here = new Set(mine.map(i => String(i.id)));
  const tombs = (state && state.tombstones) || {};
  return { put:mine.filter(i => !(there.get(String(i.id)) >= (i._updatedAt || 0))),
           del:remote.map(r => r.id).filter(id => !here.has(id) && tombs[id]) };
};
const feedRow = (i, s) => ({ user_id:s.uid, id:String(i.id), who:s.name, title:String(i.title || "Workout").slice(0, 200),
  done_at:i.doneAt, workout:{ ex:i.workout.ex }, upd:i._updatedAt || 0 });
// Rows come from someone else's device, so anything the views can't draw is dropped.
const feedClean = rows => (Array.isArray(rows) ? rows : []).filter(r => r && r.workout && Array.isArray(r.workout.ex) && r.workout.ex.length
  && r.workout.ex.every(e => e && typeof e.n === "string" && Array.isArray(e.sets) && e.sets.length && e.sets.every(Boolean)));

const Feed = {
  available:() => !!(FEED_URL && FEED_KEY),
  session() { try { return JSON.parse(localStorage.getItem(FEED_LS)); } catch { return null; } },
  _keep(s) {
    try { s ? localStorage.setItem(FEED_LS, JSON.stringify(s)) : localStorage.removeItem(FEED_LS); } catch {}
    this._sent = ""; window.dispatchEvent(new Event("gtd:feed"));
  },
  async _auth(grant, body) {
    const res = await fetch(`${FEED_URL}/auth/v1/token?grant_type=${grant}`, { method:"POST",
      headers:{ apikey:FEED_KEY, "Content-Type":"application/json" }, body:JSON.stringify(body) });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(j.msg || j.error_description || "Sign-in failed."), { status:res.status });
    return { access:j.access_token, refresh:j.refresh_token, exp:Date.now() + j.expires_in * 1000, uid:j.user.id };
  },
  async signIn(email, password, name) { this._keep({ ...await this._auth("password", { email, password }), name:name.trim().slice(0, 40) }); },
  signOut() { this._keep(null); },
  // One refresh at a time: the refresh token is single-use.
  async _token() {
    const s = this.session();
    if (!s) throw new Error("Not signed in.");
    if (s.exp - Date.now() > 60000) return s.access;
    this._busy = this._busy || this._auth("refresh_token", { refresh_token:s.refresh })
      .then(n => { try { localStorage.setItem(FEED_LS, JSON.stringify({ ...s, ...n })); } catch {} return n.access; })
      .catch(e => { if (e.status === 400 || e.status === 401) this.signOut(); throw e; })
      .finally(() => { this._busy = null; });
    return this._busy;
  },
  async _rest(query, opts) {
    const o = opts || {};
    const res = await fetch(`${FEED_URL}/rest/v1/workouts?${query}`, { cache:"no-store", ...o,
      headers:{ apikey:FEED_KEY, Authorization:"Bearer " + await this._token(), "Content-Type":"application/json", ...o.headers } });
    if (!res.ok) throw new Error("The feed answered " + res.status + ".");
    return o.method ? null : res.json();
  },
  // Runs after any change to Done, so it asks the server only when a session was added, edited or deleted.
  async push(state) {
    const s = this.available() && this.session();
    if (!s) return;
    const now = Date.now(), sig = JSON.stringify([feedMine(state, now).map(i => [i.id, i._updatedAt]), Object.keys(state.tombstones || {}).length]);
    if (sig === this._sent) return;
    const own = "user_id=eq." + s.uid;
    const { put, del } = feedDiff(state, await this._rest(`${own}&done_at=gte.${encodeURIComponent(feedCut(now))}&select=id,upd`), now);
    if (put.length) await this._rest("on_conflict=user_id,id", { method:"POST", headers:{ Prefer:"resolution=merge-duplicates,return=minimal" }, body:JSON.stringify(put.map(i => feedRow(i, s))) });
    if (del.length) await this._rest(`${own}&id=in.(${encodeURIComponent(del.map(d => `"${d}"`).join(","))})`, { method:"DELETE" });
    this._sent = sig;
    if (put.length || del.length) window.dispatchEvent(new Event("gtd:feed"));
  },
  list() { return this._rest("select=user_id,who,id,title,done_at,workout&order=done_at.desc&limit=60").then(feedClean); },
};

function FeedSignIn() {
  const h = React.createElement;
  const [f, setF] = React.useState({ name:"", email:"", password:"" }), [msg, setMsg] = React.useState("");
  const field = (k, label, type, auto) => h("input", { className:"in", type, value:f[k], placeholder:label, "aria-label":label, autoComplete:auto, onChange:e => setF({ ...f, [k]:e.target.value }) });
  const go = e => {
    e.preventDefault(); setMsg("Signing in…");
    Feed.signIn(f.email.trim(), f.password, f.name).catch(x => setMsg(x instanceof TypeError ? "Couldn't reach the feed. Are you offline?" : x.message));
  };
  return h("form", { className:"panel feed-in", onSubmit:go },
    h("div", { className:"meta" }, "Sign in to share finished workouts and see each other's. Tasks, notes and calendar are never shared."),
    field("name", "Your name in the feed", "text", "nickname"), field("email", "Email", "email", "username"), field("password", "Password", "password", "current-password"),
    h("button", { className:"btn btn-pri", disabled:!f.name.trim() || !f.email.trim() || !f.password || msg === "Signing in…" }, "Sign in"),
    msg && h("div", { className:"meta", role:"status" }, msg));
}

function FeedSection() {
  const h = React.createElement, [me, setMe] = React.useState(() => Feed.session());
  const [rows, setRows] = React.useState(null), [err, setErr] = React.useState(""), [shown, setShown] = React.useState(5);
  React.useEffect(() => {
    if (!Feed.available()) return;
    let off = false;
    const read = () => {
      const s = Feed.session(); setMe(s);
      if (!s) return setRows(null);
      Feed.list().then(r => { if (!off) { setRows(r); setErr(""); } }).catch(e => { if (!off) setErr(e instanceof TypeError ? "Couldn't reach the feed. Are you offline?" : e.message); });
    };
    const back = () => { if (!document.hidden) read(); };
    read(); window.addEventListener("gtd:feed", read); document.addEventListener("visibilitychange", back);
    return () => { off = true; window.removeEventListener("gtd:feed", read); document.removeEventListener("visibilitychange", back); };
  }, []);
  if (!Feed.available()) return null;
  return h("section", { style:{ marginTop:22 } }, h("h2", null, "Feed"),
    !me ? h(FeedSignIn) : h(React.Fragment, null,
      err && h("div", { className:"meta", role:"status", style:{ marginBottom:8 } }, err),
      !rows ? !err && h("div", { className:"meta" }, "Loading…") : !rows.length ? h("div", { className:"meta" }, "No workouts yet. A session appears here when you finish it.")
        : h("div", { className:"panel" }, rows.slice(0, shown).map(r => h(WorkoutRow, { key:r.user_id + r.id, item:{ title:r.title, doneAt:r.done_at, workout:r.workout }, who:r.user_id === me.uid ? "You" : r.who }))),
      h("div", { style:{ display:"flex", gap:8, marginTop:10 } },
        rows && rows.length > shown && h("button", { className:"btn btn-ghost", onClick:() => setShown(shown + 15) }, "Show more"),
        h("button", { className:"btn link", onClick:() => Feed.signOut() }, "Sign out of the feed"))));
}
