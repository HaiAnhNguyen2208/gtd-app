// The pure half of the app, loaded as a plain script before the UI.

// Default contexts — seed only. Since schema v2 the live list is state.contexts,
// editable in-app (Settings → Contexts); this constant is the fallback/seed.
const CONTEXTS = ["@anywhere","@calls","@computer","@errands","@home","@office"];
// GTD's other two "engage" criteria beyond context: energy available and time at hand.
// Optional on a Next Action; "" = unset. Stored as these literal labels.
const ENERGIES = ["Low","Med","High"];
const TIMES    = ["<15m","<1h",">1h"];
const LISTS    = ["inbox","next","projects","waiting","someday","reference","done"];
// Sidebar order — GTD workflow order (capture→clarify→organize→reflect→engage):
// Inbox → the organize lists → Calendar/Weekly Review (reflect) → Done. Today leads
// as the daily home. `today`/`calendar`/`review` are cross-list views, not stored
// lists, so they stay out of LISTS to keep data/count logic untouched.
const NAV      = ["today","inbox","next","waiting","projects","someday","reference","calendar","review","workout","chat","done"];
// Lists whose items can carry a dueDate and so appear on the Calendar.
const DATED    = ["next","waiting","projects","someday"];
// Lists the Today view draws from — actionable work only. Projects are outcomes
// (you do their next actions, not the project), and Someday is "not now", so neither
// belongs in "do today"; their dates still show on the Calendar.
const TODAY_LISTS = ["next","waiting"];
const META = {
  today:     { icon:"🎯", label:"Today",          hint:"Your focus for today — plan and engage" },
  review:    { icon:"🔄", label:"Weekly review",   hint:"Reflect: get clear, get current, get creative" },
  inbox:     { icon:"📥", label:"Inbox",         hint:"Capture everything — process later" },
  next:      { icon:"⚡", label:"Next",   hint:"Next physical, visible actions" },
  calendar:  { icon:"📅", label:"Calendar",       hint:"Scheduled items by due date" },
  projects:  { icon:"📋", label:"Projects",       hint:"Outcomes needing more than one step" },
  waiting:   { icon:"⏳", label:"Waiting",    hint:"Delegated to or expected from others" },
  someday:   { icon:"🌟", label:"Someday",  hint:"Ideas to revisit when the time is right" },
  reference: { icon:"📁", label:"Reference",      hint:"Non-actionable — keep for future lookup" },
  workout:   { icon:"🏋️", label:"Training",        hint:"Log a session — it starts from your last numbers" },
  chat:      { icon:"✨", label:"Agent",          hint:"Ask, or tell it what to do — you approve every change" },
  done:      { icon:"✅", label:"Done",           hint:"Completed items" },
};

