// Workout log. Plain script (no JSX), loaded after core.js and before app.js.
//
// A finished session is an ordinary Done item with a `workout` field, so sync, merge,
// undo, delete, backup and the 90-day archive all work on it unchanged, and a device on
// an older build keeps the field instead of dropping it.
//   workout: { ex:[{ n:"Pull-up", sets:[{ w:0, r:8 }] }] }   strength: weight in lb, reps
//   workout: { ex:[{ n:"Football", sets:[{ min:90 }] }] }    timed: minutes, optional km
const WORKOUT_UNIT = "lb";
const WORKOUT_PLANS = [
  { title:"Heavy: pull + push", day:6, ex:["Push-up","Pull-up","Dumbbell One Arm Bent-over Row","Incline Bench Press"] },
  { title:"Light: upper body + legs", day:0, ex:["Sumo Squat","Romanian Deadlift","Lateral Raise","Chest Supported Dumbbell Row"] },
  { title:"Football", ex:["Football"] },
  { title:"Run", ex:["Run"] },
];
const WORKOUT_SETS = 3;
const WORKOUT_LS = "gtd_workout_draft_v1";   // unfinished session, this device only

const workoutLog = (state, archive) => {
  const seen = new Set();
  return [...((state && state.done)||[]), ...(archive||[])]
    .filter(i => i && i.workout && Array.isArray(i.workout.ex) && !seen.has(i.id) && seen.add(i.id))
    .sort((a, b) => String(b.doneAt||"").localeCompare(String(a.doneAt||"")));
};
const workoutLast = (log, name) => {
  const key = name.trim().toLowerCase();
  for (const i of log) {
    const e = i.workout.ex.find(x => x.n.trim().toLowerCase() === key);
    if (e && e.sets.length) return { at:i.doneAt, sets:e.sets };
  }
  return null;
};
const workoutSetText = s => s.min != null ? `${s.min} min${s.km ? `, ${s.km} km` : ""}` : s.w ? `${s.w}×${s.r}` : String(s.r);
const workoutNote = ex => ex.map(e => `${e.n}: ${e.sets.map(workoutSetText).join(", ")}`).join("\n");
// Start from what was lifted last time. Its last sets are used, since a warm-up comes first.
const workoutDraftEx = (log, name) => {
  const last = workoutLast(log, name);
  const run = /^run$/i.test(name.trim());
  const timed = last ? last.sets[0].min != null : run || /^football$/i.test(name.trim());
  let sets = last ? last.sets.slice(timed ? -1 : -WORKOUT_SETS) : [run ? { min:30 } : timed ? { min:90 } : { w:0, r:10 }];
  if (run) sets = sets.map(s => ({ km:"", ...s }));
  while (!timed && sets.length < WORKOUT_SETS) sets = [...sets, sets[sets.length-1]];
  return { n:name.trim(), sets:sets.map(s => ({ ...s, ok:false })) };
};
const workoutNum = v => { const n = parseFloat(String(v == null ? "" : v).replace(",", ".")); return isFinite(n) && n > 0 ? n : 0; };
// Only ticked sets are saved. Returns null when nothing was ticked.
const workoutItem = (draft, now) => {
  const ex = draft.ex.map(e => ({ n:e.n, sets:e.sets.filter(s => s.ok).map(s => s.min != null
    ? { min:workoutNum(s.min), ...(workoutNum(s.km) ? { km:workoutNum(s.km) } : {}) }
    : { w:workoutNum(s.w), r:workoutNum(s.r) }).filter(s => s.min || s.r) })).filter(e => e.sets.length);
  if (!ex.length) return null;
  const at = draft.date === isoDate(now) ? now : new Date(draft.date + "T12:00");
  return { ...mk("🏋️ " + draft.title), context:"", created:at.toISOString(), doneAt:at.toISOString(),
           note:workoutNote(ex), workout:{ ex } };
};

