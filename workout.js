// Workout log. Plain script (no JSX), loaded after core.js and before app.js.
//
// A finished session is an ordinary Done item with a `workout` field, so sync, merge,
// undo, delete, backup and the 90-day archive all work on it unchanged, and a device on
// an older build keeps the field instead of dropping it.
//   workout: { ex:[{ n:"Pull-up", rest:180, sets:[{ w:0, r:8 }] }] }   strength: weight in lb, reps; rest in seconds, if changed
//   workout: { ex:[{ n:"Football", sets:[{ min:90 }] }] }    timed: minutes, optional km
const WORKOUT_UNIT = "lb";
// What a new owner starts from. Their own plans, once edited, are `state.workoutPlans`, synced like the other settings.
const WORKOUT_PLANS = [
  { title:"Heavy: pull + push", day:6, ex:["Push-up","Pull-up","Dumbbell One Arm Bent-over Row","Incline Bench Press"] },
  { title:"Light: upper body + legs", day:0, ex:["Sumo Squat","Romanian Deadlift","Lateral Raise","Hammer Curl"], sets:{ "Sumo Squat":4 } },
  { title:"Football", ex:["Football"] },
  { title:"Run", ex:["Run"] },
];
const workoutPlans = state => state && Array.isArray(state.workoutPlans)
  ? state.workoutPlans.filter(p => p && typeof p.title === "string" && Array.isArray(p.ex)) : WORKOUT_PLANS;
// The editor's rows, and back. Blank rows are dropped, and a plan with nothing in it goes with them.
const workoutPlanRows = plans => plans.map(p => ({ title:p.title, day:p.day == null ? "" : String(p.day), ex:p.ex.map(n => ({ n, sets:String((p.sets || {})[n] || WORKOUT_SETS) })) }));
const workoutPlanSave = rows => rows.map(p => {
  const ex = p.ex.map(e => ({ n:e.n.trim(), sets:Math.min(10, Math.max(1, Math.round(workoutNum(e.sets)) || WORKOUT_SETS)) })).filter(e => e.n);
  const odd = ex.filter(e => e.sets !== WORKOUT_SETS);
  return { title:p.title.trim() || "Workout", ...(p.day === "" ? {} : { day:Number(p.day) }), ex:ex.map(e => e.n),
           ...(odd.length ? { sets:Object.fromEntries(odd.map(e => [e.n, e.sets])) } : {}) };
}).filter(p => p.ex.length);
const WORKOUT_SETS = 3;   // unless the plan says otherwise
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
    if (e && e.sets.length) return { at:i.doneAt, sets:e.sets, rest:e.rest };
  }
  return null;
};
const workoutSetText = s => s.min != null ? `${s.min} min${s.km ? `, ${s.km} km` : ""}` : s.w ? `${s.w}×${s.r}` : String(s.r);
const workoutNote = ex => ex.map(e => `${e.n}: ${e.sets.map(workoutSetText).join(", ")}`).join("\n");

// Pure analytics, PR detection, and routine copy for the training newsfeed.
const workoutStats = (workout, durationMin) => {
  const ex = workout && Array.isArray(workout.ex) ? workout.ex : [];
  let totalVolume = 0, totalSets = 0, totalMinutes = 0, totalKm = 0;
  for (const e of ex) {
    const sets = e && Array.isArray(e.sets) ? e.sets : [];
    for (const s of sets) {
      if (!s) continue;
      if (s.min != null) {
        const m = workoutNum(s.min);
        if (m > 0) totalMinutes += m;
        const km = workoutNum(s.km);
        if (km > 0) totalKm += km;
      } else {
        const r = workoutNum(s.r), w = workoutNum(s.w);
        if (r > 0) {
          totalSets++;
          if (w > 0) totalVolume += w * r;
        }
      }
    }
  }
  totalVolume = Math.round(totalVolume * 10) / 10;
  totalMinutes = Math.round(totalMinutes * 10) / 10;
  totalKm = Math.round(totalKm * 10) / 10;
  const dur = workoutNum(durationMin);
  if (dur > 0 && totalMinutes === 0) totalMinutes = Math.round(dur);
  return { totalVolume, totalSets, totalMinutes, totalKm, exerciseCount: ex.length };
};