// ── Helpers ───────────────────────────────────────────────────
const ts      = () => new Date().toISOString();
const mk      = t  => ({ id: Date.now()+Math.random(), title:t.trim(), created:ts(), projectId:"", context:"@anywhere", dueDate:"", dueTime:"", duration:0, startDate:"", waitingFor:"", energy:"", time:"", recurrence:"", _updatedAt: Date.now() });
const fmtDuration = mins => { const n = Math.round(Number(mins) || 0); if (n <= 0) return ""; const h = Math.floor(n / 60), m = n % 60; return h ? (m ? `${h}h${m}m` : `${h}h`) : `${m}m`; };
const durationToTimeBucket = mins => { const n = Math.round(Number(mins) || 0); if (n <= 0) return ""; return n <= 15 ? "<15m" : n <= 60 ? "<1h" : ">1h"; };
const exProj  = t  => { const m=(t||"").match(/^\[([^\]]+)\]/); return m?m[1]:null; };
const fmtDate = d  => { try{ return new Date(d).toLocaleDateString("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric"}); }catch{return d||"";} };
// "HH:MM" (24h) → "h:mm AM/PM"; blank stays blank. Optional time turns a due DATE into a
// true time-specific appointment (GTD hard landscape). A bare date stays day-scale.
const fmtTime = t  => { if(!t) return ""; const [h,m]=t.split(":").map(Number); const ap=h<12?"AM":"PM"; const h12=h%12||12; return `${h12}:${String(m).padStart(2,"0")} ${ap}`; };
const dueLabel= (d,tm) => d ? (tm ? `${d} ${fmtTime(tm)}` : d) : "";
const isoDate = d  => { const x=new Date(d); return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,"0")}-${String(x.getDate()).padStart(2,"0")}`; };
const relTime = t  => { if(!t) return ""; const s=Math.max(0,Math.floor((Date.now()-t)/1000)); if(s<60) return "just now"; const m=Math.floor(s/60); if(m<60) return m+"m ago"; const h=Math.floor(m/60); if(h<24) return h+"h ago"; return Math.floor(h/24)+"d ago"; };
const isOver  = d  => d && new Date(d+"T23:59") < new Date();
// GTD tickler: an item with a future start date is "deferred" — hidden from the active
// Next Actions / Waiting / Today lists until its start day, then it resurfaces.
const isDeferred = (i, today) => i.startDate && i.startDate > today;
// Due before the start date: the item would stay hidden past its own deadline.
const datesClash = (start, due) => !!(start && due && due < start);
const fresh   = () => ({ schemaVersion:SCHEMA_VERSION, inbox:[], next:[], projects:[], waiting:[], someday:[], reference:[], done:[],
                         contexts:[...CONTEXTS], agentContext:"", pomoConfig:{ ...POMO_DEFAULTS }, workoutPlans:null, tombstones:{}, _reviewedAt:0, _metaUpdatedAt:0, _updatedAt:0 });
// How we were launched. The OS/launcher starts us at start_url with a query:
// ?title/&text/&url from the PWA share target, or ?view/&capture/&headless
// from a home-screen shortcut or the Android widget.
// ONE parser on purpose — reading is destructive (the query is stripped right after
// so a reload can't replay it), so two independent readers would starve each other.
//   capture      shared text to drop straight into the Inbox ("" = not a share)
//   view         nav key to open on boot ("" = default)
//   focusCapture autofocus the quick-capture box
//   headless     offscreen sync run (Android worker) — skip UI-only work
const readLaunchIntent = () => {
  const out = { capture:"", view:"", focusCapture:false, headless:false };
  try {
    if (!location.search) return out;
    const p = new URLSearchParams(location.search);
    const parts = [];
    ["title","text","url"].forEach(k => { const v=(p.get(k)||"").trim(); if (v && !parts.includes(v)) parts.push(v); });
    out.capture      = parts.join(" — ");
    const v          = (p.get("view")||"").trim();
    out.view         = NAV.includes(v) ? v : "";
    out.focusCapture = p.get("capture")  === "1";
    out.headless     = p.get("headless") === "1";
    history.replaceState(null, "", location.pathname);
  } catch {}
  return out;
};
// ── Google Calendar, the pure half (GCal in adapters.js does the talking) ──
// Events in memory are { s, e, title, allDay?, free? }, s and e in ms, e exclusive.
const GAP_MIN = 15 * 60000;
// A stretch of time as rows: what is on, and every gap long enough to start something in.
// All-day events and those marked Free take no time. → [{ s, e, title } | { s, e, gap:true }]
const calendarRows = (events, from, to) => {
  const rows = []; let at = from;
  const gap = until => { if (until - at >= GAP_MIN) rows.push({ s:at, e:until, gap:true }); };
  events.filter(v => !v.allDay && !v.free && v.e > from && v.s < to).sort((a, b) => a.s - b.s || a.e - b.e).forEach(v => {
    gap(v.s);
    rows.push(v);
    at = Math.max(at, v.e);
  });
  gap(to);
  return rows;
};
const fmtSpan = ms => { const m = Math.round(ms/60000), h = Math.floor(m/60); return h ? h + "h" + (m%60 ? String(m%60).padStart(2,"0") : "") : m + "m"; };
// → { "YYYY-MM-DD": [event] }, an event under every day it touches, all-day ones first
const eventsByDay = events => {
  const out = {};
  (events||[]).slice().sort((a, b) => (b.allDay?1:0) - (a.allDay?1:0) || a.s - b.s || a.e - b.e).forEach(v => {
    const d = new Date(v.s); d.setHours(12, 0, 0, 0);
    const last = isoDate(Math.max(v.s, v.e - 1));
    for (let k = 0; k < 400; k++) {
      const iso = isoDate(d);
      (out[iso] = out[iso] || []).push(v);
      if (iso >= last) break;
      d.setDate(d.getDate() + 1);
    }
  });
  return out;
};

// What a month can leave out: whatever is on most of its days (sleep, meals, the commute) tells no day from another.
// Numbers in a title don't count, so "Unit 12" and "Unit 13" are the same habit.
const ROUTINE_DAYS = 10;
const habit = v => (v.title||"").toLowerCase().replace(/\d+/g, "").trim();
const routines = byDay => {
  const days = {};
  Object.values(byDay).forEach(list => new Set(list.map(habit)).forEach(k => { days[k] = (days[k]||0) + 1; }));
  return new Set(Object.keys(days).filter(k => days[k] > ROUTINE_DAYS));
};
// A day drawn by the hour: events that overlap share the width. → [{ v, s, e, col, cols }], s and e cut to the day
const SLOT_MIN = 15 * 60000;   // the least a drawn event takes, so its title fits
const dayLanes = (events, from, to) => {
  const out = []; let group = [], until = 0;
  const close = () => { const cols = Math.max(0, ...group.map(r => r.col + 1)); group.forEach(r => { r.cols = cols; }); group = []; };
  events.filter(v => !v.allDay && v.s < to && (v.e > from || v.s >= from)).map(v => ({ v, s:Math.max(v.s, from), e:Math.min(v.e, to) }))
    .sort((a, b) => a.s - b.s || b.e - a.e).forEach(r => {
      const end = Math.max(r.e, r.s + SLOT_MIN);
      if (r.s >= until) close();
      const taken = new Set(group.filter(o => Math.max(o.e, o.s + SLOT_MIN) > r.s).map(o => o.col));
      r.col = 0; while (taken.has(r.col)) r.col++;
      group.push(r); out.push(r); until = Math.max(until, end);
    });
  close();
  return out;
};

// The dated items as events for the Cadence calendar in Google: the same days the Calendar view shows, titles
// only. The id comes from the item's, so two devices write one event and not two; Google allows 0-9 and a-v in it.
const GCAL_EVENT_MIN = 30;   // how long an appointment is drawn, since an item has only a start
const gcalEventId = (id, kind) => "cadence" + kind + Array.from(String(id)).map(c => c.charCodeAt(0).toString(16).padStart(2, "0")).join("");
const googleEvents = (state, timeZone) => {
  const out = [], isDay = d => /^\d{4}-\d{2}-\d{2}$/.test(d||"");
  const later = (day, mins) => new Date(Date.UTC(...day.split("-").map((n, k) => n - (k === 1 ? 1 : 0))) + mins * 60000).toISOString();
  const add = (i, kind, title, day, time) => {
    const at = /^\d{2}:\d{2}$/.test(time||"") ? time.slice(0, 2) * 60 + +time.slice(3) : null;
    const span = Number(i.duration) > 0 ? Math.round(Number(i.duration)) : GCAL_EVENT_MIN;
    const point = mins => ({ dateTime: later(day, mins).slice(0, 19), timeZone });
    out.push({ id: gcalEventId(i.id, kind), summary: title.trim().slice(0, 500) || "(No title)",
      start: at === null ? { date: day } : point(at), end: at === null ? { date: later(day, 1440).slice(0, 10) } : point(at + span) });
  };
  DATED.forEach(l => (state[l]||[]).forEach(i => {
    if (isDay(i.dueDate)) add(i, "d", i.title||"", i.dueDate, i.dueTime);
    if (isDay(i.startDate) && i.startDate !== i.dueDate) add(i, "s", "Starts: " + (i.title||""), i.startDate, "");
  }));
  return out;
};
// What to write so the calendar holds exactly `wanted`. Events added there by hand are not ours to touch.
const gcalDiff = (existing, wanted) => {
  const key = v => [v.summary, ...[v.start, v.end].map(p => p ? p.date || String(p.dateTime).slice(0, 19) : "")].join("|");
  const have = new Map(existing.filter(v => String(v.id).startsWith("cadence")).map(v => [v.id, key(v)]));
  const keep = new Set(wanted.map(v => v.id));
  return { put: wanted.filter(v => have.get(v.id) !== key(v)).map(v => ({ ...v, isNew: !have.has(v.id) })), drop: [...have.keys()].filter(id => !keep.has(id)) };
};

// ── Interactive Calendar & Two-Way Google Calendar Helpers ──
const pad2 = n => String(n).padStart(2, "0");
const localDateTimeStr = ms => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
};
const addDaysISO = (iso, days) => {
  const d = new Date(iso + "T12:00:00");
  d.setDate(d.getDate() + days);
  return isoDate(d);
};
// Monday-first 7-day ISO array containing `iso`.
const weekDates = iso => {
  const d = new Date(iso + "T12:00:00");
  const dow = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - dow);
  return Array.from({ length: 7 }, (_, k) => {
    const x = new Date(d); x.setDate(d.getDate() + k);
    return isoDate(x);
  });
};
// Snap minutes within a day [0..1440] to `step` (default 15 min).
const snapMinutes = (mins, step = 15) => Math.max(0, Math.min(1440, Math.round(mins / step) * step));
// Enforce minimum duration (default 15 min).
const clampEventRange = (startMs, endMs, minMs = SLOT_MIN) => ({
  s: startMs,
  e: Math.max(endMs, startMs + minMs),
});
// Move an event to start on `targetIso` while keeping time-of-day and duration intact.
const shiftEventByDays = (ev, targetIso) => {
  if (ev.allDay) {
    const startDay = isoDate(ev.s);
    const spanDays = Math.max(1, Math.round((new Date(isoDate(Math.max(ev.s, ev.e - 1)) + "T12:00:00") - new Date(startDay + "T12:00:00")) / 86400000) + 1);
    const s = new Date(targetIso + "T00:00:00").getTime();
    const e = new Date(addDaysISO(targetIso, spanDays) + "T00:00:00").getTime();
    return { s, e };
  }
  const orig = new Date(ev.s);
  const dur = Math.max(SLOT_MIN, ev.e - ev.s);
  const [y, m, day] = targetIso.split("-").map(Number);
  const s = new Date(y, m - 1, day, orig.getHours(), orig.getMinutes(), orig.getSeconds(), 0).getTime();
  return { s, e: s + dur };
};
// Project visible Google events and dated Cadence tasks for one day into { allDay, timed }.
const calendarItemsForDay = (iso, state, gcalCopy, hiddenCals, canEditEvents) => {
  const hidden = new Set(hiddenCals || []);
  const calMap = new Map(((gcalCopy && gcalCopy.calendars) || []).map(c => [c.id, c]));
  const allDay = [], timed = [];
  const dayStart = new Date(iso + "T00:00:00").getTime();
  const dayEnd = new Date(addDaysISO(iso, 1) + "T00:00:00").getTime();

  const evByDay = eventsByDay(gcalCopy && gcalCopy.events ? gcalCopy.events : []);
  (evByDay[iso] || []).forEach((v, idx) => {
    if (v.calId && hidden.has(v.calId)) return;
    const cal = v.calId ? calMap.get(v.calId) : null;
    const writable = !!(canEditEvents && v.id && v.calId && (!cal || cal.writable));
    const item = {
      kind: "gcal",
      key: `g:${v.calId || ""}:${v.id || idx}:${iso}`,
      id: v.id || "",
      calId: v.calId || "",
      s: v.s,
      e: v.e,
      title: v.title || "(No title)",
      allDay: !!v.allDay,
      free: !!v.free,
      color: (cal && cal.color) || "",
      writable,
      raw: v,
    };
    if (item.allDay) allDay.push(item);
    else timed.push(item);
  });

  if (!hidden.has("__tasks__") && state) {
    DATED.forEach(l => (state[l] || []).forEach(i => {
      if (i.dueDate === iso) {
        const hasTime = /^\d{2}:\d{2}$/.test(i.dueTime || "");
        if (hasTime) {
          const mins = Number(i.dueTime.slice(0, 2)) * 60 + Number(i.dueTime.slice(3, 5));
          const span = Number(i.duration) > 0 ? Math.round(Number(i.duration)) : GCAL_EVENT_MIN;
          const s = dayStart + mins * 60000;
          const e = Math.min(dayEnd, s + Math.max(15, span) * 60000);
          timed.push({
            kind: "task", key: `t:${l}:${i.id}:due`, id: i.id, list: l, taskKind: "due",
            s, e, title: i.title || "", allDay: false, color: "", writable: true, raw: i,
          });
        } else {
          allDay.push({
            kind: "task", key: `t:${l}:${i.id}:due`, id: i.id, list: l, taskKind: "due",
            s: dayStart, e: dayEnd, title: i.title || "", allDay: true, color: "", writable: true, raw: i,
          });
        }
      }
      if (i.startDate === iso && i.startDate !== i.dueDate) {
        allDay.push({
          kind: "task", key: `t:${l}:${i.id}:start`, id: i.id, list: l, taskKind: "start",
          s: dayStart, e: dayEnd, title: i.title || "", allDay: true, color: "", writable: true, raw: i,
        });
      }
    }));
  }
  timed.sort((a, b) => a.s - b.s || a.e - b.e);
  return { allDay, timed };
};

// Build Google Calendar v3 event request body from a draft { title, allDay, s, e, startDate, endDate, desc, loc }.
const buildGcalEventBody = (draft, timeZone) => {
  const body = {
    summary: String(draft.title || "").trim().slice(0, 500) || "(No title)",
  };
  if (draft.desc !== undefined) body.description = String(draft.desc || "");
  if (draft.loc !== undefined) body.location = String(draft.loc || "");
  if (draft.allDay) {
    const startDay = draft.startDate || isoDate(draft.s);
    const endIncl = draft.endDate || isoDate(Math.max(draft.s, (draft.e || draft.s + 86400000) - 1));
    const endExcl = addDaysISO(endIncl < startDay ? startDay : endIncl, 1);
    body.start = { date: startDay };
    body.end = { date: endExcl };
  } else {
    const { s, e } = clampEventRange(draft.s, draft.e);
    body.start = { dateTime: localDateTimeStr(s), timeZone };
    body.end = { dateTime: localDateTimeStr(e), timeZone };
  }
  return body;
};

// Compute updated start/end for a recurring parent event given an instance's old and new timestamps.
const applyRecurringDelta = (parent, oldS, oldE, newS, newE, timeZone) => {
  const isAllDay = !!(parent.start && parent.start.date);
  if (isAllDay) {
    const deltaDays = Math.round((new Date(isoDate(newS) + "T12:00:00") - new Date(isoDate(oldS) + "T12:00:00")) / 86400000);
    const newSpanDays = Math.max(1, Math.round((new Date(isoDate(Math.max(newS, newE - 1)) + "T12:00:00") - new Date(isoDate(newS) + "T12:00:00")) / 86400000) + 1);
    const pStart = addDaysISO(parent.start.date, deltaDays);
    return {
      start: { date: pStart },
      end: { date: addDaysISO(pStart, newSpanDays) },
    };
  }
  const pStartMs = new Date(parent.start.dateTime).getTime();
  const deltaStart = newS - oldS;
  const newDur = Math.max(SLOT_MIN, newE - newS);
  const nextS = pStartMs + deltaStart;
  const tz = (parent.start && parent.start.timeZone) || timeZone;
  return {
    start: { dateTime: localDateTimeStr(nextS), timeZone: tz },
    end: { dateTime: localDateTimeStr(nextS + newDur), timeZone: tz },
  };
};

// Pure optimistic cache updater for gtd_gcal_v1 snapshots.
const patchGcalCache = (copy, op) => {
  if (!copy || !Array.isArray(copy.events)) return copy;
  const events = copy.events.slice();
  if (op.type === "create") {
    return { ...copy, events: [...events, op.event] };
  }
  if (op.type === "replace") {
    const idx = events.findIndex(v => v.id === op.tempId);
    if (idx >= 0) events[idx] = op.event;
    else events.push(op.event);
    return { ...copy, events };
  }
  if (op.type === "update") {
    return {
      ...copy,
      events: events.map(v => (v.id === op.id && (!op.calId || v.calId === op.calId)) ? { ...v, ...op.patch } : v),
    };
  }
  if (op.type === "delete") {
    return {
      ...copy,
      events: events.filter(v => !(v.id === op.id && (!op.calId || v.calId === op.calId))),
    };
  }
  if (op.type === "deleteSeries") {
    return {
      ...copy,
      events: events.filter(v => !((v.recurringEventId === op.recurringEventId || v.id === op.recurringEventId) && (!op.calId || v.calId === op.calId))),
    };
  }
  return copy;
};

// ═══ DATA CORE (schema v2) ═══════════════════════════════════
// Pure data functions — no DOM, no network. tests/test_data_core.js runs this file in a bare
// Node VM, so keep it free of JSX and browser APIs.
//
// Schema v2: every item carries its own `_updatedAt` (ms) and an explicit
// `projectId` link (no more [Project] title prefixes in stored data);
// the state carries `contexts` (user-editable), `tombstones` {id: deletedAt}
// so deletions survive merging, and `_metaUpdatedAt` for non-item settings.
const SCHEMA_VERSION = 2;
const ARCHIVE_DAYS   = 90;   // done items older than this rotate into the archive store
const TOMB_DAYS      = 60;   // tombstones are pruned after this (all devices have synced)

const pickLists      = src => Object.fromEntries(LISTS.map(l => [l, Array.isArray(src[l]) ? src[l] : []]));
const looksLikeState = d   => d && typeof d === "object" && LISTS.some(l => Array.isArray(d[l]));
const sameState      = (x, y) => JSON.stringify(x) === JSON.stringify(y);
const stripPrefix    = t   => (t||"").replace(/^\[[^\]]+\]\s*/, "").trim();

// id → title for everything that can BE a project (active, deferred, or closed).
const projIndex = s => {
  const m = new Map();
  ["projects","someday","done"].forEach(l => (s[l]||[]).forEach(p => { if (!m.has(p.id)) m.set(p.id, p.title); }));
  return m;
};

// Capture convenience: typing "[Project] action" links the action to an EXISTING
// project by name (active or someday). No match ⇒ the title stays as typed.
const linkByPrefix = (title, s) => {
  const p = exProj(title);
  if (p) {
    const key = p.trim().toLowerCase();
    const hit = ["projects","someday"].flatMap(l => s[l]||[]).find(x => (x.title||"").trim().toLowerCase() === key);
    if (hit) return { title: stripPrefix(title), projectId: hit.id };
  }
  return { title: (title||"").trim(), projectId: "" };
};

// Upgrade any stored/imported/remote state to schema v2. v1 → v2 stamps every
// item with the old state-level clock and converts [Project] title prefixes to
// projectId links (matched case-insensitively against projects/someday/done).
const migrate = raw => {
  if (!looksLikeState(raw)) return null;
  const s = { ...fresh(), ...pickLists(raw) };
  s._reviewedAt = raw._reviewedAt || 0;
  if (raw._reviewDay != null) s._reviewDay = raw._reviewDay;
  s._updatedAt     = raw._updatedAt || 0;
  s.contexts       = Array.isArray(raw.contexts) && raw.contexts.length ? [...raw.contexts] : [...CONTEXTS];
  s.agentContext   = typeof raw.agentContext === "string" ? raw.agentContext : "";
  s.pomoConfig     = pomoSettings(raw.pomoConfig);
  s.workoutPlans   = Array.isArray(raw.workoutPlans) ? raw.workoutPlans : null;   // null: the built-in ones
  s.tombstones     = raw.tombstones && typeof raw.tombstones === "object" ? { ...raw.tombstones } : {};
  s._metaUpdatedAt = raw._metaUpdatedAt || 0;
  if ((raw.schemaVersion || 1) < 2) {
    const stamp  = raw._updatedAt || Date.now();
    const byName = new Map();
    ["projects","someday","done"].forEach(l => (s[l]||[]).forEach(p => {
      const k = (p.title||"").trim().toLowerCase();
      if (k && !byName.has(k)) byName.set(k, p.id);
    }));
    LISTS.forEach(l => { s[l] = (s[l]||[]).map(i => {
      const out = { ...i };
      if (out._updatedAt == null) out._updatedAt = stamp;
      if (out.projectId === undefined) {
        const p  = exProj(out.title);
        const id = p ? byName.get(p.trim().toLowerCase()) : undefined;
        if (id !== undefined && id !== out.id) { out.projectId = id; out.title = stripPrefix(out.title) || out.title; }
        else out.projectId = "";
      }
      return out;
    }); });
    if (!raw._metaUpdatedAt) s._metaUpdatedAt = stamp;
  }
  s.schemaVersion = SCHEMA_VERSION;
  return s;
};

// Stamp `_updatedAt` on every item that changed vs `prev` (same-reference items
// skip instantly, deep-equal copies skip too), bump `_metaUpdatedAt` when the
// settings (contexts / review day) changed, and advance the state clock.
// Mutations build plain next-states; `upd` runs them through here — no call
// site has to remember to stamp anything.
const stampChanges = (prev, next) => {
  const t   = Date.now();
  const out = { ...next };
  LISTS.forEach(l => {
    const pm = new Map(((prev && prev[l]) || []).map(i => [i.id, i]));
    out[l] = (next[l] || []).map(i => {
      const p = pm.get(i.id);
      if (p === i) return i;
      if (p && JSON.stringify(p) === JSON.stringify(i)) return i;
      return { ...i, _updatedAt: t };
    });
  });
  if (prev && (JSON.stringify(prev.contexts) !== JSON.stringify(next.contexts) || prev._reviewDay !== next._reviewDay || prev.agentContext !== next.agentContext || JSON.stringify(prev.pomoConfig) !== JSON.stringify(next.pomoConfig) || JSON.stringify(prev.workoutPlans || null) !== JSON.stringify(next.workoutPlans || null)))
    out._metaUpdatedAt = t;
  out._updatedAt = t;
  return out;
};

// Item-level merge — the heart of multi-device sync. Union across ALL lists
// keyed by item id; on a clash the copy with the newer `_updatedAt` wins whole
// (fields AND which list it lives in, so moves propagate). Ties keep `a` —
// call with local first. A tombstone kills any copy older than the deletion,
// so deletes propagate instead of resurrecting. Two devices editing DIFFERENT
// items concurrently now both keep their changes (v1 whole-state LWW lost one).
// Finished sessions survive whichever copy wins. Crediting stamps nothing, so a device
// waking with a stale copy can't beat an edit made elsewhere while it slept. Days are
// sorted so two devices serialize alike and sync settles.
const withPomos = (winner, x, y) => {
  if (!x.pomos && !y.pomos) return winner;
  const days = { ...x.pomos };
  Object.entries(y.pomos||{}).forEach(([d, c]) => { days[d] = Math.max(days[d]||0, c); });
  return { ...winner, pomos: Object.fromEntries(Object.entries(days).sort()) };
};
const mergeStates = (a, b) => {
  const A = migrate(a) || fresh(), B = migrate(b) || fresh();
  const index = s => { const m = new Map(); LISTS.forEach(l => (s[l]||[]).forEach(i => { if (!m.has(i.id)) m.set(i.id, { i, l }); })); return m; };
  const ia = index(A), ib = index(B);
  const tombs = { ...A.tombstones };
  Object.entries(B.tombstones).forEach(([id, t]) => { if (!(tombs[id] >= t)) tombs[id] = t; });
  const out = fresh();
  const seen = new Set();
  const choose = id => {
    const ea = ia.get(id), eb = ib.get(id);
    const e  = !eb ? ea : !ea ? eb : ((eb.i._updatedAt||0) > (ea.i._updatedAt||0) ? eb : ea);
    if (!(tombs[id] > (e.i._updatedAt||0))) out[e.l].push(ea && eb ? withPomos(e.i, ea.i, eb.i) : e.i);
  };
  LISTS.forEach(l => (A[l]||[]).forEach(i => { if (!seen.has(i.id)) { seen.add(i.id); choose(i.id); } }));
  LISTS.forEach(l => (B[l]||[]).forEach(i => { if (!seen.has(i.id)) { seen.add(i.id); choose(i.id); } }));
  const cutoff = Date.now() - TOMB_DAYS*86400000;
  out.tombstones = Object.fromEntries(Object.entries(tombs).filter(([,t]) => t >= cutoff));
  const meta = (B._metaUpdatedAt||0) > (A._metaUpdatedAt||0) ? B : A;
  out.contexts = Array.isArray(meta.contexts) && meta.contexts.length ? [...meta.contexts] : [...CONTEXTS];
  if (meta._reviewDay != null) out._reviewDay = meta._reviewDay;
  out.agentContext = meta.agentContext || "";
  out.pomoConfig = pomoSettings(meta.pomoConfig);
  out.workoutPlans = meta.workoutPlans || null;
  out._metaUpdatedAt = Math.max(A._metaUpdatedAt||0, B._metaUpdatedAt||0);
  out._reviewedAt    = Math.max(A._reviewedAt||0,    B._reviewedAt||0);
  out._updatedAt     = Math.max(A._updatedAt||0,     B._updatedAt||0);
  return out;
};

// Archive store (separate from live state so day-to-day sync stays small):
// append-only union by id, newest first.
const mergeArchive = (a, b) => {
  const m = new Map();
  [...(Array.isArray(a)?a:[]), ...(Array.isArray(b)?b:[])].forEach(i => { if (i && !m.has(i.id)) m.set(i.id, i); });
  return Array.from(m.values()).sort((x, y) => String(y.doneAt||y.created||"").localeCompare(String(x.doneAt||x.created||"")));
};

// Rotate done items older than ARCHIVE_DAYS into the archive. They're
// tombstoned in the live state so other devices retire their copies through
// the normal merge instead of resurrecting them. Returns null when nothing
// needs to move.
const splitArchive = (state, archive) => {
  const cut = new Date(Date.now() - ARCHIVE_DAYS*86400000).toISOString();
  const stay = [], go = [];
  (state.done||[]).forEach(i => ((i.doneAt||i.created||"") < cut ? go : stay).push(i));
  if (!go.length) return null;
  const t = Date.now();
  const tombs = { ...state.tombstones };
  go.forEach(i => { tombs[i.id] = t; });
  return { state: { ...state, done: stay, tombstones: tombs, _updatedAt: t },
           archive: mergeArchive(archive, go) };
};

// Today = a derived cross-list view, never a stored list: the actionable items
// from TODAY_LISTS that want attention now, deduped by id with priority
// overdue > focus > due > started, ties broken by dueTime (timed appointments
// first). Each row carries `_list` (where it actually lives) and `_kind`.
// Shared by TodayView, FloatToday, the sidebar badge and the Android widget
// snapshot so the four can never drift apart.
const TODAY_RANK = { overdue:0, focus:1, due:2, started:3 };
const todayRows = (state, todayISO) => {
  const seen = new Set(), rows = [];
  TODAY_LISTS.forEach(l => (state[l]||[]).forEach(i => {
    if (seen.has(i.id) || isDeferred(i, todayISO)) return;   // tickler: not actionable yet
    const od    = !!(i.dueDate && i.dueDate < todayISO);
    const due   = i.dueDate === todayISO;
    const foc   = l === "next" && i.focusDate === todayISO;
    // tickler fired: its start date has arrived — surface it as on-deck
    const start = !!(i.startDate && i.startDate <= todayISO);
    if (!(od || due || foc || start)) return;
    seen.add(i.id);
    rows.push({ ...i, _list:l, _kind: od ? "overdue" : foc ? "focus" : due ? "due" : "started" });
  }));
  return rows.sort((a, b) => (TODAY_RANK[a._kind] - TODAY_RANK[b._kind])
                          || ((a.dueTime||"24:00").localeCompare(b.dueTime||"24:00")));
};

// Changing lists: a wait counts from the day it starts, and who was waited on doesn't follow the item out.
const relist = (item, from, to, day) =>
  to === "waiting" ? { ...item, waitingSince: item.waitingSince || day }
  : from === "waiting" && to !== "done" ? { ...item, waitingFor:"", waitingSince:"" } : item;
// A wait that began as a capture days earlier is as old as the delegation, not the capture.
const waitDays = (item, now) => Math.max(0, Math.floor((now - new Date(item.waitingSince ? item.waitingSince+"T00:00" : item.created).getTime()) / 86400000)) || 0;
// Where a Done item goes back to. Items finished before the list was recorded have none,
// so anything other items still point at is taken for a project.
const restoreList = (state, item) =>
  item.doneFrom !== "done" && LISTS.indexOf(item.doneFrom) >= 0 ? item.doneFrom
  : LISTS.some(l => (state[l]||[]).some(i => i.projectId === item.id)) ? "projects" : "next";
// Next Actions order: overdue, then today's stars, then by due date; the rest stay as stored.
const engageSort = (list, day) => {
  const rank = i => i.dueDate && i.dueDate < day ? 0 : i.focusDate === day ? 1 : i.dueDate ? 2 : 3;
  return list.map((i, k) => [i, k]).sort(([a, x], [b, y]) =>
    rank(a) - rank(b) || (a.dueDate||"").localeCompare(b.dueDate||"") || x - y).map(([i]) => i);
};
// "I have this much time/energy": what needs that or less, and whatever was never sized.
const fitsLevel = (scale, need, have) => have === "all" || !need || scale.indexOf(need) <= scale.indexOf(have);
// Case-insensitive match on what the owner can see of an item.
const matchesText = (i, q) => !q.trim() || [i.title, i.note, i.waitingFor, i.context].some(v => String(v||"").toLowerCase().indexOf(q.trim().toLowerCase()) >= 0);

// ── Natural-language date, time & recurrence parser ───────────
// Pure, zero-dependency, local-date math using noon timestamps to avoid DST drift.
const _WD_MAP = { sun:0, sunday:0, mon:1, monday:1, tue:2, tues:2, tuesday:2, wed:3, wednesday:3, thu:4, thur:4, thurs:4, thursday:4, fri:5, friday:5, sat:6, saturday:6 };
const _WD_SHORT = ["sun","mon","tue","wed","thu","fri","sat"];
const _WD_ORDER = { 1:0, 2:1, 3:2, 4:3, 5:4, 6:5, 0:6 };
const _WD_PAT = "(?:monday|mon|tuesday|tues|tue|wednesday|wed|thursday|thurs|thur|thu|friday|fri|saturday|sat|sunday|sun)";
const _MON_MAP = { jan:0, january:0, feb:1, february:1, mar:2, march:2, apr:3, april:3, may:4, jun:5, june:5, jul:6, july:6, aug:7, august:7, sep:8, sept:8, september:8, oct:9, october:9, nov:10, november:10, dec:11, december:11 };
const _MON_PAT = "(?:january|jan|february|feb|march|mar|april|apr|may|june|jun|july|jul|august|aug|september|sept|sep|october|oct|november|nov|december|dec)";

const _ymdParts = iso => iso.split("-").map(Number);
const _ymdAddDays = (iso, days) => {
  const [y, m, d] = _ymdParts(iso);
  return isoDate(new Date(y, m - 1, d + days, 12, 0, 0, 0));
};
const _ymdDiffDays = (aIso, bIso) => {
  const [ay, am, ad] = _ymdParts(aIso);
  const [by, bm, bd] = _ymdParts(bIso);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86400000);
};
const _ymdDow = iso => {
  const [y, m, d] = _ymdParts(iso);
  return new Date(y, m - 1, d, 12, 0, 0, 0).getDay();
};
const _ymdAddMonths = (iso, months, targetDay) => {
  const [y, m, d] = _ymdParts(iso);
  const tm = y * 12 + (m - 1) + months;
  const ny = Math.floor(tm / 12), nm = tm % 12;
  const last = new Date(ny, nm + 1, 0, 12, 0, 0, 0).getDate();
  const nd = targetDay === "last" ? last : Math.min(targetDay != null ? targetDay : d, last);
  return isoDate(new Date(ny, nm, nd, 12, 0, 0, 0));
};
const _ymdAddYears = (iso, years) => {
  const [y, m, d] = _ymdParts(iso);
  const ny = y + years;
  const last = new Date(ny, m, 0, 12, 0, 0, 0).getDate();
  return isoDate(new Date(ny, m - 1, Math.min(d, last), 12, 0, 0, 0));
};
const _validYmd = (y, m, d) => {
  if (m < 1 || m > 12 || d < 1 || d > 31 || y < 1900 || y > 2199) return false;
  const dt = new Date(y, m - 1, d, 12, 0, 0, 0);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
};
const _ord = n => {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return n + "th";
  return n + ({ 1:"st", 2:"nd", 3:"rd" }[n % 10] || "th");
};

const _REC_BODY_RE = new RegExp(
  "^(?:" +
    "(last\\s+day(?:\\s+of\\s+(?:the\\s+)?month)?)|" +
    "(\\d{1,2})(?:st|nd|rd|th)(?:\\s+of\\s+(?:the\\s+)?month)?|" +
    "(\\d+)\\s+(day|week|month|year)s?|" +
    "other\\s+(day|week|month|year)|" +
    "(business\\s+day|weekdays?|workdays?)|" +
    "(weekends?)|" +
    "(daily|day)|" +
    "(weekly|week)|" +
    "(monthly|month)|" +
    "(yearly|annual|annually|year)|" +
    "(" + _WD_PAT + "(?:(?:\\s*,\\s*(?:and\\s+)?|\\s+(?:and|&)\\s+)" + _WD_PAT + ")*)" +
  ")$",
  "i"
);

// Parse a Todoist-style recurrence rule into a normalized descriptor, or null.
const parseRecurrence = raw => {
  const s = String(raw || "").trim();
  if (!s) return null;
  let rel = false, body = "";
  const mStandalone = s.match(/^(daily|weekly|monthly|yearly)$/i);
  if (mStandalone) {
    body = mStandalone[1].toLowerCase();
  } else {
    const mEvery = s.match(/^every(!)?\s+(.+)$/i);
    if (!mEvery) return null;
    rel = !!mEvery[1];
    body = mEvery[2].trim();
  }
  const m = body.match(_REC_BODY_RE);
  if (!m) return null;
  const pfx = rel ? "every! " : "every ";
  if (m[1]) return { rel, kind:"dom", interval:1, dom:"last", rule: pfx + "last day" };
  if (m[2]) {
    const n = parseInt(m[2], 10);
    if (n < 1 || n > 31) return null;
    return { rel, kind:"dom", interval:1, dom:n, rule: pfx + _ord(n) };
  }
  if (m[3] && m[4]) {
    const n = parseInt(m[3], 10);
    const unit = m[4].toLowerCase();
    if (n < 1 || n > 999) return null;
    return { rel, kind:unit, interval:n, rule: pfx + (n === 1 ? unit : n + " " + unit + "s") };
  }
  if (m[5]) {
    const unit = m[5].toLowerCase();
    return { rel, kind:unit, interval:2, rule: pfx + "2 " + unit + "s" };
  }
  if (m[6]) return { rel, kind:"weekdays", interval:1, days:[1,2,3,4,5], rule: pfx + "weekday" };
  if (m[7]) return { rel, kind:"weekdays", interval:1, days:[0,6], rule: pfx + "weekend" };
  if (m[8]) return { rel, kind:"day", interval:1, rule: pfx + "day" };
  if (m[9]) return { rel, kind:"week", interval:1, rule: pfx + "week" };
  if (m[10]) return { rel, kind:"month", interval:1, rule: pfx + "month" };
  if (m[11]) return { rel, kind:"year", interval:1, rule: pfx + "year" };
  if (m[12]) {
    const names = m[12].toLowerCase().split(/\s*,\s*(?:and\s+)?|\s+(?:and|&)\s+/).filter(Boolean);
    const seen = new Set(), days = [];
    for (const nm of names) {
      const d = _WD_MAP[nm];
      if (d === undefined) return null;
      if (!seen.has(d)) { seen.add(d); days.push(d); }
    }
    if (!days.length) return null;
    days.sort((a, b) => _WD_ORDER[a] - _WD_ORDER[b]);
    if (days.length === 7) return { rel, kind:"day", interval:1, rule: pfx + "day" };
    return { rel, kind:"weekdays", interval:1, days, rule: pfx + days.map(d => _WD_SHORT[d]).join(", ") };
  }
  return null;
};

const _firstRecurrenceDate = (p, todayISO) => {
  if (!p) return "";
  if (p.rel) return todayISO;
  if (p.kind === "weekdays") {
    for (let k = 0; k < 7; k++) {
      const cand = _ymdAddDays(todayISO, k);
      if (p.days.indexOf(_ymdDow(cand)) >= 0) return cand;
    }
    return todayISO;
  }
  if (p.kind === "dom") {
    const cand = _ymdAddMonths(todayISO, 0, p.dom);
    return cand >= todayISO ? cand : _ymdAddMonths(todayISO, 1, p.dom);
  }
  return todayISO;
};

// Compute the next occurrence ISO date ("YYYY-MM-DD") for a recurring rule.
// - `every! ...`: relative to `completedISO`.
// - `every ...`: relative to `currentDueISO || completedISO`, advancing past `completedISO` if overdue.
const nextRecurrenceDate = (rule, currentDueISO, completedISO) => {
  const p = parseRecurrence(rule);
  if (!p) return "";
  const today = aiIsDate(completedISO) ? completedISO : isoDate(new Date());
  const base = p.rel ? today : (aiIsDate(currentDueISO) ? currentDueISO : today);
  const step = from => {
    if (p.kind === "day")   return _ymdAddDays(from, p.interval);
    if (p.kind === "week")  return _ymdAddDays(from, p.interval * 7);
    if (p.kind === "month") return _ymdAddMonths(from, p.interval, null);
    if (p.kind === "year")  return _ymdAddYears(from, p.interval);
    if (p.kind === "weekdays") {
      for (let k = 1; k <= 7; k++) {
        const cand = _ymdAddDays(from, k);
        if (p.days.indexOf(_ymdDow(cand)) >= 0) return cand;
      }
      return _ymdAddDays(from, 1);
    }
    if (p.kind === "dom") {
      const cand = _ymdAddMonths(from, 0, p.dom);
      return cand > from ? cand : _ymdAddMonths(from, 1, p.dom);
    }
    return _ymdAddDays(from, 1);
  };
  let next = step(base);
  if (!p.rel) {
    let guard = 0;
    while (next <= today && guard++ < 1000) next = step(next);
  }
  return next;
};

// Pure task completion helper handling both one-off and recurring tasks.
const completeItem = (state, list, id, completedISO) => {
  const arr = state[list] || [];
  const idx = arr.findIndex(i => i.id === id);
  if (idx < 0) return state;
  const item = arr[idx];
  const today = aiIsDate(completedISO) ? completedISO : isoDate(new Date());
  const rec = item.recurrence ? parseRecurrence(item.recurrence) : null;
  if (!rec) {
    return {
      ...state,
      [list]: arr.filter((_, k) => k !== idx),
      done: [{ ...item, doneAt: ts(), doneFrom: list }, ...(state.done || [])],
    };
  }
  const nextDue = nextRecurrenceDate(item.recurrence, item.dueDate, today);
  let nextStart = item.startDate || "";
  if (item.startDate && aiIsDate(item.startDate) && aiIsDate(item.dueDate) && aiIsDate(nextDue)) {
    const delta = _ymdDiffDays(item.dueDate, nextDue);
    nextStart = _ymdAddDays(item.startDate, delta);
  }
  // Finished pomodoros stay on the active task, the one a merge keeps them on: a copy here would count each of them twice.
  const { pomos, ...once } = item;
  const snapshot = { ...once, id: Date.now() + Math.random(), recurrence: "", doneAt: ts(), doneFrom: list };
  const updated = { ...item, dueDate: nextDue, focusDate: "", startDate: nextStart };
  const nextList = [...arr];
  nextList[idx] = updated;
  return {
    ...state,
    [list]: nextList,
    done: [snapshot, ...(state.done || [])],
  };
};

// Inline regex for recurrence inside free-form task text.
const _REC_INLINE_RE = new RegExp(
  "(?:^|(?<=\\s))(?:" +
    "every!?\\s+(?:" +
      "last\\s+day(?:\\s+of\\s+(?:the\\s+)?month)?|" +
      "\\d{1,2}(?:st|nd|rd|th)(?:\\s+of\\s+(?:the\\s+)?month)?|" +
      "\\d+\\s+(?:days?|weeks?|months?|years?)|" +
      "other\\s+(?:day|week|month|year)|" +
      "business\\s+day|weekdays?|workdays?|weekends?|" +
      "daily|day|weekly|week|monthly|month|yearly|annual|annually|year|" +
      _WD_PAT + "(?:(?:\\s*,\\s*(?:and\\s+)?|\\s+(?:and|&)\\s+)" + _WD_PAT + ")*" +
    ")|" +
    "(?:daily|weekly|monthly|yearly)" +
  ")(?=\\s|$)",
  "gi"
);

// Some short forms are also words or names: SAT, Tom, Sun Life, "doanh thu", "weekly report". Losing a word from a title is
// worse than missing a date, so they count only when plainly meant: next to a time, or in small letters at the end of the title.
// "thu" ends Vietnamese titles too, so it always needs the time. (this|next|every <day> never comes here.)
const _TIME_PAT = "(?:\\d{1,2}(?::\\d{2})?\\s?(?:am|pm)|(?:[01]?\\d|2[0-3]):[0-5]\\d)";
const _TIME_AFTER_RE  = new RegExp("^\\s+(?:at\\s+)?" + _TIME_PAT + "(?=\\s|$)", "i");
const _TIME_BEFORE_RE = new RegExp("(?:^|\\s)" + _TIME_PAT + "\\s+(?:on\\s+)?$", "i");
const _WORDLIKE_RE = /^(?:mon|tue|wed|thu|fri|sat|sun|tod|tom|daily|weekly|monthly|yearly)$/i;
const _plainlyDate = (src, start, word) => {
  if (!_WORDLIKE_RE.test(word)) return true;
  const small = word === word.toLowerCase(), after = src.slice(start + word.length);
  if (!small && (word === word.toUpperCase() || /^to[md]$/i.test(word))) return false;
  if (_TIME_AFTER_RE.test(after) || _TIME_BEFORE_RE.test(src.slice(0, start))) return true;
  return small && word !== "thu" && !after.trim();
};

// Parse natural-language date, time, recurrence, and duration phrases from a task title.
// Pure, zero DOM/browser APIs.
// → { cleanTitle, dueDate, dueTime, recurrence, duration, match, durationMatch, matches }
const _DUR_INLINE_RE = /(?:^|(?<=\s))for\s+(?:(\d+)\s*(?:h|hr|hrs|hour|hours)\s*(\d+)\s*(?:m|min|mins|minute|minutes)?|(\d+(?:\.\d+)?)\s*(?:h|hr|hrs|hour|hours)|(\d+)\s*(?:m|min|mins|minute|minutes))(?=\s|$)/gi;
const parseTaskInput = (text, nowDate) => {
  const src = String(text == null ? "" : text);
  const now = nowDate instanceof Date ? nowDate : (nowDate ? new Date(nowDate) : new Date());
  const today = isoDate(now);
  const curY = now.getFullYear();
  const tokens = [];
  const overlaps = (s, e) => tokens.some(tok => s < tok.end && e > tok.start);
  const push = tok => { if (!overlaps(tok.start, tok.end)) tokens.push(tok); };

  // 1. Recurrence (highest priority)
  let m;
  _REC_INLINE_RE.lastIndex = 0;
  while ((m = _REC_INLINE_RE.exec(src)) !== null) {
    const raw = m[0];
    const p = _plainlyDate(src, m.index, raw) && parseRecurrence(raw);
    if (p) push({ start: m.index, end: m.index + raw.length, type: "rec", value: p.rule, parsed: p });
  }

  // 2. Dates
  const scanDate = (re, resolve) => {
    re.lastIndex = 0;
    while ((m = re.exec(src)) !== null) {
      const start = m.index, end = m.index + m[0].length;
      if (overlaps(start, end)) continue;
      const val = resolve(m);
      if (val) push({ start, end, type: "date", value: val });
    }
  };

  // ISO YYYY-MM-DD
  scanDate(/(?:^|(?<=\s))(\d{4})-(\d{2})-(\d{2})(?=\s|$)/g, r => {
    const y = +r[1], mo = +r[2], d = +r[3];
    return _validYmd(y, mo, d) ? r[0] : "";
  });

  // Explicit: Month Day [Year] (e.g. "Jan 15", "January 15, 2027", "Jan 15th"), but not "may 5 people come"
  scanDate(new RegExp("(?:^|(?<=\\s))(" + _MON_PAT + ")\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s+(\\d{4}))?(?=\\s|$)", "gi"), r => {
    const rest = src.slice(r.index + r[0].length);
    if (/^may$/i.test(r[1]) && !r[3] && rest.trim() && !_TIME_AFTER_RE.test(rest)) return "";
    const mo = _MON_MAP[r[1].toLowerCase()] + 1;
    const d = +r[2];
    let y = r[3] ? +r[3] : curY;
    if (!_validYmd(y, mo, d)) return "";
    let iso = `${y}-${String(mo).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    if (!r[3] && iso < today && _validYmd(y + 1, mo, d)) {
      iso = `${y + 1}-${String(mo).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    }
    return iso;
  });

  // Explicit: Day Month [Year] (e.g. "15 Jan", "15th January 2027")
  scanDate(new RegExp("(?:^|(?<=\\s))(\\d{1,2})(?:st|nd|rd|th)?\\s+(" + _MON_PAT + ")(?:,?\\s+(\\d{4}))?(?=\\s|$)", "gi"), r => {
    const d = +r[1];
    const mo = _MON_MAP[r[2].toLowerCase()] + 1;
    let y = r[3] ? +r[3] : curY;
    if (!_validYmd(y, mo, d)) return "";
    let iso = `${y}-${String(mo).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    if (!r[3] && iso < today && _validYmd(y + 1, mo, d)) {
      iso = `${y + 1}-${String(mo).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    }
    return iso;
  });

  // Numeric D/M or DD/MM, day first like fmtDate (avoid matching inside longer paths)
  scanDate(/(?:^|(?<=\s))(\d{1,2})\/(\d{1,2})(?!\/\d)(?=\s|$)/g, r => {
    const d = +r[1], mo = +r[2];
    if (!_validYmd(curY, mo, d)) return "";
    let iso = `${curY}-${String(mo).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    if (iso < today && _validYmd(curY + 1, mo, d)) {
      iso = `${curY + 1}-${String(mo).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    }
    return iso;
  });

  // Relative: in <N> day(s)|week(s)|month(s)
  scanDate(/(?:^|(?<=\s))in\s+(\d+)\s+(day|week|month)s?(?=\s|$)/gi, r => {
    const n = +r[1], unit = r[2].toLowerCase();
    if (n < 0 || n > 9999) return "";
    if (unit === "day") return _ymdAddDays(today, n);
    if (unit === "week") return _ymdAddDays(today, n * 7);
    return _ymdAddMonths(today, n, null);
  });

  // next week
  scanDate(/(?:^|(?<=\s))next\s+week(?=\s|$)/gi, () => _ymdAddDays(today, 7));

  // today / tod / tomorrow / tom / tmr
  scanDate(/(?:^|(?<=\s))(today|tod|tomorrow|tom|tmr)(?=\s|$)/gi, r => {
    if (!_plainlyDate(src, r.index, r[1])) return "";
    const w = r[1].toLowerCase();
    return (w === "today" || w === "tod") ? today : _ymdAddDays(today, 1);
  });

  // (this | next )? <weekday>
  scanDate(new RegExp("(?:^|(?<=\\s))(?:(this|next)\\s+)?(" + _WD_PAT + ")(?=\\s|$)", "gi"), r => {
    const mod = (r[1] || "").toLowerCase();
    if (!mod && !_plainlyDate(src, r.index, r[2])) return "";
    const target = _WD_MAP[r[2].toLowerCase()];
    const curDow = _ymdDow(today);
    let diff = (target - curDow + 7) % 7;
    if (mod === "next") diff = diff === 0 ? 7 : diff;
    else if (mod === "") diff = diff === 0 ? 7 : diff;
    return _ymdAddDays(today, diff);
  });

  // 3. Times
  const scanTime = (re, resolve) => {
    re.lastIndex = 0;
    while ((m = re.exec(src)) !== null) {
      const start = m.index, end = m.index + m[0].length;
      if (overlaps(start, end)) continue;
      const val = resolve(m);
      if (val) push({ start, end, type: "time", value: val });
    }
  };

  // 12-hour: (at )?h(:mm)?\s?(am|pm)
  scanTime(/(?:^|(?<=\s))(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s?(am|pm)(?=\s|$)/gi, r => {
    let h = +r[1];
    const mi = r[2] ? +r[2] : 0;
    const ap = r[3].toLowerCase();
    if (h < 1 || h > 12 || mi < 0 || mi > 59) return "";
    if (ap === "am") h = h === 12 ? 0 : h;
    else h = h === 12 ? 12 : h + 12;
    return `${String(h).padStart(2,"0")}:${String(mi).padStart(2,"0")}`;
  });

  // 24-hour: (at )?HH:MM
  scanTime(/(?:^|(?<=\s))(?:at\s+)?([01]?\d|2[0-3]):([0-5]\d)(?=\s|$)/gi, r => {
    const h = +r[1], mi = +r[2];
    return `${String(h).padStart(2,"0")}:${String(mi).padStart(2,"0")}`;
  });

  // 4. Duration: "for <duration>" (e.g. "for 2h", "for 30m", "for 1h30m", "for 1.5h", "for 45 mins")
  let duration = 0;
  let durationMatch = null;
  _DUR_INLINE_RE.lastIndex = 0;
  while ((m = _DUR_INLINE_RE.exec(src)) !== null) {
    const start = m.index, end = m.index + m[0].length;
    if (overlaps(start, end)) continue;
    let mins = 0;
    if (m[1] != null && m[2] != null) mins = (+m[1]) * 60 + (+m[2]);
    else if (m[3] != null) mins = Math.round(parseFloat(m[3]) * 60);
    else if (m[4] != null) mins = +m[4];
    if (mins >= 1 && mins <= 1440) {
      duration = mins;
      durationMatch = { start, end, text: src.slice(start, end) };
    }
  }

  let dueDate = "", dueTime = "", recurrence = "", match = null;
  if (tokens.length) {
    // Group adjacent tokens (separated only by whitespace or "at"/"on").
    tokens.sort((a, b) => a.start - b.start);
    const clusters = [];
    tokens.forEach(tok => {
      const prev = clusters[clusters.length - 1];
      if (prev && /^\s*(?:(?:at|on)\s+)?$/i.test(src.slice(prev.end, tok.start))) {
        prev.end = tok.end;
        prev.items.push(tok);
      } else {
        clusters.push({ start: tok.start, end: tok.end, items: [tok] });
      }
    });

    // Choose highest-scoring cluster (rec+date+time > date+time > date/rec > time), rightmost on tie.
    const score = c => {
      const hasRec = c.items.some(t => t.type === "rec") ? 4 : 0;
      const hasDate = c.items.some(t => t.type === "date") ? 3 : 0;
      const hasTime = c.items.some(t => t.type === "time") ? 2 : 0;
      return hasRec + hasDate + hasTime;
    };
    let best = clusters[0];
    for (let i = 1; i < clusters.length; i++) {
      if (score(clusters[i]) >= score(best)) best = clusters[i];
    }

    const recTok = best.items.find(t => t.type === "rec");
    const dateTok = best.items.find(t => t.type === "date");
    const timeTok = best.items.find(t => t.type === "time");

    recurrence = recTok ? recTok.value : "";
    dueTime = timeTok ? timeTok.value : "";
    dueDate = dateTok ? dateTok.value : "";
    if (!dueDate && recTok) dueDate = _firstRecurrenceDate(recTok.parsed, today);
    if (!dueDate && dueTime) dueDate = today;
    match = { start: best.start, end: best.end, text: src.slice(best.start, best.end) };
  }

  const matches = [];
  if (match) matches.push({ ...match, kind: "date" });
  if (durationMatch) matches.push({ ...durationMatch, kind: "duration" });
  matches.sort((a, b) => a.start - b.start);

  if (!matches.length) {
    return { cleanTitle: src.trim(), dueDate: "", dueTime: "", recurrence: "", duration: 0, match: null, durationMatch: null, matches: [] };
  }

  let stripped = "", cursor = 0;
  matches.forEach(sp => {
    stripped += src.slice(cursor, sp.start) + " ";
    cursor = sp.end;
  });
  stripped = (stripped + src.slice(cursor)).replace(/\s+/g, " ").trim();
  const cleanTitle = stripped || src.trim();
  return {
    cleanTitle,
    dueDate,
    dueTime,
    recurrence,
    duration,
    match,
    durationMatch,
    matches,
  };
};

// ── AI ops ────────────────────────────────────────────────────
// Claude never sees a real item id (they're floats — costly to serialize, easy to
// mangle) and never mutates anything itself. aiProjection mints short aliases
// (n3, p1, w2) and hands back the alias→id map; the model proposes ops against
// those aliases; applyAiOps resolves them and folds the whole batch into ONE plain
// next state. Stamping stays with `upd` — same division of labour as drainWidgetOps.
const AI_OPS       = ["add","update","move","link","focus","complete","trash","remember"];
const AI_OPS_MAX   = 40;                                 // a runaway model may not rewrite the system
const AI_ADD_LISTS = LISTS.filter(l => l !== "done");    // reaching done is `complete`, not `add`
const AI_PATCH     = ["title","note","context","dueDate","dueTime","startDate","waitingFor","energy","time","recurrence"];
const AI_LETTER    = { inbox:"i", next:"n", projects:"p", waiting:"w", someday:"s", reference:"r", done:"d" };
const aiIsDate     = v => /^\d{4}-\d{2}-\d{2}$/.test(String(v||""));
const aiIsTime     = v => /^\d{2}:\d{2}$/.test(String(v||""));

// The one rendering of state for a prompt, and the one alias scheme. Line-oriented
// (≈40% fewer tokens than JSON for the same fields); empty fields are omitted.
// No raw item id ever appears in `text` — that is the point, and it is asserted.
//   opts = { lists?, max?, doneDays?, fields?:"title" }
const aiProjection = (state, todayISO, opts) => {
  const o     = opts || {};
  const lists = Array.isArray(o.lists) && o.lists.length ? o.lists : ["inbox","next","waiting","projects","someday"];
  const max   = o.max > 0 ? o.max : 120;
  const brief = o.fields === "title";
  const names = projIndex(state);
  const refs = {}, counts = {}, out = [];
  let truncated = false;
  const src = {};
  lists.forEach(l => {
    let all = state[l] || [];
    if (l === "done" && o.doneDays > 0) {
      const cut = Date.now() - o.doneDays * 86400000;
      all = all.filter(i => i.doneAt && new Date(i.doneAt).getTime() >= cut);
    }
    counts[l] = all.length;
    if (all.length > max) truncated = true;
    src[l] = all.slice(0, max);
  });
  // alias every shown item first, so a linked action can point at its project's alias
  const alias = new Map();
  lists.forEach(l => src[l].forEach((i, k) => { if (!alias.has(i.id)) alias.set(i.id, (AI_LETTER[l]||"x") + (k+1)); }));
  lists.forEach(l => {
    if (!src[l].length) return;
    out.push("## " + l + (counts[l] > src[l].length ? ` (showing ${src[l].length} of ${counts[l]})` : ""));
    src[l].forEach((i, k) => {
      const a = (AI_LETTER[l]||"x") + (k+1);
      refs[a] = i.id;
      const f = [a, (i.title||"").trim()];
      if (!brief) {
        if (i.context && i.context !== "@anywhere") f.push(i.context);
        if (i.dueDate)    f.push("due " + i.dueDate + (i.dueTime ? " " + i.dueTime : ""));
        if (i.recurrence) f.push("repeat " + i.recurrence);
        if (i.startDate)  f.push("start " + i.startDate);
        if (i.waitingFor) f.push("for:" + i.waitingFor);
        if (i.note)       f.push("note: " + String(i.note).replace(/\s+/g, " ").slice(0, 200));
        if (todayISO && i.focusDate === todayISO) f.push("focus");
        if (i.projectId)  f.push("proj " + (alias.get(i.projectId) || names.get(i.projectId) || "?"));
        const et = [i.energy ? "E:"+i.energy : "", i.time ? "T:"+i.time : ""].filter(Boolean).join(" ");
        if (et) f.push(et);
        if (i.pomos) f.push("pomodoros " + pomoTotal(i));
      }
      out.push(f.join(" | "));
    });
  });
  return { refs, text: out.join("\n"), counts, truncated };
};

// Fold a batch of model-proposed ops into ONE plain next state. Unknown or
// unapplicable ops are SKIPPED with a reason — nothing throws, so a half-wrong
// batch still applies its good half. A batch that changes nothing returns the
// input state BY REFERENCE, so the caller can skip upd (the `n === cur` idiom).
//   opts = { refs:{alias:id}, todayISO }
// → { state, results:[{i, op, ok, reason?, effect?, clamped}], applied, skipped }
const applyAiOps = (state, ops, opts) => {
  const o       = opts || {};
  const today   = o.todayISO || "";
  const refs    = { ...(o.refs || {}) };       // working map — `as` registers new items
  const results = [];
  if (!Array.isArray(ops)) return { state, results, applied:0, skipped:0 };
  let n = state;

  const ctxOf = raw => {
    const list = Array.isArray(state.contexts) && state.contexts.length ? state.contexts : CONTEXTS;
    const key  = String(raw||"").trim().toLowerCase();
    return list.find(c => String(c).toLowerCase() === key) || "";
  };
  // alias first, then a raw-id string match — the same string comparison the
  // Kotlin widget bridge uses, because ids cross both boundaries as strings.
  const find = ref => {
    const key = String(ref == null ? "" : ref);
    if (!key) return null;
    const id  = refs[key];
    for (const l of LISTS) {
      const arr = n[l] || [];
      const k = id !== undefined ? arr.findIndex(x => x.id === id)
                                 : arr.findIndex(x => String(x.id) === key);
      if (k >= 0) return { list:l, idx:k, item:arr[k] };
    }
    return null;
  };
  const projOf = (raw, clamped) => {
    if (raw === "" || raw == null) return "";                      // explicit unlink
    const hit = find(raw);
    if (hit && (hit.list === "projects" || hit.list === "someday")) return hit.item.id;
    const key = String(raw).trim().toLowerCase();
    const m   = ["projects","someday"].reduce((a,l) => a.concat(n[l]||[]), [])
                  .find(x => (x.title||"").trim().toLowerCase() === key);
    if (m) return m.id;
    clamped.push("project");
    return null;                                                   // unresolved is not the same as unlink
  };
  // Copy whitelisted fields across, dropping anything malformed instead of
  // rejecting the whole op — a bad date should not cost you a good action.
  const patch = (src, into, clamped) => {
    AI_PATCH.forEach(f => {
      if (!(f in src)) return;
      let v = src[f];
      if (f === "title")        { v = String(v||"").trim().slice(0,200); if (!v) return; }
      else if (f === "context") { const c = ctxOf(v); if (!c) { clamped.push("context"); return; } v = c; }
      else if (f === "dueDate" || f === "startDate") { v = String(v||""); if (v && !aiIsDate(v)) { clamped.push(f); return; } }
      else if (f === "dueTime") { v = String(v||""); if (v && !aiIsTime(v)) { clamped.push(f); return; } }
      else if (f === "energy")  { v = String(v||""); if (v && ENERGIES.indexOf(v) < 0) { clamped.push(f); return; } }
      else if (f === "time")    { v = String(v||""); if (v && TIMES.indexOf(v) < 0)    { clamped.push(f); return; } }
      else if (f === "recurrence") {
        v = String(v||"").trim().slice(0,100);
        if (v) { const pr = parseRecurrence(v); if (!pr) { clamped.push("recurrence"); return; } v = pr.rule; }
      }
      else v = String(v||"");
      into[f] = v;
    });
    if (!into.dueDate) into.dueTime = "";     // a bare time is meaningless (mirrors the add form)
    if (datesClash(into.startDate, into.dueDate)) { into.startDate = ""; clamped.push("startDate"); }   // the deadline is the real one
  };
  const put  = (list, idx, item) => { const a = [...(n[list]||[])]; a[idx] = item; n = { ...n, [list]: a }; };
  const pull = (list, idx)       => { n = { ...n, [list]: (n[list]||[]).filter((_,k) => k !== idx) }; };

  ops.forEach((op, i) => {
    const clamped = [];
    const skip = reason => { results.push({ i, op:(op && op.op) || "", ok:false, reason, clamped }); };
    const done = effect => { results.push({ i, op:op.op, ok:true, effect, clamped }); };
    if (i >= AI_OPS_MAX)                              return skip("too-many");
    if (!op || typeof op !== "object" || typeof op.op !== "string") return skip("bad-shape");
    if (AI_OPS.indexOf(op.op) < 0)                    return skip("unknown-op");

    if (op.op === "add") {
      const list = AI_ADD_LISTS.indexOf(String(op.list||"")) >= 0 ? String(op.list) : "";
      if (!list) return skip("no-such-list");
      const title = String(op.title||"").trim().slice(0,200);
      if (!title) return skip("empty-title");
      const it = mk(title);
      patch(op, it, clamped);
      it.title = title;
      if ("project" in op) { const p = projOf(op.project, clamped); it.projectId = p == null ? "" : p; }
      n = { ...n, [list]: [it, ...(n[list]||[])] };
      if (op.as) refs[String(op.as)] = it.id;          // later ops in this batch can reference it
      return done(`add → ${list}: ${title}`);
    }

    if (op.op === "remember") {
      const note = String(op.note||"").trim().slice(0,500);
      if (!note) return skip("empty-title");
      if ((n.agentContext||"").indexOf(note) >= 0) return skip("noop");
      n = { ...n, agentContext: [(n.agentContext||"").trim(), "- " + note].filter(Boolean).join("\n") };
      return done(`remember: ${note}`);
    }

    const hit = find(op.ref);
    if (!hit) return skip("no-such-item");
    const was = hit.item, name = (was.title||"").trim();

    if (op.op === "trash") {
      pull(hit.list, hit.idx);
      n = { ...n, tombstones: { ...n.tombstones, [was.id]: Date.now() } };   // or it resurrects from a peer
      return done(`trash: ${name}`);
    }
    if (op.op === "complete") {
      if (hit.list === "done") return skip("noop");
      n = completeItem(n, hit.list, was.id, today || isoDate(new Date()));
      return done(`complete: ${name}`);
    }
    if (op.op === "focus") {
      if (hit.list !== "next") return skip("wrong-list");
      const want = op.on === false ? "" : today;
      if ((was.focusDate||"") === want) return skip("noop");
      put(hit.list, hit.idx, { ...was, focusDate: want });
      return done(want ? `focus today: ${name}` : `unfocus: ${name}`);
    }
    if (op.op === "link") {
      const p = projOf(op.project, clamped);
      if (p == null) return skip("no-such-project");
      if ((was.projectId||"") === (p||"")) return skip("noop");
      put(hit.list, hit.idx, { ...was, projectId: p });
      return done(p ? `link: ${name} → ${projIndex(n).get(p) || "project"}` : `unlink: ${name}`);
    }

    let next = { ...was };
    patch(op, next, clamped);
    if ("project" in op) { const p = projOf(op.project, clamped); if (p != null) next.projectId = p; }
    if (op.op === "update") {
      if (sameState(next, was)) return skip("noop");
      put(hit.list, hit.idx, next);
      return done(`update: ${(next.title||"").trim()}`);
    }
    // move
    const to = LISTS.indexOf(String(op.to||"")) >= 0 ? String(op.to) : "";
    if (!to) return skip("no-such-list");
    if (to === hit.list) {
      if (sameState(next, was)) return skip("noop");
      put(hit.list, hit.idx, next);
      return done(`update: ${(next.title||"").trim()}`);
    }
    if (to === "done") {
      if (next.recurrence && parseRecurrence(next.recurrence)) {
        put(hit.list, hit.idx, next);
        n = completeItem(n, hit.list, was.id, today || isoDate(new Date()));
        return done(`complete: ${(next.title||"").trim()}`);
      }
      pull(hit.list, hit.idx);
      next = relist(next, hit.list, to, (opts && opts.todayISO) || isoDate(new Date()));
      next.doneAt = ts(); next.doneFrom = hit.list;
      n = { ...n, [to]: [next, ...(n[to]||[])] };
      return done(`${(next.title||"").trim()} → ${to}`);
    }
    pull(hit.list, hit.idx);
    next = relist(next, hit.list, to, (opts && opts.todayISO) || isoDate(new Date()));
    n = { ...n, [to]: [next, ...(n[to]||[])] };
    return done(`${(next.title||"").trim()} → ${to}`);
  });

  const applied = results.filter(r => r.ok).length;
  return { state: n, results, applied, skipped: results.length - applied };
};

// ── Pomodoro ──────────────────────────────────────────────────
// Phases: work → rest → break → idle. Only work and break run a clock, and each is started by
// hand; rest waits for that click, since the session often ends while the owner is mid-thought.
// `endsAt` is absolute, so a throttled or suspended page catches up correctly when it wakes.
// The timer is device-local; only finished sessions (item.pomos, {day: count}) go
// through sync. A session is indivisible: there is no pause or task switch, stopping
// voids it, and completing the action mid-session doesn't end it.
const POMO_DEFAULTS = { work:25, short:5, long:15, every:4, atWork:false };     // minutes, sessions per long break, and no long break in office hours
const POMO_LIMITS = { work:[1,180], short:[1,60], long:[1,120], every:[1,12] };
// Whatever came in (a typed value, an old state, another device): every field usable.
const pomoSettings = raw => Object.fromEntries(Object.keys(POMO_DEFAULTS).map(k => {
  if (k === "atWork") return [k, !!(raw && raw[k])];
  const v = raw && raw[k] != null ? Math.round(Number(raw[k])) : NaN;
  const [lo, hi] = POMO_LIMITS[k];
  return [k, Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : POMO_DEFAULTS[k]];
}));
const POMO_SPLIT = 5;     // this many sessions on one action: it's really a project
const POMO_MSG = { work:"Pomodoro done — take a break.", break:"Break over." };
// Mon-Fri 8:00-11:30 and 13:00-17:00 on this device's clock: a long break doesn't fit the office.
const pomoOfficeHours = now => {
  const d = new Date(now), m = d.getHours()*60 + d.getMinutes();
  return d.getDay() >= 1 && d.getDay() <= 5 && ((m >= 480 && m < 690) || (m >= 780 && m < 1020));
};
const pomoBreakMs = (done, cfg = POMO_DEFAULTS, now) =>
  (done % cfg.every === 0 && !(cfg.atWork && pomoOfficeHours(now)) ? cfg.long : cfg.short) * 60000;
const pomoStart = (cur, item, now, cfg = POMO_DEFAULTS) => ({
  phase:"work", itemId: item ? item.id : null, title: item ? (item.title||"") : "",
  // a run belongs to its day: this morning's first session doesn't continue last night's count
  done: cur && isoDate(cur.at != null ? cur.at : now) === isoDate(now) ? cur.done : 0, marks:0, endsAt: now + cfg.work*60000, span: cfg.work*60000, at: now,
});
// `ms` overrides the suggested length: the owner may take the other break (no long one at the office).
const pomoBreakStart = (cur, now, cfg = POMO_DEFAULTS, ms = pomoBreakMs(cur.done, cfg, now)) => ({ ...cur, phase:"break", endsAt: now + ms, span: ms });
// Same object back when nothing expired.
const pomoTick = (cur, now) => {
  if (cur && cur.phase === "work" && cur.endsAt <= now)
    return { timer:{ ...cur, phase:"rest", done: cur.done + 1, endsAt:0 }, credited:true, finished:"work" };
  if (cur && cur.phase === "break" && cur.endsAt <= now)
    return { timer:{ ...cur, phase:"idle", endsAt:0 }, credited:false, finished:"break" };
  return { timer:cur, credited:false, finished:null };
};
// Searches every list: the action may have been completed or moved mid-session.
const pomoCredit = (state, id, day) => {
  const l = id == null ? null : LISTS.find(k => (state[k]||[]).some(i => i.id === id));
  if (!l) return state;
  const bump = i => ({ ...i, pomos:{ ...i.pomos, [day]:((i.pomos||{})[day]||0)+1 } });
  return { ...state, [l]: state[l].map(i => i.id === id ? bump(i) : i) };
};
const pomoTotal = i => Object.values((i && i.pomos) || {}).reduce((n, c) => n + c, 0);
// Sessions credited to any action between two ISO days, inclusive.
const pomoTally = (state, from, to) => LISTS.flatMap(l => state[l]||[])
  .flatMap(i => Object.entries(i.pomos||{}))
  .reduce((n, [d, c]) => d >= from && d <= to ? n + c : n, 0);
// Item ids are floats, so they cross the bridge as strings and are compared as strings.
const applyWidgetOps = (state, ops, now, day) => {
  let n = state;
  ops.forEach(op => {
    const id = op && op.id != null ? String(op.id) : "";
    if (op.op === "capture" && (op.text||"").trim()) {
      n = { ...n, inbox:[mk(op.text), ...n.inbox] };
    } else if (op.op === "complete" && id) {
      TODAY_LISTS.forEach(l => {
        const it = (n[l]||[]).find(i => String(i.id) === id);
        if (!it) return;
        if (it.recurrence && parseRecurrence(it.recurrence)) { n = completeItem(n, l, it.id, day); return; }   // rolls on to its next date
        n = { ...n, [l]: n[l].filter(i => String(i.id) !== id), done:[{...it, doneAt:now, doneFrom:l}, ...n.done] };
      });
    } else if (op.op === "focus" && id && (n.next||[]).some(i => String(i.id) === id)) {
      n = { ...n, next: n.next.map(i => String(i.id) === id
        ? { ...i, focusDate: i.focusDate === day ? "" : day } : i) };
    }
  });
  return n;
};
// The ring ahead of this timer, for a native alarm that fires while the page can't run.
// The last day before `day` with finished sessions, within a week: after a weekend "yesterday" says nothing.
const pomoLastDay = (state, day) => {
  for (let k = 1; k <= 7; k++) {
    const d = isoDate(new Date(day+"T12:00").getTime() - k*86400000), n = pomoTally(state, d, d);
    if (n) return { day:d, count:n, ago:k };
  }
  return null;
};
// `title` names the live countdown that Android shows until then.
const pomoAlarms = t => (t && t.endsAt ? [{ at:t.endsAt, body:POMO_MSG[t.phase], title:t.phase === "break" ? "Break" : t.title || "Focus" }] : []);
const pomoClock = ms => {
  const s = Math.max(0, Math.ceil(ms/1000));
  return `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
};

// ── Agent read tools ──────────────────────────────────────────
// What doesn't fit the prompt: old finished work and pomodoro history. Item titles come
// back as plain data with no aliases, because these rows can't be acted on.
const AGENT_ROWS = 40;
const agentTool = (name, input, state, archive, todayISO) => {
  const inp = input || {};
  const live = LISTS.flatMap(l => (state[l]||[]).map(i => ({ ...i, _list:l })));
  const old  = (archive||[]).map(i => ({ ...i, _list:"archive" }));
  if (name === "search_history") {
    const q = String(inp.query||"").trim().toLowerCase();
    const hits = [...live.filter(i => i._list === "done"), ...old]
      .filter(i => !q || (i.title||"").toLowerCase().indexOf(q) >= 0)
      .sort((a, b) => String(b.doneAt||"").localeCompare(String(a.doneAt||"")));
    if (!hits.length) return "No finished items match.";
    const rows = hits.slice(0, AGENT_ROWS).map(i =>
      [String(i.doneAt||"").slice(0,10) || "undated", (i.title||"").trim(), i.pomos ? "pomodoros " + pomoTotal(i) : ""].filter(Boolean).join(" | "));
    return (hits.length > AGENT_ROWS ? `Showing the newest ${AGENT_ROWS} of ${hits.length}.\n` : "") + rows.join("\n");
  }
  if (name === "pomodoro_stats") {
    const to = aiIsDate(inp.to) ? inp.to : todayISO, from = aiIsDate(inp.from) ? inp.from : to;
    const days = {}, byItem = [];
    [...live, ...old].forEach(i => {
      let n = 0;
      Object.entries(i.pomos||{}).forEach(([d, c]) => { if (d >= from && d <= to) { days[d] = (days[d]||0) + c; n += c; } });
      if (n) byItem.push(`${n} | ${(i.title||"").trim()}`);
    });
    const total = Object.values(days).reduce((a, b) => a + b, 0);
    if (!total) return `No sessions on actions between ${from} and ${to}.`;
    byItem.sort((a, b) => parseInt(b) - parseInt(a));
    return [`${total} sessions, ${from} to ${to}. Sessions not started on an action aren't counted.`,
            "By day: " + Object.keys(days).sort().map(d => `${d}=${days[d]}`).join(", "),
            ...byItem.slice(0, AGENT_ROWS)].join("\n");
  }
  return null;
};

// ── Files the owner attaches to the agent ─────────────────────
// Hidden paths and key files are dropped at the door, since picking a folder sweeps up
// whatever sits in it (.env, .git) and the names alone go out with every request.
const ATTACH_SKIP = /(^|\/)(\.[^/]*|node_modules|__pycache__)(\/|$)|\.(pem|key|pfx|p12)$/i;
const ATTACH_LIST_MAX = 400;
const ATTACH_CHUNK = 30000;
const attachAdd = (prev, files) => {
  const byPath = new Map(prev.map(e => [e.path, e]));
  files.forEach(f => {
    const path = f.webkitRelativePath || f.name;
    if (!ATTACH_SKIP.test(path)) byPath.set(path, { path, size:f.size, file:f });
  });
  return [...byPath.values()].sort((a, b) => a.path.localeCompare(b.path));
};
const attachSize = n => n < 1024 ? n + " B" : n < 1048576 ? Math.round(n/1024) + " KB" : (n/1048576).toFixed(1) + " MB";
const attachListing = list => {
  const rows = list.slice(0, ATTACH_LIST_MAX).map(e => `${e.path} (${attachSize(e.size)})`);
  return (list.length > ATTACH_LIST_MAX ? `Showing the first ${ATTACH_LIST_MAX} of ${list.length} files.\n` : "") + rows.join("\n");
};
const attachChunk = (path, text, offset, max) => {
  const from = Math.min(Math.max(parseInt(offset, 10) || 0, 0), text.length);
  const body = text.slice(from, from + max), to = from + body.length;
  return `${path}: characters ${from}-${to} of ${text.length}.` + (to < text.length ? ` Continue with offset ${to}.` : "") + "\n\n" + body;
};