// The home-screen widget's strip: this week, Monday first, and the next planned session.
const workoutKind = i => i.workout.ex.some(e => /^run$/i.test(e.n.trim())) ? "run"
  : i.workout.ex.every(e => /^football$/i.test(e.n.trim())) ? "ball" : i.workout.ex.every(e => e.sets.every(s => s.min != null)) ? "cardio" : "lift";
const workoutWeek = (state, now) => {
  const dayOf = k => new Date(now.getFullYear(), now.getMonth(), now.getDate() + k);
  const monday = -((now.getDay() + 6) % 7), days = Array.from({ length:7 }, (_, k) => isoDate(dayOf(monday + k)));
  const out = { today:-monday, days:days.map(() => ""), lift:0, run:0, ball:0, cardio:0, km:0, next:"" };
  const log = workoutLog(state, []), lifted = new Set();
  log.forEach(i => {
    const day = isoDate(i.doneAt), k = days.indexOf(day), kind = workoutKind(i);
    if (kind === "lift") lifted.add(day);
    if (k < 0) return;
    out[kind]++;
    if (!out.days[k] || kind === "lift") out.days[k] = kind;
    if (kind === "run") i.workout.ex.forEach(e => e.sets.forEach(s => { out.km += s.km || 0; }));
  });
  out.km = Math.round(out.km * 10) / 10;
  for (let k = 0; k < 8 && !out.next; k++) {
    const d = dayOf(k), p = WORKOUT_PLANS.find(x => x.day === d.getDay());
    if (p && !(k === 0 && lifted.has(isoDate(d)))) out.next = (k === 0 ? "Today" : k === 1 ? "Tomorrow" : ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()]) + ": " + p.title;
  }
  return out;
};

const WorkoutDraft = {
  load() { try { const d = JSON.parse(localStorage.getItem(WORKOUT_LS)); return d && Array.isArray(d.ex) ? d : null; } catch { return null; } },
  save(d) { try { d ? localStorage.setItem(WORKOUT_LS, JSON.stringify(d)) : localStorage.removeItem(WORKOUT_LS); } catch {} },
};

const workoutStart = (log, p, now) => ({ title:p.title, date:isoDate(now), ex:p.ex.map(n => workoutDraftEx(log, n)) });

// The strip on top of Today: the week, the next session, and one tap to start or go on.
function WorkoutCard({ items, archive, onOpen }) {
  const h = React.createElement, now = new Date(), week = workoutWeek(items, now), open = WorkoutDraft.load();
  const go = p => { if (p) WorkoutDraft.save(workoutStart(workoutLog(items, archive), p, now)); onOpen(); };
  const planned = WORKOUT_PLANS.find(p => week.next === "Today: " + p.title);
  const icon = { lift:"🏋️", run:"🏃", ball:"⚽", cardio:"🚴" };
  const btn = (label, p, main) => h("button", { key:label, className:"btn btn-sm " + (main ? "btn-pri" : "btn-ghost"), style:{ minHeight:40 }, onClick:() => go(p) }, label);
  return h("div", { style:{ background:"#fff", border:"1px solid var(--line)", borderRadius:10, padding:12, marginBottom:14 } },
    h("button", { onClick:() => onOpen(), "aria-label":"Open the workout log", style:{ display:"flex", width:"100%", padding:0, background:"none", border:"none", cursor:"pointer", fontFamily:"inherit" } },
      week.days.map((d, k) => h("span", { key:k, style:{ flex:1, textAlign:"center", fontSize:11, lineHeight:1.6, fontWeight:k === week.today ? 700 : 400, color:k === week.today ? "var(--indigo)" : "var(--muted)" } },
        "MTWTFSS"[k], h("br"), h("span", { style:{ fontSize:15 } }, icon[d] || "·")))),
    h("div", { style:{ fontSize:14, fontWeight:600, margin:"8px 0" } }, open ? "In progress: " + open.title : week.next),
    h("div", { style:{ display:"flex", gap:8, flexWrap:"wrap" } },
      open ? btn("Continue", null, true) : [planned && btn("Start", planned, true), ...["Football", "Run"].map(t => btn(t, WORKOUT_PLANS.find(p => p.title === t)))]));
}