const workoutPRs = (workout, priorLog) => {
  const ex = workout && Array.isArray(workout.ex) ? workout.ex : [];
  if (!ex.length || !Array.isArray(priorLog) || !priorLog.length) return [];
  const best = new Map();
  for (const it of priorLog) {
    const pex = it && it.workout && Array.isArray(it.workout.ex) ? it.workout.ex : [];
    for (const e of pex) {
      const key = (e && e.n ? e.n : "").trim().toLowerCase();
      if (!key || !Array.isArray(e.sets) || !e.sets.length) continue;
      let b = best.get(key);
      if (!b) { b = { maxW: 0, maxE1rm: 0, maxReps: 0 }; best.set(key, b); }
      for (const s of e.sets) {
        if (!s || s.min != null) continue;
        const w = workoutNum(s.w), r = workoutNum(s.r);
        if (r <= 0) continue;
        if (w > 0) {
          if (w > b.maxW) b.maxW = w;
          if (r <= 12) {
            const e1rm = Math.round(w * (1 + r / 30));
            if (e1rm > b.maxE1rm) b.maxE1rm = e1rm;
          }
        } else if (r > b.maxReps) {
          b.maxReps = r;
        }
      }
    }
  }
  const curByKey = new Map();
  for (const e of ex) {
    const name = (e && e.n ? e.n : "").trim();
    const key = name.toLowerCase();
    if (!key || !Array.isArray(e.sets) || !e.sets.length) continue;
    let c = curByKey.get(key);
    if (!c) { c = { name, maxW: 0, maxE1rm: 0, maxReps: 0 }; curByKey.set(key, c); }
    for (const s of e.sets) {
      if (!s || s.min != null) continue;
      const w = workoutNum(s.w), r = workoutNum(s.r);
      if (r <= 0) continue;
      if (w > 0) {
        if (w > c.maxW) c.maxW = w;
        if (r <= 12) {
          const e1rm = Math.round(w * (1 + r / 30));
          if (e1rm > c.maxE1rm) c.maxE1rm = e1rm;
        }
      } else if (r > c.maxReps) {
        c.maxReps = r;
      }
    }
  }
  const prs = [];
  for (const [key, c] of curByKey.entries()) {
    const prev = best.get(key);
    if (!prev) continue;
    if (c.maxW > 0) {
      if (c.maxW > prev.maxW) {
        prs.push({ exercise: c.name, type: "weight", value: c.maxW, prev: prev.maxW });
      } else if (c.maxE1rm > 0 && prev.maxE1rm > 0 && c.maxE1rm > prev.maxE1rm) {
        prs.push({ exercise: c.name, type: "e1rm", value: c.maxE1rm, prev: prev.maxE1rm });
      }
    } else if (c.maxReps > 0 && prev.maxW === 0 && prev.maxReps > 0 && c.maxReps > prev.maxReps) {
      prs.push({ exercise: c.name, type: "reps", value: c.maxReps, prev: prev.maxReps });
    }
  }
  return prs;
};

const workoutPlanFromPost = post => {
  const title = String((post && post.title) || "").replace(/^🏋️\s*/, "").trim() || "Workout";
  const rawEx = post && post.workout && Array.isArray(post.workout.ex) ? post.workout.ex : [];
  const ex = [];
  const sets = {};
  for (const e of rawEx) {
    const n = String((e && e.n) || "").trim();
    if (!n) continue;
    ex.push(n);
    const s = Array.isArray(e.sets) ? e.sets : [];
    const timed = s.length > 0 && s[0] && s[0].min != null;
    if (!timed && s.length > 0) {
      const count = Math.min(10, Math.max(1, s.length));
      if (count !== WORKOUT_SETS) sets[n] = count;
    }
  }
  return { title, ex, ...(Object.keys(sets).length ? { sets } : {}) };
};
// Start from what was lifted last time. Its last sets are used, since a warm-up comes first.
const workoutDraftEx = (log, name, count = WORKOUT_SETS) => {
  const last = workoutLast(log, name);
  const run = /^run$/i.test(name.trim());
  const timed = last ? last.sets[0].min != null : run || /^football$/i.test(name.trim());
  let sets = last ? last.sets.slice(timed ? -1 : -count) : [run ? { min:30 } : timed ? { min:90 } : { w:0, r:10 }];
  if (run) sets = sets.map(s => ({ km:"", ...s }));
  while (!timed && sets.length < count) sets = [...sets, sets[sets.length-1]];
  return { n:name.trim(), ...(last && last.rest ? { rest:last.rest } : {}), sets:sets.map(s => ({ ...s, ok:false })) };
};
const workoutNum = v => { const n = parseFloat(String(v == null ? "" : v).replace(",", ".")); return isFinite(n) && n > 0 ? n : 0; };
// Only ticked sets are saved. Returns null when nothing was ticked.
const workoutItem = (draft, now) => {
  const ex = draft.ex.map(e => ({ n:e.n, ...(e.rest ? { rest:e.rest } : {}), sets:e.sets.filter(s => s.ok).map(s => s.min != null
    ? { min:workoutNum(s.min), ...(workoutNum(s.km) ? { km:workoutNum(s.km) } : {}) }
    : { w:workoutNum(s.w), r:workoutNum(s.r) }).filter(s => s.min || s.r) })).filter(e => e.sets.length);
  if (!ex.length) return null;
  const at = draft.date === isoDate(now) ? now : new Date(draft.date + "T12:00");
  return { ...mk("🏋️ " + draft.title), context:"", created:at.toISOString(), doneAt:at.toISOString(),
           note:workoutNote(ex), workout:{ ex } };
};

// ── Rest between sets ─────────────────────────────────────────
// `draft.rest` = { endsAt, k, j }: when the rest is over and which set started it. The end is an
// absolute time, so a locked phone or a reload can't lose it. All pure; the clock is RestBar.
const WORKOUT_REST = 180;
const workoutReady = s => s.min != null ? workoutNum(s.min) > 0 : workoutNum(s.r) > 0;
// The set to do next: the first open one after the set just done, else the first open one.
const workoutNext = (draft, from) => {
  const open = draft.ex.flatMap((e, k) => e.sets.map((s, j) => ({ k, j, s, n:e.n }))).filter(x => !x.s.ok);
  return (from && open.find(x => x.k > from.k || (x.k === from.k && x.j > from.j))) || open[0] || null;
};
const workoutTick = (draft, k, j, now) => {
  const set = draft.ex[k].sets[j], ok = !set.ok;
  if (ok && !workoutReady(set)) return draft;
  const d = { ...draft, ex:draft.ex.map((e, a) => a !== k ? e : { ...e, sets:e.sets.map((s, b) => b === j ? { ...s, ok } : s) }) };
  const mine = draft.rest && draft.rest.k === k && draft.rest.j === j;
  if (!ok) return mine ? { ...d, rest:null } : d;
  // no rest after football or a run, on a session logged for another day, or after the last set
  const rests = set.min == null && draft.date === isoDate(now) && workoutNext(d);
  return { ...d, rest:rests ? { endsAt:now + (draft.ex[k].rest || WORKOUT_REST) * 1000, k, j } : null };
};
// − and + change this rest, and what the exercise starts from next time.
const workoutRestAdd = (draft, secs, now) => {
  const { rest } = draft;
  if (!rest) return draft;
  const len = Math.min(600, Math.max(30, (draft.ex[rest.k].rest || WORKOUT_REST) + secs));
  return { ...draft, rest:{ ...rest, endsAt:Math.max(now, Math.max(now, rest.endsAt) + secs * 1000) },
           ex:draft.ex.map((e, k) => k === rest.k ? { ...e, rest:len } : e) };
};
// The same length set on the exercise's own card, any time. A rest it already has running moves with it.
const workoutRestSet = (draft, k, secs, now) => {
  const was = draft.ex[k].rest || WORKOUT_REST, len = Math.min(600, Math.max(30, was + secs)), r = draft.rest;
  return { ...draft, rest:r && r.k === k && r.endsAt > now ? { ...r, endsAt:Math.max(now, r.endsAt + (len - was) * 1000) } : r,
           ex:draft.ex.map((e, a) => a === k ? { ...e, rest:len } : e) };
};
// Dropping an exercise shifts the ones after it, and a rest has to follow its own set.
const workoutDrop = (draft, k) => {
  const r = draft.rest;
  return { ...draft, ex:draft.ex.filter((_, a) => a !== k), rest:!r || r.k === k ? null : r.k > k ? { ...r, k:r.k - 1 } : r };
};
const workoutSetLabel = x => x ? `${x.n}, set ${x.j + 1}: ${workoutSetText(x.s)}${x.s.min == null && x.s.w ? " " + WORKOUT_UNIT : x.s.min == null ? " reps" : ""}` : "";
const workoutAlarms = (draft, now) => draft && draft.rest && draft.rest.endsAt > now
  ? [{ at:draft.rest.endsAt, title:"Rest", body:"Rest over. " + workoutSetLabel(workoutNext(draft, draft.rest)) }] : [];

// The home-screen widget's strip: this week, Monday first, and the next planned session.
const workoutKind = i => i.workout.ex.some(e => /^run$/i.test(e.n.trim())) ? "run"
  : i.workout.ex.every(e => /^football$/i.test(e.n.trim())) ? "ball" : i.workout.ex.every(e => e.sets.every(s => s.min != null)) ? "cardio" : "lift";
const WORKOUT_KINDS = { lift:["workout","lifting"], run:["run","running"], ball:["ball","football"], cardio:["cardio","cardio"] };   // icon, word
// { "2026-12-22":["ball"] }: what was trained on each day, for the month calendar.
const workoutDays = log => {
  const out = {};
  log.forEach(i => { const d = isoDate(i.doneAt), k = workoutKind(i); if (!(out[d] = out[d] || []).includes(k)) out[d].push(k); });
  return out;
};
const workoutWeek = (state, now) => {
  const dayOf = k => new Date(now.getFullYear(), now.getMonth(), now.getDate() + k);
  const monday = -((now.getDay() + 6) % 7), days = Array.from({ length:7 }, (_, k) => isoDate(dayOf(monday + k)));
  const out = { today:-monday, days:days.map(() => ""), lift:0, run:0, ball:0, cardio:0, km:0, next:"" };
  const plans = workoutPlans(state), log = workoutLog(state, []), lifted = new Set();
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
    const d = dayOf(k), p = plans.find(x => x.day === d.getDay());
    if (p && !(k === 0 && lifted.has(isoDate(d)))) out.next = (k === 0 ? "Today" : k === 1 ? "Tomorrow" : ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()]) + ": " + p.title;
  }
  return out;
};