function WorkoutView({ items, archive, onFinish }) {
  const h = React.createElement;
  const [draft, setDraftState] = React.useState(() => WorkoutDraft.load());
  const [name, setName] = React.useState("");
  const [shown, setShown] = React.useState(15);
  const log = React.useMemo(() => workoutLog(items, archive), [items.done, archive]);
  const setDraft = d => { WorkoutDraft.save(d); setDraftState(d); };
  const card = { background:"#fff", border:"1px solid var(--line)", borderRadius:10, padding:12, marginBottom:10 };
  const small = { fontSize:12, color:"var(--muted)" };
  const start = (title, ex) => setDraft(workoutStart(log, { title, ex }, new Date()));

  if (!draft) {
    const dow = new Date().getDay();
    const plans = [...WORKOUT_PLANS].sort((a, b) => (b.day === dow) - (a.day === dow));
    return h("div", null,
      h("div", { style:{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:18 } },
        plans.map(p => h("button", { key:p.title, onClick:() => start(p.title, p.ex), style:{ minHeight:44 },
          className:"btn " + (p.day === dow ? "btn-pri" : "btn-ghost") }, p.title)),
        h("button", { onClick:() => start("Workout", []), className:"btn btn-ghost", style:{ minHeight:44 } }, "Empty")),
      h("div", { className:"slabel", style:{ marginBottom:8 } }, `History (${log.length})`),
      log.length === 0 && h("div", { style:small }, "No workouts yet."),
      log.slice(0, shown).map(i => h("div", { key:i.id, style:card },
        h("div", { style:{ display:"flex", justifyContent:"space-between", gap:8, fontSize:14, fontWeight:600 } },
          h("span", null, i.title.replace(/^🏋️\s*/, "")), h("span", { style:{ ...small, fontWeight:400, whiteSpace:"nowrap" } }, fmtDate(i.doneAt))),
        i.workout.ex.map((e, k) => h("div", { key:k, style:{ ...small, marginTop:3 } },
          h("span", { style:{ color:"#334155" } }, e.n), " ", e.sets.map(workoutSetText).join(", "))))),
      log.length > shown && h("button", { className:"btn btn-ghost btn-sm", onClick:() => setShown(shown + 30) }, "Show more"));
  }

  const setEx = (k, e) => setDraft({ ...draft, ex: e ? draft.ex.map((x, j) => j === k ? e : x) : draft.ex.filter((_, j) => j !== k) });
  const setSet = (k, j, patch) => setEx(k, { ...draft.ex[k], sets:draft.ex[k].sets.map((s, n) => n === j ? { ...s, ...patch } : s) });
  const add = () => { if (!name.trim()) return; setDraft({ ...draft, ex:[...draft.ex, workoutDraftEx(log, name)] }); setName(""); };
  const ticked = draft.ex.reduce((n, e) => n + e.sets.filter(s => s.ok).length, 0);
  const finish = () => { const it = workoutItem(draft, new Date()); if (it) { onFinish(it); setDraft(null); } };
  const num = (k, j, f, label, s, e) => h("label", { style:{ display:"flex", alignItems:"center", gap:5, ...small } },
    h("input", { className:"in in-sm", inputMode:"decimal", value:s[f] == null ? "" : s[f], "aria-label":`${e.n} set ${j+1} ${label}`,
      onFocus:ev => ev.target.select(), onChange:ev => setSet(k, j, { [f]:ev.target.value }), style:{ width:62, textAlign:"center" } }), label);
  const names = Array.from(new Set(log.flatMap(i => i.workout.ex.map(e => e.n)))).sort();

  return h("div", null,
    h("div", { style:{ display:"flex", gap:8, marginBottom:12 } },
      h("input", { className:"in in-sm", value:draft.title, "aria-label":"Workout name", onChange:e => setDraft({ ...draft, title:e.target.value }), style:{ flex:1, minWidth:0 } }),
      h("input", { className:"in in-sm", type:"date", value:draft.date, max:isoDate(new Date()), "aria-label":"Workout date",
        onChange:e => e.target.value && setDraft({ ...draft, date:e.target.value }), style:{ width:140 } })),
    draft.ex.map((e, k) => {
      const last = workoutLast(log, e.n);
      return h("div", { key:k, style:card },
        h("div", { style:{ display:"flex", justifyContent:"space-between", alignItems:"center" } },
          h("strong", { style:{ fontSize:15 } }, e.n),
          h("button", { className:"ibtn", style:{ fontSize:18 }, "aria-label":"Remove " + e.n, onClick:() => setEx(k, null) }, "×")),
        h("div", { style:{ ...small, margin:"2px 0 8px" } }, last ? `Last, ${fmtDate(last.at)}: ${last.sets.map(workoutSetText).join(", ")}` : "First time"),
        e.sets.map((s, j) => h("div", { key:j, style:{ display:"flex", alignItems:"center", gap:10, padding:"4px 0" } },
          h("button", { onClick:() => setSet(k, j, { ok:!s.ok }), "aria-label":`${e.n} set ${j+1} done`, "aria-pressed":!!s.ok,
            style:{ width:44, height:44, flexShrink:0, borderRadius:10, cursor:"pointer", fontSize:18, fontWeight:700,
                    border:"1px solid " + (s.ok ? "#059669" : "var(--line)"), background:s.ok ? "#059669" : "#fff", color:s.ok ? "#fff" : "var(--muted)" } }, s.ok ? "✓" : j+1),
          s.min != null ? [h(React.Fragment, { key:"m" }, num(k, j, "min", "min", s, e)), s.km != null && h(React.Fragment, { key:"k" }, num(k, j, "km", "km", s, e))] : [h(React.Fragment, { key:"w" }, num(k, j, "w", WORKOUT_UNIT, s, e)), h(React.Fragment, { key:"r" }, num(k, j, "r", "reps", s, e))])),
        h("div", { style:{ display:"flex", gap:8, marginTop:6 } },
          h("button", { className:"btn btn-ghost btn-sm", onClick:() => setEx(k, { ...e, sets:[...e.sets, { ...(e.sets[e.sets.length-1] || { w:0, r:10 }), ok:false }] }) }, "+ Set"),
          e.sets.length > 1 && h("button", { className:"btn btn-ghost btn-sm", onClick:() => setEx(k, { ...e, sets:e.sets.slice(0, -1) }) }, "− Set")));
    }),
    h("div", { style:{ display:"flex", gap:8, marginBottom:14 } },
      h("input", { className:"in in-sm", list:"workout-names", value:name, placeholder:"Add exercise…", "aria-label":"Add exercise",
        onChange:e => setName(e.target.value), onKeyDown:e => e.key === "Enter" && !e.nativeEvent.isComposing && add(), style:{ flex:1, minWidth:0 } }),
      h("datalist", { id:"workout-names" }, names.map(n => h("option", { key:n, value:n }))),
      h("button", { className:"btn btn-ghost btn-sm", onClick:add }, "Add")),
    h("div", { style:{ display:"flex", gap:8 } },
      h("button", { className:"btn btn-pri", disabled:!ticked, onClick:finish, style:{ flex:1, minHeight:46 } }, ticked ? `Finish (${ticked} set${ticked === 1 ? "" : "s"})` : "Tick a set to finish"),
      h("button", { className:"btn btn-ghost", onClick:() => (!ticked || window.confirm("Discard this workout?")) && setDraft(null) }, "Discard")));
}