// The unfinished session. Every reader hears `gtd:workout`, so the rest bar and the log never hold
// two versions of it.
const workoutDraftKey = () => (typeof Store !== "undefined" && Store.key ? Store.key(WORKOUT_LS) : WORKOUT_LS);
const WorkoutDraft = {
  load() { try { const d = JSON.parse(localStorage.getItem(workoutDraftKey())); return d && Array.isArray(d.ex) ? d : null; } catch { return null; } },
  save(d) {
    const was = this.load(), k = workoutDraftKey();
    try { d ? localStorage.setItem(k, JSON.stringify(d)) : localStorage.removeItem(k); } catch {}
    if (JSON.stringify(was && was.rest) !== JSON.stringify(d && d.rest)) Pomo.syncAlarms();
    window.dispatchEvent(new Event("gtd:workout"));
  },
};
const useWorkoutDraft = () => {
  const [draft, set] = React.useState(() => WorkoutDraft.load());
  React.useEffect(() => {
    const read = e => { if (e.type !== "storage" || e.key === workoutDraftKey()) set(WorkoutDraft.load()); };
    window.addEventListener("gtd:workout", read); window.addEventListener("storage", read);
    return () => { window.removeEventListener("gtd:workout", read); window.removeEventListener("storage", read); };
  }, []);
  return draft;
};

const workoutStart = (log, p, now) => ({ title:p.title, date:isoDate(now), ex:p.ex.map(n => workoutDraftEx(log, n, (p.sets || {})[n])) });
// History can arrive after a session was opened (an import, another device): fill in what is still untouched.
const workoutRefill = (draft, log) => {
  let hit = false;
  const ex = draft.ex.map(e => {
    if (e.sets.some(s => s.ok || s.min != null || s.w !== 0 || s.r !== 10) || !workoutLast(log, e.n)) return e;
    const next = { ...workoutDraftEx(log, e.n, e.sets.length), ...(e.rest ? { rest:e.rest } : {}) };   // a rest already set here stays
    if (JSON.stringify(next) === JSON.stringify(e)) return e;
    hit = true; return next;
  });
  return hit ? { ...draft, ex } : draft;
};
const workoutCount = d => ({ all:d.ex.reduce((n, e) => n + e.sets.length, 0), ok:d.ex.reduce((n, e) => n + e.sets.filter(s => s.ok).length, 0) });

// Today's session, on top of Today while there is one to start or go on with.
function TrainingCard({ items, archive, onOpen }) {
  const h = React.createElement, draft = useWorkoutDraft(), now = new Date();
  const next = workoutWeek(items, now).next, plan = workoutPlans(items).find(p => next === "Today: " + p.title);
  if (!draft && !plan) return null;
  const n = draft && workoutCount(draft);
  const go = () => { if (!draft) WorkoutDraft.save(workoutStart(workoutLog(items, archive), plan, now)); onOpen(); };
  return h("section", { className:"panel train" }, h("span", { className:"ci now" }, h(Ico, { n:"workout", s:26 })),
    h("div", { style:{ flex:1, minWidth:0 } },
      h("div", { className:"train-t" }, (draft || plan).title),
      h("div", { className:"meta" }, draft ? `${n.ok} of ${n.all} sets done` : plan.ex.join(" · "))),
    h("button", { className:"btn btn-pri", onClick:go }, draft ? "Continue" : "Start"));
}

function WeekCard({ items, archive, onOpen }) {
  const h = React.createElement, draft = useWorkoutDraft(), now = new Date(), week = workoutWeek(items, now);
  const word = { lift:"Gym", run:"Run", ball:"Ball", cardio:"Cardio" };
  const log = t => { WorkoutDraft.save(workoutStart(workoutLog(items, archive), { title:t, ex:[t] }, now)); onOpen(); };
  return h("section", null, h("h2", null, "This week"),
    h("div", { className:"panel", style:{ padding:14 } },
      h("div", { className:"week" }, week.days.map((d, k) => h("div", { key:k, className:(k === week.today ? "now " : "") + (d ? "did" : "") },
        h("span", null, ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][k]), d ? h("i", { className:"kind" }, h(Ico, { n:WORKOUT_KINDS[d][0], s:20 })) : h("i"), h("small", null, word[d] || "")))),
      week.next && !week.next.startsWith("Today") && h("div", { className:"meta", style:{ marginTop:10 } }, week.next),
      !draft && h("div", { style:{ display:"flex", gap:8, marginTop:12 } }, ["Football", "Run"].map(t =>
        h("button", { key:t, className:"btn btn-ghost", onClick:() => log(t) }, "Log " + t.toLowerCase())))));
}

// The countdown between sets, in the dock at the bottom of every view. It owns its clock, so a running rest
// re-renders this strip and not the app. Past zero it counts up until the next set is done.
function RestBar({ onOpen, awake }) {
  const h = React.createElement, draft = useWorkoutDraft(), rest = draft && draft.rest;
  const [now, setNow] = React.useState(Date.now());
  React.useEffect(() => {
    if (!rest) return;
    let was = Date.now(); setNow(was);
    const id = setInterval(() => {
      const t = Date.now();
      // a browser slows a hidden page's clock to once a minute, so late still rings; long after stays quiet
      if (was < rest.endsAt && t >= rest.endsAt && t - rest.endsAt < 90000) Pomo.alert(workoutAlarms(draft, was)[0].body);
      was = t; setNow(t);
    }, 250);
    return () => clearInterval(id);
  }, [rest && rest.endsAt, draft]);
  const on = !!rest && awake;
  React.useEffect(() => {
    if (!on || !navigator.wakeLock) return;
    let lock = null, off = false;
    const take = () => { if (!document.hidden) navigator.wakeLock.request("screen").then(l => { off ? l.release() : lock = l; }).catch(() => {}); };
    take(); document.addEventListener("visibilitychange", take);
    return () => { off = true; document.removeEventListener("visibilitychange", take); if (lock) lock.release().catch(() => {}); };
  }, [on]);
  if (!rest || now - rest.endsAt > 1800000) return null;
  const over = now >= rest.endsAt, add = s => WorkoutDraft.save(workoutRestAdd(WorkoutDraft.load(), s, Date.now()));
  return h("div", { className:"restbar bubble glass" + (over ? " over" : ""), role:"timer", "aria-label":"Rest" },
    h("button", { className:"rest-main", onClick:onOpen },
      h("b", null, over ? "+" + pomoClock(now - rest.endsAt) : pomoClock(rest.endsAt - now)),
      h("span", null, (over ? "Rest over. " : "Next: ") + workoutSetLabel(workoutNext(draft, rest))),
      // Android rings natively (its WebView has no Notification), so only a browser can be missing this
      window.Notification && Notification.permission === "denied" && h("small", { className:"meta" }, "Alerts are blocked. Allow notifications for this site.")),
    h("div", { className:"rest-acts" },
      !over && h("button", { className:"btn btn-ghost", onClick:() => add(-15), "aria-label":"15 seconds less" }, "−15"),
      h("button", { className:"btn btn-ghost", onClick:() => add(15), "aria-label":"15 seconds more" }, "+15"),
      h("button", { className:"btn btn-ghost", onClick:() => WorkoutDraft.save({ ...WorkoutDraft.load(), rest:null }) }, over ? "Close" : "Skip")));
}

// One month of training, an icon for each kind of session. A tap on a day shows its sessions below.
function TrainingCalendar({ log, day, onDay }) {
  const h = React.createElement, now = new Date(), today = isoDate(now);
  const [back, setBack] = React.useState(0);   // months before this one
  const first = new Date(now.getFullYear(), now.getMonth() - back, 1), y = first.getFullYear(), m = first.getMonth();
  const days = React.useMemo(() => workoutDays(log), [log]);
  const month = log.filter(i => isoDate(i.doneAt).startsWith(isoDate(first).slice(0, 7)));
  const totals = Object.keys(WORKOUT_KINDS).map(k => [k, month.filter(i => workoutKind(i) === k).length]).filter(([, n]) => n);
  const go = n => { setBack(back + n); onDay(""); };
  const cells = [...Array((first.getDay() + 6) % 7).fill(0), ...Array.from({ length:new Date(y, m + 1, 0).getDate() }, (_, d) => d + 1)];
  return h("div", { className:"panel tcal" },
    h("div", { className:"tcal-h" },
      h("button", { className:"ibtn", "aria-label":"Previous month", onClick:() => go(1) }, h(Ico, { n:"back" })),
      h("strong", null, first.toLocaleDateString("en-US", { month:"long", year:"numeric" })),
      h("button", { className:"ibtn", "aria-label":"Next month", disabled:!back, onClick:() => go(-1) }, h(Ico, { n:"chev" }))),
    h("div", { className:"tcal-g" },
      ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(w => h("small", { key:w }, w)),
      cells.map((d, k) => {
        if (!d) return h("span", { key:"e" + k });
        const iso = isoDate(new Date(y, m, d)), did = days[iso] || [];
        return h("button", { key:iso, disabled:!did.length, "aria-pressed":iso === day, className:(iso === today ? "now " : "") + (iso === day ? "on" : ""),
          "aria-label":`${d} ${first.toLocaleDateString("en-US", { month:"long" })}` + (did.length ? ": " + did.map(x => WORKOUT_KINDS[x][1]).join(" and ") : ""), onClick:() => onDay(iso === day ? "" : iso) },
          h("span", null, d), h("i", null, did.slice(0, 2).map(x => h(Ico, { key:x, n:WORKOUT_KINDS[x][0], s:did.length > 1 ? 17 : 22 }))));
      })),
    h("div", { className:"tcal-t meta" }, totals.length ? totals.map(([k, n]) => h("span", { key:k }, h(Ico, { n:WORKOUT_KINDS[k][0], s:18 }), `${n} ${WORKOUT_KINDS[k][1]}`)) : "No training logged this month."));
}

// One finished session: in the history, and with a name in the feed.
function WorkoutRow({ item:i, who }) {
  const h = React.createElement, title = i.title.replace(/^🏋️\s*/, "");
  return h("div", { className:"row hist" },
    who && h("div", { className:"who" }, who),
    h("div", { className:"hist-h" }, h("span", { className:"item-title", style:{ display:"flex", alignItems:"center", gap:8 } }, h(Ico, { n:WORKOUT_KINDS[workoutKind(i)][0], s:18 }), title), h("span", { className:"meta" }, fmtDate(i.doneAt))),
    i.workout.ex.map((e, k) => h("div", { key:k, className:"meta" },
      e.n === title ? null : h("span", { style:{ color:"var(--ink)" } }, e.n + "  "), e.sets.map(workoutSetText).join(", "))));
}

const WORKOUT_DAYS = [["", "Any day"], ["1", "Monday"], ["2", "Tuesday"], ["3", "Wednesday"], ["4", "Thursday"], ["5", "Friday"], ["6", "Saturday"], ["0", "Sunday"]];
function PlanEditor({ plans, names, onSave, onCancel }) {
  const h = React.createElement, [rows, setRows] = React.useState(() => workoutPlanRows(plans));
  const setP = (k, patch) => setRows(rows.map((p, a) => a === k ? { ...p, ...patch } : p));
  const setE = (k, j, patch) => setP(k, { ex:rows[k].ex.map((e, a) => a === j ? { ...e, ...patch } : e) });
  const up = (k, j) => { const ex = [...rows[k].ex]; [ex[j - 1], ex[j]] = [ex[j], ex[j - 1]]; setP(k, { ex }); };
  const blank = { n:"", sets:String(WORKOUT_SETS) };
  return h("div", { className:"lift" }, h("h2", null, "Edit plans"),
    rows.map((p, k) => h("section", { key:k, className:"panel ex" },
      h("div", { className:"plan-h" },
        h("input", { className:"in", value:p.title, placeholder:"Plan name", "aria-label":`Plan ${k + 1} name`, onChange:e => setP(k, { title:e.target.value }) }),
        h("select", { className:"in", value:p.day, "aria-label":`${p.title || "Plan"} day`, onChange:e => setP(k, { day:e.target.value }) }, WORKOUT_DAYS.map(([v, t]) => h("option", { key:v, value:v }, t)))),
      p.ex.map((e, j) => h("div", { key:j, className:"plan-e" },
        h("input", { className:"in", list:"plan-names", value:e.n, placeholder:"Exercise", "aria-label":`${p.title} exercise ${j + 1}`, onChange:ev => setE(k, j, { n:ev.target.value }) }),
        !/^(run|football)$/i.test(e.n.trim()) && h("label", { className:"num" }, h("input", { className:"in", inputMode:"numeric", value:e.sets, "aria-label":`${e.n} sets`, onFocus:ev => ev.target.select(), onChange:ev => setE(k, j, { sets:ev.target.value }) }), h("span", { className:"wide-only" }, "sets")),
        h("button", { className:"ibtn", disabled:!j, "aria-label":`Move ${e.n} up`, onClick:() => up(k, j) }, h(Ico, { n:"up", s:16 })),
        h("button", { className:"ibtn", "aria-label":`Remove ${e.n}`, onClick:() => setP(k, { ex:p.ex.filter((_, a) => a !== j) }) }, h(Ico, { n:"x", s:18 })))),
      h("div", { style:{ display:"flex", gap:8, paddingTop:8 } },
        h("button", { className:"btn btn-ghost", onClick:() => setP(k, { ex:[...p.ex, blank] }) }, "Add exercise"),
        h("button", { className:"btn btn-ghost", onClick:() => window.confirm(`Delete the plan ${p.title}?`) && setRows(rows.filter((_, a) => a !== k)) }, "Delete plan")))),
    h("datalist", { id:"plan-names" }, names.map(n => h("option", { key:n, value:n }))),
    h("button", { className:"btn btn-ghost", onClick:() => setRows([...rows, { title:"", day:"", ex:[blank] }]) }, "Add plan"),
    h("div", { style:{ display:"flex", gap:8, marginTop:16 } },
      h("button", { className:"btn btn-pri", style:{ flex:1 }, onClick:() => onSave(workoutPlanSave(rows)) }, "Save plans"),
      h("button", { className:"btn btn-ghost", onClick:onCancel }, "Cancel")));
}

function WorkoutView({ items, archive, onFinish, onPlans }) {
  const h = React.createElement, draft = useWorkoutDraft(), setDraft = d => WorkoutDraft.save(d);
  const [name, setName] = React.useState("");
  const [shown, setShown] = React.useState(15);
  const [day, setDay] = React.useState("");   // picked in the calendar
  const [editing, setEditing] = React.useState(false);
  const old = React.useRef(null);   // a weight before it was edited
  const log = React.useMemo(() => workoutLog(items, archive), [items.done, archive]);
  React.useEffect(() => { const d = WorkoutDraft.load(), n = d && workoutRefill(d, log); if (n !== d) setDraft(n); }, [log]);
  const start = p => setDraft(workoutStart(log, p, new Date()));

  const names = Array.from(new Set(log.flatMap(i => i.workout.ex.map(e => e.n)))).sort();
  if (!draft && editing) return h(PlanEditor, { plans:workoutPlans(items), names, onCancel:() => setEditing(false), onSave:p => { onPlans(p); setEditing(false); } });
  if (!draft) {
    const dow = new Date().getDay();
    const plans = [...workoutPlans(items)].sort((a, b) => (b.day === dow) - (a.day === dow));
    const list = day ? log.filter(i => isoDate(i.doneAt) === day) : log;
    return h("div", null,
      h("div", { className:"headrow" }, h("h2", null, "Start"),
        h("button", { className:"btn btn-ghost", onClick:() => setEditing(true) }, "Edit plans")),
      h("div", { className:"panel" },
        plans.map((p, k) => h("div", { key:k, className:"row plan" },
          h("div", { className:"row-main" }, h("span", { className:"item-title" }, p.title), p.ex.length > 1 && h("span", { className:"meta" }, p.ex.join(" · "))),
          h("button", { onClick:() => start(p), "aria-label":"Start " + p.title, className:"btn " + (p.day === dow ? "btn-pri" : "btn-ghost") }, "Start"))),
        h("div", { className:"row plan" }, h("div", { className:"row-main" }, h("span", { className:"item-title" }, "Something else")),
          h("button", { onClick:() => start({ title:"Workout", ex:[] }), "aria-label":"Start an empty session", className:"btn btn-ghost" }, "Start"))),
      h(FeedSection),
      h("h2", null, "Training calendar"),
      h(TrainingCalendar, { log, day, onDay:setDay }),
      h("div", { className:"headrow" }, h("h2", null, day ? fmtDate(day + "T12:00") : "History"),
        day && h("button", { className:"btn btn-ghost", onClick:() => setDay("") }, "Show all")),
      log.length === 0 ? h("div", { className:"meta" }, "No workouts yet.") : h("div", { className:"panel" },
        list.slice(0, shown).map(i => h(WorkoutRow, { key:i.id, item:i }))),
      list.length > shown && h("button", { className:"btn btn-ghost", style:{ marginTop:10 }, onClick:() => setShown(shown + 30) }, "Show more"));
  }

  const setEx = (k, e) => setDraft({ ...draft, ex:draft.ex.map((x, j) => j === k ? e : x) });
  const setSet = (k, j, patch) => setEx(k, { ...draft.ex[k], sets:draft.ex[k].sets.map((s, n) => n === j ? { ...s, ...patch } : s) });
  const tick = (k, j) => { Pomo.arm(); setDraft(workoutTick(draft, k, j, Date.now())); };   // arm: sound is only unlocked by a tap
  // A new weight carries to the sets still to do that had the old one.
  const spread = (k, j) => {
    const e = draft.ex[k], w = e.sets[j].w, was = old.current;
    if (was != null && String(was) !== String(w)) setEx(k, { ...e, sets:e.sets.map((s, n) => n > j && !s.ok && String(s.w) === String(was) ? { ...s, w } : s) });
    old.current = null;
  };
  const sure = q => window.confirm(q);
  const drop = k => (!draft.ex[k].sets.some(s => s.ok) || sure(`Remove ${draft.ex[k].n} and its finished sets?`)) && setDraft(workoutDrop(draft, k));
  const less = k => {
    const e = draft.ex[k], j = e.sets.length - 1, r = draft.rest;
    if (e.sets[j].ok && !sure("Remove a finished set?")) return;
    setDraft({ ...draft, rest:r && r.k === k && r.j === j ? null : r, ex:draft.ex.map((x, a) => a === k ? { ...e, sets:e.sets.slice(0, -1) } : x) });
  };
  const add = () => { if (!name.trim()) return; setDraft({ ...draft, ex:[...draft.ex, workoutDraftEx(log, name)] }); setName(""); };
  const { ok:ticked, all } = workoutCount(draft), up = workoutNext(draft, draft.rest);
  const finish = () => { const it = workoutItem(draft, new Date()); if (it) { onFinish(it); setDraft(null); } };
  const num = (k, j, f, label, s, e) => h("label", { key:f, className:"num" },
    h("input", { className:"in", inputMode:"decimal", value:s[f] == null ? "" : s[f], "aria-label":`${e.n} set ${j+1} ${label}`,
      onFocus:ev => { if (f === "w") old.current = s.w; ev.target.select(); }, onBlur:() => f === "w" && spread(k, j),
      onChange:ev => setSet(k, j, { [f]:ev.target.value }) }), label);
  const len = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return h("div", { className:"lift" },
    h("div", { style:{ display:"flex", gap:8, marginBottom:16 } },
      h("input", { className:"in", value:draft.title, "aria-label":"Workout name", onChange:e => setDraft({ ...draft, title:e.target.value }), style:{ flex:1, minWidth:0 } }),
      h("input", { className:"in", type:"date", value:draft.date, max:isoDate(new Date()), "aria-label":"Workout date",
        onChange:e => e.target.value && setDraft({ ...draft, date:e.target.value, rest:null }), style:{ width:146 } })),
    draft.ex.map((e, k) => {
      const last = workoutLast(log, e.n), timed = e.sets[0].min != null;
      return h("section", { key:k, className:"panel ex" },
        h("div", { className:"ex-h" },
          h("div", { style:{ flex:1, minWidth:0 } }, h("div", { className:"item-title", style:{ fontWeight:600 } }, e.n),
            h("div", { className:"meta" }, last ? "Last time " + last.sets.map(workoutSetText).join(", ") : "First time")),
          h("button", { className:"ibtn", "aria-label":"Remove " + e.n, onClick:() => drop(k) }, h(Ico, { n:"x", s:18 }))),
        !timed && h("div", { className:"ex-rest", role:"group", "aria-label":`${e.n} rest between sets` },
          h("span", null, "Rest between sets"),
          h("button", { className:"btn", disabled:(e.rest || WORKOUT_REST) <= 30, "aria-label":`${e.n} rest 15 seconds less`, onClick:() => setDraft(workoutRestSet(draft, k, -15, Date.now())) }, "−"),
          h("b", { "aria-live":"polite" }, len(e.rest || WORKOUT_REST)),
          h("button", { className:"btn", disabled:(e.rest || WORKOUT_REST) >= 600, "aria-label":`${e.n} rest 15 seconds more`, onClick:() => setDraft(workoutRestSet(draft, k, 15, Date.now())) }, "+")),
        e.sets.map((s, j) => h("div", { key:j, className:"set" + (s.ok ? " ok" : up && up.k === k && up.j === j ? " up" : "") },
          h("span", { className:"set-n" }, j + 1),
          s.min != null ? [num(k, j, "min", "min", s, e), s.km != null && num(k, j, "km", "km", s, e)] : [num(k, j, "w", WORKOUT_UNIT, s, e), num(k, j, "r", "reps", s, e)],
          h("button", { className:"btn set-ok", disabled:!s.ok && !workoutReady(s), onClick:() => tick(k, j), "aria-label":`${e.n} set ${j+1} done`, "aria-pressed":!!s.ok }, s.ok ? "✓ Done" : "Done"))),
        !timed && h("div", { style:{ display:"flex", gap:8, paddingTop:8 } },
          h("button", { className:"btn btn-ghost", onClick:() => setEx(k, { ...e, sets:[...e.sets, { ...e.sets[e.sets.length-1], ok:false }] }) }, "Add set"),
          e.sets.length > 1 && h("button", { className:"btn btn-ghost", onClick:() => less(k) }, "Remove set")));
    }),
    h("div", { style:{ display:"flex", gap:8, marginBottom:20 } },
      h("input", { className:"in", list:"workout-names", value:name, placeholder:"Add exercise…", "aria-label":"Add exercise",
        onChange:e => setName(e.target.value), onKeyDown:e => e.key === "Enter" && !e.nativeEvent.isComposing && add(), style:{ flex:1, minWidth:0 } }),
      h("datalist", { id:"workout-names" }, names.map(n => h("option", { key:n, value:n }))),
      h("button", { className:"btn btn-ghost", onClick:add }, "Add")),
    h("button", { className:"btn " + (ticked && !up ? "btn-pri" : "btn-ghost"), disabled:!ticked, onClick:finish, style:{ width:"100%", minHeight:50 } }, ticked ? `Finish (${ticked} of ${all} sets)` : "Finish"),
    h("button", { className:"btn link", onClick:() => (!ticked || sure("Discard this workout?")) && setDraft(null), style:{ display:"block", margin:"16px auto 0" } }, "Discard workout"));
}
