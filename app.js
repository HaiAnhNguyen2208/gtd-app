const { useState, useEffect, useCallback } = React;
const APP_VERSION = "v70";
const LAUNCH = readLaunchIntent();
const GOOGLE_BACK = GAuth.takeReturn();
const GCAL_BACK = GOOGLE_BACK;
const EMPTY_FORM = { title: "", projectId: "", context: "@anywhere", dueDate: "", dueTime: "", startDate: "", waitingFor: "", energy: "", time: "", recurrence: "" };
const NAV_DAY = ["today", "calendar", "workout"];
const NAV_TASKS = ["inbox", "next", "waiting", "projects"];
const NAV_MORE = ["someday", "reference", "done", "review", "chat"];
if (!META.feed) META.feed = { icon: "👥", label: "Feed", hint: "Training newsfeed from athletes you follow" };
const isPhone = () => window.matchMedia("(max-width: 760px), (max-height: 460px) and (max-width: 960px)").matches;
const ICONS = {
  today: "M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  workout: "M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12",
  inbox: "M4 5h16v14H4zM4 13h4.5l1.5 2.5h4l1.5-2.5H20",
  next: "M9 6h11M9 12h11M9 18h11M4 6l1 1 1.6-2M4 12l1 1 1.6-2M4 18l1 1 1.6-2",
  waiting: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l3 2",
  projects: "M4 4h6v7H4zM14 4h6v4h-6zM4 15h6v5H4zM14 12h6v8h-6z",
  someday: "M6 4h12v17l-6-4-6 4z",
  reference: "M3 6h6l2 2h10v11H3z",
  done: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M8 12l3 3 5-6",
  review: "M20 12a8 8 0 1 1-2.4-5.7M20 4v4h-4",
  chat: "M4 5h16v11H9l-5 4z",
  settings: "M4 7h9M17 7h3M4 17h3M11 17h9M15 4.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4M9 14.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4",
  run: "M3 7.5v8A1.5 1.5 0 0 0 4.5 17H20a1 1 0 0 0 1-1c0-2-1.4-3.2-3.6-3.7L14 11.2 10.7 6.5 9 8.2C7.4 9.6 5.2 9.2 3 7.5M3 14h18M11.3 10.3l1.7-1.2M13.6 12.2l1.3-1.6",
  ball: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8l3.8 2.8-1.5 4.4H9.7l-1.5-4.4zM12 8V3.2M15.8 10.8l4.6-1.5M14.3 15.2l2.8 3.9M9.7 15.2l-2.8 3.9M8.2 10.8 3.6 9.3",
  cardio: "M6 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8M18 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8M6 16l4-7h5l3 7M10 9l3.5 7L15 9M9 7h3M15 9l-.7-3H17",
  plus: "M12 5v14M5 12h14",
  up: "M6 15l6-6 6 6",
  down: "M6 9l6 6 6-6",
  x: "M6 6l12 12M18 6 6 18",
  timer: "M12 6a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15M12 10v4M9.5 3h5",
  star: "M12 4l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  undo: "M9 7 5 11l4 4M5 11h9a5 5 0 0 1 0 10h-2",
  back: "M15 5l-7 7 7 7",
  chev: "M9 5l7 7-7 7",
  check: "M5 12.5l4.5 4.5L19 7.5",
  open: "M8 16l8.5-8.5M9.5 7.5h7v7",
  edit: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
  trash: "M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13M10.5 11v5M13.5 11v5",
  spark: "M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8zM18.5 15.5v5M16 18h5",
  bolt: "M13 3 5 13.5h5.5L10 21l8.5-11H13z",
  cloud: "M7 18.5h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.6 4.5 4.5 0 0 0 7 18.5z",
  flag: "M6 21V4M6 5h11.5l-2.5 4 2.5 4H6",
  clip: "M19 11l-7.5 7.5a4.5 4.5 0 0 1-6.4-6.4L13 4.3a3 3 0 0 1 4.2 4.2l-7.6 7.6a1.4 1.4 0 0 1-2-2L14.5 7.5",
  expand: "M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7",
  shrink: "M20 10h-6V4M14 10l6-6M4 14h6v6M10 14l-6 6",
  cup: "M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3v3M12.5 3v3",
  mute: "M6 17v-6a6 6 0 0 1 9-5.2M18 10v7M4 17h12M10 20h4M4 4l16 16",
  send: "M12 19V5M6 11l6-6 6 6",
  stop: "M7.5 7.5h9v9h-9z",
  person: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4.5 20a7.5 7.5 0 0 1 15 0",
  down2: "M12 4v11M7 10.5l5 5 5-5M5 20h14",
  repeat: "M17 2l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3",
  feed: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  heart: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z",
  comment: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z",
  trophy: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3",
  bookmark: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16M21 21l-4.35-4.35",
  globe: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
  lock: "M5 11h14v10H5zM7 11V7a5 5 0 0 1 10 0v4"
};
const Ico = ({ n, s = 20, fill }) => /* @__PURE__ */ React.createElement(
  "svg",
  {
    className: "ico",
    width: s,
    height: s,
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
    fill: fill ? "currentColor" : "none",
    stroke: "currentColor",
    strokeWidth: n === "more" ? 3 : 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  },
  /* @__PURE__ */ React.createElement("path", { d: ICONS[n] || "" })
);
const dayText = (d) => {
  const n = Math.round((/* @__PURE__ */ new Date(d + "T12:00") - /* @__PURE__ */ new Date(isoDate(/* @__PURE__ */ new Date()) + "T12:00")) / 864e5);
  return n === 0 ? "today" : n === 1 ? "tomorrow" : n === -1 ? "yesterday" : (/* @__PURE__ */ new Date(d + "T12:00")).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", ...Math.abs(n) > 300 ? { year: "numeric" } : {} }).replace(",", "");
};
function Sheet({ title, onClose, onBack, action, half, label, children }) {
  const box = React.useRef(null), from = React.useRef(0);
  const drag = {
    // the top edge can be pulled down to dismiss
    onTouchStart: (e) => {
      from.current = e.touches[0].clientY;
    },
    onTouchMove: (e) => {
      const s = box.current.style;
      s.transition = "none";
      s.transform = `translateY(${Math.max(0, e.touches[0].clientY - from.current)}px)`;
    },
    onTouchEnd: (e) => {
      const s = box.current.style;
      s.transition = s.transform = "";
      if (e.changedTouches[0].clientY - from.current > 90) onClose();
    }
  };
  return /* @__PURE__ */ React.createElement("div", { className: "ov", onMouseDown: (e) => e.target === e.currentTarget && onClose() }, /* @__PURE__ */ React.createElement("div", { ref: box, className: "sheet" + (half ? " glass" : ""), role: "dialog", "aria-modal": "true", "aria-label": label || title }, /* @__PURE__ */ React.createElement("div", { className: "sheet-h", ...drag }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "gbtn", onClick: onBack || onClose, "aria-label": onBack ? "Back" : "Close" }, /* @__PURE__ */ React.createElement(Ico, { n: onBack ? "back" : "x" })), /* @__PURE__ */ React.createElement("strong", null, title), action || /* @__PURE__ */ React.createElement("i", null)), /* @__PURE__ */ React.createElement("div", { className: "sheet-b" }, children)));
}
const Choice = ({ icon, tone, title, sub, ...rest }) => /* @__PURE__ */ React.createElement("button", { type: "button", className: "row choice", ...rest }, /* @__PURE__ */ React.createElement("span", { className: "ci" + (tone ? " " + tone : "") }, /* @__PURE__ */ React.createElement(Ico, { n: icon })), /* @__PURE__ */ React.createElement("span", { className: "row-main" }, /* @__PURE__ */ React.createElement("span", { className: "item-title" }, title), sub && /* @__PURE__ */ React.createElement("span", { className: "meta" }, sub)), /* @__PURE__ */ React.createElement(Ico, { n: "chev", s: 16 }));
const Field = ({ name, hint, children, ...rest }) => /* @__PURE__ */ React.createElement("label", { className: "frow", ...rest }, /* @__PURE__ */ React.createElement("span", null, name, hint && /* @__PURE__ */ React.createElement("small", null, hint)), children);
const Pick = ({ name, value, onChange, options, none, label }) => /* @__PURE__ */ React.createElement(Field, { name }, /* @__PURE__ */ React.createElement("select", { className: "in", value, "aria-label": label || name, onChange: (e) => onChange(e.target.value) }, none !== void 0 && /* @__PURE__ */ React.createElement("option", { value: "" }, none), options.map((o) => Array.isArray(o) ? /* @__PURE__ */ React.createElement("option", { key: o[0], value: o[0] }, o[1]) : /* @__PURE__ */ React.createElement("option", { key: o, value: o }, o))));
const DateFields = ({ start, setStart, due, setDue, time, setTime }) => /* @__PURE__ */ React.createElement(React.Fragment, null, setStart && /* @__PURE__ */ React.createElement(Field, { name: "Start", hint: "Hidden until then" }, /* @__PURE__ */ React.createElement("input", { className: "in", type: "date", "aria-label": "Start date (defer until)", value: start, onChange: (e) => setStart(e.target.value) })), /* @__PURE__ */ React.createElement(Field, { name: "Due", hint: datesClash(start, due) ? /* @__PURE__ */ React.createElement("span", { role: "alert", className: "late" }, "Before the start date") : null }, /* @__PURE__ */ React.createElement("input", { className: "in", type: "date", "aria-label": "Due date", value: due, onChange: (e) => {
  setDue(e.target.value);
  if (!e.target.value && setTime) setTime("");
} })), due && setTime && /* @__PURE__ */ React.createElement(Field, { name: "Time", hint: "Only for an appointment" }, /* @__PURE__ */ React.createElement("input", { className: "in", type: "time", "aria-label": "Due time", value: time, onChange: (e) => setTime(e.target.value) })));
const Tag = ({ tone, children }) => /* @__PURE__ */ React.createElement("span", { className: "tag" + (tone ? " " + tone : "") }, children);
const Seg = ({ options, value, onChange, label }) => /* @__PURE__ */ React.createElement("div", { className: "seg fit", role: "group", "aria-label": label }, options.map(([v, t]) => /* @__PURE__ */ React.createElement("button", { type: "button", key: v, className: value === v ? "on" : "", "aria-pressed": value === v, onClick: () => onChange(v) }, t)));
const resolveSmartTitle = (value, dismissed, nowDate) => {
  const src = String(value == null ? "" : value);
  const parsed = parseTaskInput(src, nowDate || /* @__PURE__ */ new Date());
  if (parsed.match && dismissed && dismissed.has(parsed.match.text.toLowerCase())) {
    return { cleanTitle: src.trim(), dueDate: "", dueTime: "", recurrence: "", match: null };
  }
  return parsed;
};
function SmartTitleInput({ value, onChange, dismissed, onDismiss, manual, onEnter, placeholder, ariaLabel, autoFocus, box, id }) {
  const inputRef = React.useRef(null);
  const mirrorRef = React.useRef(null);
  const parsed = resolveSmartTitle(value, dismissed);
  const m = parsed.match;
  const syncScroll = () => {
    if (inputRef.current && mirrorRef.current) mirrorRef.current.scrollLeft = inputRef.current.scrollLeft;
  };
  const dismiss = () => {
    if (m && onDismiss) onDismiss(m.text.toLowerCase());
  };
  const showDateChip = !!(m && (parsed.dueDate && !(manual && manual.dueDate) || parsed.dueTime && !(manual && manual.dueTime)));
  const showRecChip = !!(m && parsed.recurrence && !(manual && manual.recurrence));
  const dateText = [
    parsed.dueDate && !(manual && manual.dueDate) ? dayText(parsed.dueDate) : "",
    parsed.dueTime && !(manual && manual.dueTime) ? parsed.dueTime : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ React.createElement("div", { className: "smart-in" + (box ? " smart-in-box" : "") }, /* @__PURE__ */ React.createElement("div", { className: "smart-in-wrap" }, /* @__PURE__ */ React.createElement("div", { ref: mirrorRef, className: "smart-in-mirror", "aria-hidden": "true" }, m ? /* @__PURE__ */ React.createElement(React.Fragment, null, value.slice(0, m.start), /* @__PURE__ */ React.createElement("mark", { className: "date-hl", onClick: dismiss }, value.slice(m.start, m.end)), value.slice(m.end)) : value), /* @__PURE__ */ React.createElement(
    "input",
    {
      ref: inputRef,
      id,
      autoFocus,
      className: "smart-in-input",
      value,
      placeholder,
      "aria-label": ariaLabel,
      onChange: (e) => {
        onChange(e.target.value);
        syncScroll();
      },
      onScroll: syncScroll,
      onInput: syncScroll,
      onKeyUp: syncScroll,
      onClick: (e) => {
        if (m && e.target.selectionStart === e.target.selectionEnd && e.target.selectionStart > m.start && e.target.selectionStart < m.end) {
          dismiss();
        }
      },
      onKeyDown: (e) => {
        if (e.key === "Enter" && !e.nativeEvent.isComposing && onEnter) {
          e.preventDefault();
          onEnter();
        }
      }
    }
  )), (showDateChip || showRecChip) && /* @__PURE__ */ React.createElement("div", { className: "smart-chips" }, showDateChip && /* @__PURE__ */ React.createElement("span", { className: "smart-chip" }, /* @__PURE__ */ React.createElement(Ico, { n: "calendar", s: 13 }), /* @__PURE__ */ React.createElement("span", null, dateText), /* @__PURE__ */ React.createElement("button", { type: "button", className: "smart-chip-x", onClick: dismiss, title: "Keep as plain text", "aria-label": "Dismiss parsed date" }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 13 }))), showRecChip && /* @__PURE__ */ React.createElement("span", { className: "smart-chip rec" }, /* @__PURE__ */ React.createElement(Ico, { n: "repeat", s: 13 }), /* @__PURE__ */ React.createElement("span", null, parsed.recurrence), /* @__PURE__ */ React.createElement("button", { type: "button", className: "smart-chip-x", onClick: dismiss, title: "Keep as plain text", "aria-label": "Dismiss parsed recurrence" }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 13 })))));
}
function App() {
  const authAvailable = Auth.available();
  const [authSession, setAuthSession] = useState(() => authAvailable ? Auth.session() : null);
  const [legacyPrompt, setLegacyPrompt] = useState(false);
  const [cloudSyncFailed, setCloudSyncFailed] = useState(false);
  const [shareCand, setShareCand] = useState(null);
  const [items, setItems] = useState(null);
  const backView = GOOGLE_BACK.view && META[GOOGLE_BACK.view] ? GOOGLE_BACK.view : "";
  const [active, setActive] = useState(LAUNCH.view || (GOOGLE_BACK.err && GOOGLE_BACK.view !== "settings" ? "calendar" : backView) || "today");
  const [ctx, setCtx] = useState("all");
  const [capture, setCapture] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [added, setAdded] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);
  const [formManual, setFormManual] = useState({ dueDate: false, dueTime: false, recurrence: false });
  const [formDismissed, setFormDismissed] = useState(() => /* @__PURE__ */ new Set());
  const [capDismissed, setCapDismissed] = useState(() => /* @__PURE__ */ new Set());
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [enerF, setEnerF] = useState("all");
  const [timeF, setTimeF] = useState("all");
  const [procItem, setProcItem] = useState(null);
  const [complCand, setComplCand] = useState(null);
  const [promoteCand, setPromoteCand] = useState(null);
  const [editCand, setEditCand] = useState(null);
  const [history, setHistory] = useState([]);
  const [showData, setShowData] = useState(() => GOOGLE_BACK.view === "settings");
  const [navOpen, setNavOpen] = useState(false);
  const [moreNav, setMoreNav] = useState(false);
  const [capOpen, setCapOpen] = useState(LAUNCH.focusCapture && isPhone());
  const [q, setQ] = useState("");
  const [inboxSkip, setInboxSkip] = useState(0);
  const [odSyncFailed, setOdSyncFailed] = useState(false);
  const [gdSyncFailed, setGdSyncFailed] = useState(false);
  const [gdError, setGdError] = useState("");
  const [gAuthErr, setGAuthErr] = useState(GOOGLE_BACK.err);
  const [gAuthTick, setGAuthTick] = useState(0);
  const [day, setDay] = useState(() => isoDate(/* @__PURE__ */ new Date()));
  const [updateReady, setUpdateReady] = useState(false);
  const fileInputRef = React.useRef(null);
  const importMode = React.useRef("merge");
  const [odAccount, setOdAccount] = useState(() => Drive.account());
  const [syncing, setSyncing] = useState(false);
  const [aiKeyTick, setAiKeyTick] = useState(0);
  const [aiModel, setAiModel] = useState(() => Ai.model());
  const [aiTest, setAiTest] = useState(null);
  const [syncTick, setSyncTick] = useState(0);
  const [archive, setArchiveState] = useState([]);
  const itemsRef = React.useRef(null);
  const archiveRef = React.useRef([]);
  const lastSyncRef = React.useRef(0);
  const odLastSyncRef = React.useRef(0);
  const gdLastSyncRef = React.useRef(0);
  const cloudLastSyncRef = React.useRef(0);
  const refreshedUidRef = React.useRef("");
  const driveTimer = React.useRef(null);
  const setArchive = (a) => {
    archiveRef.current = a;
    setArchiveState(a);
    Store.saveArchive(a);
  };
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);
  useEffect(() => {
    const onAuth = () => {
      const sess = Auth.available() ? Auth.session() : null;
      setAuthSession(sess);
      if (!sess) {
        Store.setUser(null);
        CloudStore.reset();
        refreshedUidRef.current = "";
        itemsRef.current = null;
        archiveRef.current = [];
        setItems(null);
        setArchiveState([]);
        setHistory([]);
        setLegacyPrompt(false);
        setShareCand(null);
        setCloudSyncFailed(false);
        cloudLastSyncRef.current = 0;
        setShowData(false);
        window.dispatchEvent(new Event("gtd:workout"));
      }
    };
    window.addEventListener("gtd:auth", onAuth);
    return () => window.removeEventListener("gtd:auth", onAuth);
  }, []);
  useEffect(() => {
    if (!items || !WidgetBridge.available()) return;
    const pm = projIndex(items);
    WidgetBridge.publish(
      items,
      isoDate(/* @__PURE__ */ new Date()),
      (i) => i && i.projectId && pm.get(i.projectId) || null
    );
  }, [items]);
  useEffect(() => {
    if (!items || LAUNCH.headless || !Feed.available()) return;
    const send = () => Feed.push(itemsRef.current).catch(() => {
    });
    const id = setTimeout(send, 2e3);
    window.addEventListener("online", send);
    window.addEventListener("gtd:feed", send);
    return () => {
      clearTimeout(id);
      window.removeEventListener("online", send);
      window.removeEventListener("gtd:feed", send);
    };
  }, [items && items.done]);
  const onGoogleAuthChange = useCallback(() => {
    setGAuthTick((t) => t + 1);
    if (GAuth.live() && GAuth.hasScope(GAUTH_EMAIL) && !GAuth.email()) {
      GAuth.fetchEmail().then(() => setGAuthTick((t) => t + 1)).catch(() => {
      });
    }
    if (GDrive.available() && GDrive.enabled() && GAuth.live() && GDrive.hasScope()) {
      fullSyncRef.current();
    }
  }, []);
  const odSynced = !!odAccount && Drive.enabled() && !!odLastSyncRef.current && !odSyncFailed;
  const gdSynced = GDrive.available() && GDrive.enabled() && GAuth.live() && GDrive.hasScope() && !!gdLastSyncRef.current && !gdSyncFailed;
  const cloudSynced = CloudStore.enabled() && !!cloudLastSyncRef.current && !cloudSyncFailed;
  const google = useGoogle(items, odSynced || gdSynced || cloudSynced, gAuthTick, onGoogleAuthChange);
  useEffect(() => {
    if (!GAuth.live()) return;
    if (GAuth.hasScope(GAUTH_EMAIL)) {
      GAuth.fetchEmail().then(() => setGAuthTick((t) => t + 1)).catch(() => {
      });
    }
  }, []);
  useEffect(() => {
    const h = () => setUpdateReady(true);
    window.addEventListener("gtd:update-ready", h);
    return () => window.removeEventListener("gtd:update-ready", h);
  }, []);
  useEffect(() => {
    const m = Drive.init();
    if (!m) return;
    m.handleRedirectPromise().then((res) => {
      if (res && res.account) {
        m.setActiveAccount(res.account);
        try {
          localStorage.setItem(OD_FLAG, "1");
        } catch {
        }
        setOdAccount(Drive.account());
        syncNow();
      }
    }).catch(() => {
    });
  }, []);
  const adopt = useCallback((merged) => {
    const cur = itemsRef.current || fresh();
    const final = mergeStates(cur, merged);
    if (!sameState(final, cur)) {
      setItems(final);
      setHistory([]);
    }
    Store.saveLocal(final);
    return final;
  }, []);
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== Store.key(LS_KEY) || !e.newValue) return;
      let theirs = null;
      try {
        theirs = migrate(JSON.parse(e.newValue));
      } catch {
      }
      if (!theirs) return;
      const cur = itemsRef.current || fresh(), final = mergeStates(cur, theirs);
      if (sameState(final, cur)) return;
      itemsRef.current = final;
      setItems(final);
      setHistory([]);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  const fullSync = useCallback(async () => {
    const cur = itemsRef.current || fresh();
    const useOd = Drive.available() && Drive.enabled() && !!Drive.account();
    const useGd = GDrive.available() && GDrive.enabled() && GAuth.live() && GDrive.hasScope();
    const useCloud = CloudStore.enabled();
    const [drive, dArch, gdrive, gdArch, cloudState, cloudArch] = await Promise.all([
      useOd ? Drive.pull() : null,
      useOd ? Drive.pullArchive() : null,
      useGd ? GDrive.pull() : null,
      useGd ? GDrive.pullArchive() : null,
      useCloud ? CloudStore.pull() : null,
      useCloud ? CloudStore.pullArchive() : null
    ]);
    let merged = cur;
    if (drive && drive.data) merged = mergeStates(merged, drive.data);
    if (gdrive && gdrive.data) merged = mergeStates(merged, gdrive.data);
    if (cloudState) merged = mergeStates(merged, cloudState);
    let arch = archiveRef.current;
    if (dArch && dArch.data) arch = mergeArchive(arch, dArch.data);
    if (gdArch && gdArch.data) arch = mergeArchive(arch, gdArch.data);
    if (cloudArch) arch = mergeArchive(arch, cloudArch);
    const rot = splitArchive(merged, arch);
    if (rot) {
      merged = rot.state;
      arch = rot.archive;
    }
    let final = adopt(merged);
    if (!sameState(arch, archiveRef.current) || rot) setArchive(arch);
    const archOutdated = (rem) => !Array.isArray(rem) || rem.length !== arch.length;
    let odFailed = false;
    if (useOd) {
      odFailed = !drive;
      if (!drive || !sameState(drive.data, final)) {
        const res = await Drive.push(final);
        if (res.merged) final = adopt(res.merged);
        if (!res.ok) odFailed = true;
      }
      if (arch.length && archOutdated(dArch && dArch.data)) Drive.pushArchive(arch);
      if (!odFailed) odLastSyncRef.current = Date.now();
    }
    let gdFailed = false;
    if (useGd) {
      gdFailed = !gdrive;
      if (gdrive && !sameState(gdrive.data, final)) {
        const res = await GDrive.push(final);
        if (res.merged) final = adopt(res.merged);
        if (!res.ok) gdFailed = true;
      }
      if (!gdFailed && arch.length && archOutdated(gdArch && gdArch.data)) GDrive.pushArchive(arch);
      if (!gdFailed) gdLastSyncRef.current = Date.now();
      setGdError(gdFailed ? GDrive.lastError || "Google Drive sync failed." : "");
    } else if (GDrive.available() && GDrive.enabled()) {
      setGdError(GAuth.live() && !GDrive.hasScope() ? "Google Drive permission was not granted. Reconnect Google and allow app data access." : "");
    }
    let cloudFailed = false;
    if (useCloud) {
      cloudFailed = !cloudState;
      if (cloudState && !sameState(cloudState, final)) {
        const res = await CloudStore.push(final);
        if (res.merged) final = adopt(res.merged);
        if (!res.ok) cloudFailed = true;
      }
      if (!cloudFailed && arch.length && archOutdated(cloudArch)) CloudStore.pushArchive(arch);
      if (!cloudFailed) cloudLastSyncRef.current = Date.now();
    }
    if (useOd && !odFailed || useGd && !gdFailed || useCloud && !cloudFailed) lastSyncRef.current = Date.now();
    setOdSyncFailed(odFailed);
    setGdSyncFailed(gdFailed);
    setCloudSyncFailed(cloudFailed);
    setGAuthTick((t) => t + 1);
    setSyncTick((t) => t + 1);
  }, [adopt]);
  const fullSyncRef = React.useRef(fullSync);
  useEffect(() => {
    fullSyncRef.current = fullSync;
  }, [fullSync]);
  const authUid = authAvailable ? authSession && authSession.user ? authSession.user.id : null : "__local__";
  useEffect(() => {
    if (authAvailable && !authUid) return;
    if (authAvailable) {
      Store.setUser(authUid);
      setLegacyPrompt(Store.hasUnclaimedLegacy());
      if (refreshedUidRef.current !== authUid) {
        refreshedUidRef.current = authUid;
        Auth.refreshMe().catch(() => {
        });
      }
    } else {
      Store.setUser(null);
      setLegacyPrompt(false);
    }
    window.dispatchEvent(new Event("gtd:workout"));
    const local = Store.loadLocal() || fresh();
    const shared = LAUNCH.capture;
    const seeded = shared ? stampChanges(local, { ...local, inbox: [mk(shared), ...local.inbox] }) : local;
    itemsRef.current = seeded;
    setItems(seeded);
    Store.saveLocal(seeded);
    archiveRef.current = Store.loadArchive();
    setArchiveState(archiveRef.current);
    setHistory([]);
    fullSyncRef.current();
  }, [authAvailable, authUid]);
  useEffect(() => {
    const id = setInterval(async () => {
      const useOd = Drive.available() && Drive.enabled() && !!Drive.account();
      const useGd = GDrive.available() && GDrive.enabled() && GAuth.live() && GDrive.hasScope();
      const useCloud = CloudStore.enabled();
      if (!useOd && !useGd && !useCloud) return;
      const [drive, gdrive, cloudState] = await Promise.all([
        useOd ? Drive.pull() : null,
        useGd ? GDrive.pull() : null,
        useCloud ? CloudStore.pull() : null
      ]);
      if (useOd) setOdSyncFailed(!drive);
      if (useGd) {
        setGdSyncFailed(!gdrive);
        setGdError(!gdrive ? GDrive.lastError || "Google Drive sync failed." : "");
        if (!gdrive) setGAuthTick((t) => t + 1);
      }
      if (useCloud) setCloudSyncFailed(!cloudState);
      if (!(drive && drive.data) && !(gdrive && gdrive.data) && !cloudState) return;
      const cur = itemsRef.current || fresh();
      let merged = cur;
      if (drive && drive.data) merged = mergeStates(merged, drive.data);
      if (gdrive && gdrive.data) merged = mergeStates(merged, gdrive.data);
      if (cloudState) merged = mergeStates(merged, cloudState);
      let final = adopt(merged);
      if (useOd && drive && !sameState(drive.data, final)) {
        const res = await Drive.push(final);
        if (res.merged) final = adopt(res.merged);
        if (!res.ok) setOdSyncFailed(true);
      }
      if (useGd && gdrive && !sameState(gdrive.data, final)) {
        const res = await GDrive.push(final);
        if (res.merged) final = adopt(res.merged);
        if (!res.ok) {
          setGdSyncFailed(true);
          setGdError(GDrive.lastError || "Google Drive sync failed.");
          setGAuthTick((t) => t + 1);
        }
      }
      if (useCloud && cloudState && !sameState(cloudState, final)) {
        const res = await CloudStore.push(final);
        if (res.merged) final = adopt(res.merged);
        if (!res.ok) setCloudSyncFailed(true);
      }
      if (useOd && drive) odLastSyncRef.current = Date.now();
      if (useGd && gdrive) gdLastSyncRef.current = Date.now();
      if (useCloud && cloudState) cloudLastSyncRef.current = Date.now();
      if (!sameState(final, cur)) {
        lastSyncRef.current = Date.now();
        setSyncTick((t) => t + 1);
      }
    }, 45e3);
    return () => clearInterval(id);
  }, [adopt]);
  const cloudPush = useCallback((d) => {
    const useOd = Drive.available() && Drive.enabled() && !!Drive.account();
    const useGd = GDrive.available() && GDrive.enabled() && GAuth.live() && GDrive.hasScope();
    const useCloud = CloudStore.enabled();
    if (!useOd && !useGd && !useCloud) return;
    if (driveTimer.current) clearTimeout(driveTimer.current);
    driveTimer.current = setTimeout(async () => {
      let latest = d;
      let anyOk = false;
      if (useOd) {
        const res = await Drive.push(latest);
        setOdSyncFailed(!res.ok);
        if (res.ok) {
          anyOk = true;
          odLastSyncRef.current = Date.now();
          if (res.merged) latest = adopt(res.merged);
        }
      }
      if (useGd) {
        const res = await GDrive.push(latest);
        setGdSyncFailed(!res.ok);
        if (res.ok) {
          anyOk = true;
          gdLastSyncRef.current = Date.now();
          setGdError("");
          if (res.merged) latest = adopt(res.merged);
        } else {
          setGdError(GDrive.lastError || "Google Drive sync failed.");
          setGAuthTick((t) => t + 1);
        }
      }
      if (useCloud) {
        const res = await CloudStore.push(latest);
        setCloudSyncFailed(!res.ok);
        if (res.ok) {
          anyOk = true;
          cloudLastSyncRef.current = Date.now();
          if (res.merged) latest = adopt(res.merged);
        }
      }
      if (anyOk) {
        lastSyncRef.current = Date.now();
        setSyncTick((t) => t + 1);
      }
    }, 2e3);
  }, [adopt]);
  const persist = useCallback((d) => {
    Store.saveLocal(d);
    cloudPush(d);
  }, [cloudPush]);
  const syncNow = useCallback(async () => {
    setSyncing(true);
    try {
      await fullSync();
    } finally {
      setSyncing(false);
    }
  }, [fullSync]);
  const connectDrive = useCallback(async () => {
    if (typeof msal === "undefined") {
      alert("The Microsoft sign-in library couldn't load (network or content blocker). Check your connection and reload, then try again.");
      return;
    }
    if (WidgetBridge.available()) {
      try {
        Drive.init();
        Drive._msal.loginRedirect({ scopes: MS_SCOPES });
        return;
      } catch {
      }
    }
    try {
      const a = await Drive.connect();
      setOdAccount(a);
      if (a) await syncNow();
      else alert("Sign-in didn't complete — the popup may have been blocked. Allow popups for this site and try again.");
    } catch (err) {
      const code = err && (err.errorCode || err.name) || "";
      if (/popup/i.test(code) || /popup/i.test(err && err.message || "")) {
        try {
          Drive.init();
          Drive._msal.loginRedirect({ scopes: MS_SCOPES });
          return;
        } catch {
        }
      }
      alert("Could not connect to OneDrive: " + (err && err.message ? err.message : "check your client ID / app registration / redirect URI."));
    }
  }, [syncNow]);
  const disconnectDrive = useCallback(async () => {
    await Drive.disconnect();
    setOdAccount(null);
    setOdSyncFailed(false);
    setSyncTick((t) => t + 1);
  }, []);
  const connectGoogle = useCallback(async (fromView) => {
    setGAuthErr("");
    try {
      await GAuth.signIn(fromView || "settings");
      setGAuthTick((t) => t + 1);
      if (GDrive.enabled() && GDrive.hasScope()) await syncNow();
    } catch (e) {
      setGAuthErr(e && e.message || "Google sign-in failed.");
    }
  }, [syncNow]);
  const signOutGoogle = useCallback(() => {
    GAuth.signOut();
    setGAuthErr("");
    setGdSyncFailed(false);
    setGdError("");
    setGAuthTick((t) => t + 1);
    setSyncTick((t) => t + 1);
  }, []);
  const connectGDrive = useCallback(async (fromView) => {
    setGAuthErr("");
    setGdError("");
    try {
      const a = await GDrive.connect(fromView || "settings");
      setGAuthTick((t) => t + 1);
      if (a) await syncNow();
      else if (GAuth.live() && !GDrive.hasScope()) {
        setGdError("Google Drive permission was not granted. Reconnect Google and allow app data access.");
      }
    } catch (e) {
      setGdError(e && e.message || "Could not connect Google Drive.");
    }
  }, [syncNow]);
  const disconnectGDrive = useCallback(() => {
    GDrive.disconnect(false);
    setGdSyncFailed(false);
    setGdError("");
    setSyncTick((t) => t + 1);
  }, []);
  const aiOn = React.useMemo(() => Ai.enabled(), [aiKeyTick]);
  const aiOnline = Ai.online();
  const saveAiKey = useCallback((k) => {
    Ai.setKey(k);
    setAiTest(null);
    setAiKeyTick((t) => t + 1);
  }, []);
  const pickModel = useCallback((id) => {
    Ai.setModel(id);
    setAiModel(id);
  }, []);
  const testAiKey = useCallback(async () => {
    setAiTest("…");
    const r = await Ai.ping();
    setAiTest(r.ok ? { ok: true } : { ok: false, msg: r.msg });
  }, []);
  const upd = useCallback((d) => {
    const stamped = stampChanges(items, d);
    setHistory((h) => [...h.slice(-19), items]);
    setItems(stamped);
    persist(stamped);
  }, [items, persist]);
  const [pomo, setPomo] = useState(() => Pomo.load());
  const loaded = !!items;
  useEffect(() => {
    if (!loaded || LAUNCH.headless) return;
    const baseTitle = document.title;
    let badge = null;
    const tick = () => {
      const cur = Pomo.load(), now = Date.now();
      const { timer, credited, finished } = pomoTick(cur, now);
      if (timer !== cur) Pomo.save(timer);
      if (credited) {
        const live = itemsRef.current, next = pomoCredit(live, timer.itemId, isoDate(cur.endsAt));
        if (next !== live) {
          itemsRef.current = next;
          setItems(next);
          setHistory([]);
          persist(next);
        }
      }
      if (finished && now - cur.endsAt < 12e4) {
        Pomo.alert(POMO_MSG[finished], finished === "work");
        if (window.GTDDesktop && window.GTDDesktop.flash) window.GTDDesktop.flash();
      }
      setPomo((p) => sameState(p, timer) ? p : timer);
      setDay((d) => {
        const t = isoDate(now);
        return d === t ? d : t;
      });
      document.title = timer && timer.endsAt ? `${pomoClock(timer.endsAt - now)} ${timer.phase === "work" ? "🍅" : "☕"} ${baseTitle}` : timer && timer.phase === "rest" ? `☕ Session done · ${baseTitle}` : timer && timer.phase === "idle" ? `🍅 Break over · ${baseTitle}` : baseTitle;
      const ms = timer && timer.endsAt ? timer.endsAt - now : 0, last = ms <= 6e4;
      const left = ms && timer.span ? Math.ceil(100 * ms / timer.span) / 100 : 0;
      const b = [ms ? String(Math.ceil(ms / (last ? 1e3 : 6e4))) : "", timer && timer.phase === "work" ? POMO_RED : POMO_GREEN, last, left];
      if (b.join() !== badge) {
        badge = b.join();
        Pomo.badge(...b);
      }
    };
    tick();
    const id = setInterval(tick, 1e3);
    return () => {
      clearInterval(id);
      document.title = baseTitle;
      Pomo.badge("");
    };
  }, [loaded, persist]);
  const savePomo = (t) => {
    Pomo.save(t);
    setPomo(t);
  };
  const startPomo = (item) => {
    Pomo.arm();
    savePomo(pomoStart(Pomo.load(), item, Date.now(), itemsRef.current.pomoConfig));
  };
  const canStartPomo = !pomo || pomo.phase !== "work";
  const captureThought = (t) => {
    upd({ ...items, inbox: [mk(t), ...items.inbox] });
    const cur = Pomo.load();
    if (cur && cur.phase === "work") savePomo({ ...cur, marks: (cur.marks || 0) + 1 });
  };
  const agent = useAgentSession(items, archive, pomo, authUid);
  const renderPomoBar = (compact) => /* @__PURE__ */ React.createElement(
    PomoBar,
    {
      pomo,
      compact,
      onStop: () => savePomo(null),
      onCapture: captureThought,
      onBreak: (ms) => savePomo(pomoBreakStart(pomo, Date.now(), itemsRef.current.pomoConfig, ms)),
      config: items && items.pomoConfig,
      onSkip: () => savePomo({ ...pomo, phase: "idle", endsAt: 0 }),
      onNext: () => startPomo({ id: pomo.itemId, title: pomo.title })
    }
  );
  const [aiJob, setAiJob] = useState(null);
  const [reviewJob, setReviewJob] = useState(null);
  useEffect(() => {
    if (active === "chat" && !Ai.enabled()) setActive("today");
  }, [active, aiKeyTick]);
  const aiAbort = React.useRef({});
  const runAi = useCallback(async (kind, target) => {
    const slot = kind === "review" ? "review" : "job", setJob = kind === "review" ? setReviewJob : setAiJob;
    if (aiAbort.current[slot]) aiAbort.current[slot].abort();
    const ctrl = new AbortController();
    aiAbort.current[slot] = ctrl;
    setJob({ kind, target, busy: true, error: "", data: null, refs: {} });
    const cur = itemsRef.current || fresh(), day2 = isoDate(/* @__PURE__ */ new Date());
    const r = kind === "clarify" ? await AiTasks.clarify(cur, target, day2, { ref: "c1", signal: ctrl.signal }) : kind === "breakdown" ? await AiTasks.breakdown(cur, target, day2, { signal: ctrl.signal }) : await AiTasks.review(cur, target, day2, { signal: ctrl.signal });
    if (ctrl.signal.aborted) return;
    setJob((j) => j && j.kind === kind ? { ...j, busy: false, error: r.ok ? "" : r.msg, data: r.ok ? r.data : null, refs: r.refs || {} } : j);
  }, []);
  const closeAi = useCallback((kind) => {
    const slot = kind === "review" ? "review" : "job";
    if (aiAbort.current[slot]) {
      aiAbort.current[slot].abort();
      aiAbort.current[slot] = null;
    }
    (kind === "review" ? setReviewJob : setAiJob)(null);
  }, []);
  const closeProc = () => {
    setProcItem(null);
    closeAi();
  };
  const applyAi = useCallback((ops, refs) => {
    const cur = itemsRef.current || fresh();
    const res = applyAiOps(cur, ops, { refs: refs || {}, todayISO: isoDate(/* @__PURE__ */ new Date()) });
    if (res.state !== cur) upd(res.state);
    return res;
  }, [upd]);
  const previewOf = (job) => {
    if (!job || !job.data) return null;
    const ops = job.data.ops || [];
    return { ops, results: applyAiOps(items, ops, { refs: job.refs, todayISO: isoDate(/* @__PURE__ */ new Date()) }).results };
  };
  const aiPreview = React.useMemo(() => previewOf(aiJob), [aiJob, items]);
  const reviewPreview = React.useMemo(() => previewOf(reviewJob), [reviewJob, items]);
  const aiPanel = (kind) => {
    if (!aiOn) return null;
    const job = kind === "review" ? reviewJob : aiJob && aiJob.kind === kind ? aiJob : null;
    const pv = kind === "review" ? reviewPreview : aiPreview;
    const d = job && job.data;
    const settle = () => kind === "review" && d && (d.ops || []).length ? setReviewJob((j) => j && j.data ? { ...j, data: { ...j.data, ops: [] } } : j) : closeAi(kind);
    const notes = !d ? [] : kind === "clarify" ? [d.reasoning].filter(Boolean) : kind === "breakdown" ? [d.outcome && "Outcome: " + d.outcome, d.nextAction && "Next action: " + d.nextAction].filter(Boolean) : [d.headline].filter(Boolean);
    return {
      online: aiOnline,
      active: !!job,
      busy: !!(job && job.busy),
      error: job ? job.error : "",
      data: d || null,
      notes,
      ops: pv ? pv.ops : [],
      results: pv ? pv.results : [],
      onApply: (chosen) => {
        const ops = (pv ? pv.ops : []).filter((_, i) => chosen.indexOf(i) >= 0);
        applyAi(ops, job ? job.refs : {});
        settle();
      },
      onClose: settle
    };
  };
  const drainWidgetOps = useCallback(() => {
    const ops = WidgetBridge.drain();
    if (!ops.length) return null;
    const cur = itemsRef.current || fresh();
    const n = applyWidgetOps(cur, ops, ts(), isoDate(/* @__PURE__ */ new Date()));
    if (n === cur) return null;
    const stamped = stampChanges(cur, n);
    itemsRef.current = stamped;
    setHistory((h) => [...h.slice(-19), cur]);
    setItems(stamped);
    persist(stamped);
    return stamped;
  }, [persist]);
  useEffect(() => {
    if (!WidgetBridge.available()) return;
    drainWidgetOps();
    const onVis = () => {
      if (document.visibilityState === "visible") drainWidgetOps();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [drainWidgetOps]);
  const headlessRef = React.useRef(false);
  useEffect(() => {
    if (!LAUNCH.headless || !items || headlessRef.current || !WidgetBridge.available()) return;
    headlessRef.current = true;
    (async () => {
      try {
        drainWidgetOps();
        await fullSyncRef.current();
        if (Drive.enabled() && Drive.account()) await Drive.push(itemsRef.current);
        if (GDrive.enabled() && GAuth.live() && GDrive.hasScope()) await GDrive.push(itemsRef.current);
        if (CloudStore.enabled()) await CloudStore.push(itemsRef.current);
      } catch {
      }
      WidgetBridge.ready();
    })();
  }, [items, drainWidgetOps]);
  const undo = useCallback(() => {
    if (history.length === 0) return;
    const prev = stampChanges(items, history[history.length - 1]);
    setHistory((h) => h.slice(0, -1));
    setItems(prev);
    persist(prev);
  }, [history, items, persist]);
  const dismissShare = () => {
    if (!shareCand) return;
    const cur = itemsRef.current || fresh();
    upd({ ...cur, done: [shareCand.item, ...cur.done || []] });
    setShareCand(null);
  };
  const closeTop = () => {
    if (shortcutsOpen) setShortcutsOpen(false);
    else if (quickAddOpen) setQuickAddOpen(false);
    else if (shareCand) dismissShare();
    else if (complCand) setComplCand(null);
    else if (promoteCand) setPromoteCand(null);
    else if (editCand) setEditCand(null);
    else if (procItem) closeProc();
    else if (aiJob) closeAi();
    else if (showData) setShowData(false);
    else if (capOpen) setCapOpen(false);
    else if (navOpen) setNavOpen(false);
    else if (showForm) setShowForm(false);
    else return false;
    return true;
  };
  const closeTopRef = React.useRef(closeTop);
  closeTopRef.current = closeTop;
  const gChordRef = React.useRef({ pending: false, timer: null });
  const keyCtxRef = React.useRef({});
  keyCtxRef.current = {
    undo,
    go: (l) => {
      setActive(l);
      setCtx("all");
      setShowForm(false);
      setNavOpen(false);
    },
    hasBlockingModal: !!(complCand || promoteCand || editCand || procItem || aiJob || showData || capOpen || navOpen || showForm || quickAddOpen || shortcutsOpen || shareCand || legacyPrompt)
  };
  useEffect(() => {
    const G_CHORDS = { t: "today", i: "inbox", n: "next", c: "calendar", p: "projects", w: "waiting", s: "someday", d: "done" };
    const clearChord = () => {
      if (gChordRef.current.timer) {
        clearTimeout(gChordRef.current.timer);
        gChordRef.current.timer = null;
      }
      gChordRef.current.pending = false;
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        clearChord();
        closeTopRef.current();
        return;
      }
      const t = e.target;
      const inField = !!(t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable || t.closest && t.closest("[contenteditable]")));
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !e.shiftKey && !e.altKey) {
        if (inField) return;
        e.preventDefault();
        keyCtxRef.current.undo();
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || inField) return;
      if (e.key === "?") {
        clearChord();
        e.preventDefault();
        setShortcutsOpen((o) => !o);
        return;
      }
      if (keyCtxRef.current.hasBlockingModal) {
        clearChord();
        return;
      }
      if (gChordRef.current.pending) {
        clearChord();
        const dest = G_CHORDS[e.key.toLowerCase()];
        if (dest) {
          e.preventDefault();
          keyCtxRef.current.go(dest);
        }
        return;
      }
      if (e.key === "g" && !e.repeat) {
        e.preventDefault();
        clearChord();
        gChordRef.current.pending = true;
        gChordRef.current.timer = setTimeout(clearChord, 1e3);
        return;
      }
      if (e.key === "q" && !e.repeat) {
        e.preventDefault();
        setQuickAddOpen(true);
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        const el = document.querySelector("[data-search]");
        if (el) {
          el.focus();
          if (el.select) el.select();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearChord();
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  useEffect(() => {
    window.gtdBack = () => closeTopRef.current();
    if (window.GTDDesktop && window.GTDDesktop.onCapture)
      window.GTDDesktop.onCapture(() => {
        const el = document.querySelector("[data-capture]");
        if (el) el.focus();
      });
    const onView = (e) => {
      if (NAV.includes(e.detail) || e.detail === "feed" && Auth.available()) {
        setActive(e.detail);
        setCtx("all");
        setNavOpen(false);
      }
    };
    window.addEventListener("gtd:view", onView);
    return () => window.removeEventListener("gtd:view", onView);
  }, []);
  const triggerImport = (mode) => {
    importMode.current = mode;
    if (fileInputRef.current) fileInputRef.current.click();
  };
  const onImportFile = (e) => {
    const f = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      let parsed;
      try {
        parsed = JSON.parse(reader.result);
      } catch {
        alert("Could not read that file — is it a valid GTD backup (.json)?");
        return;
      }
      if (!looksLikeState(parsed)) {
        alert("That doesn't look like a GTD backup file.");
        return;
      }
      const mig = migrate(parsed);
      const next = importMode.current === "replace" ? (() => {
        const keep = /* @__PURE__ */ new Set();
        LISTS.forEach((l) => (mig[l] || []).forEach((i) => keep.add(i.id)));
        const tombs = { ...mig.tombstones };
        LISTS.forEach((l) => (items[l] || []).forEach((i) => {
          if (!keep.has(i.id)) tombs[i.id] = Date.now();
        }));
        return { ...mig, tombstones: tombs };
      })() : mergeStates(items, mig);
      if (Array.isArray(parsed.archive) && parsed.archive.length) {
        setArchive(importMode.current === "replace" ? parsed.archive : mergeArchive(archiveRef.current, parsed.archive));
      } else if (importMode.current === "replace") {
        setArchive([]);
      }
      upd(next);
      setShowData(false);
      alert(importMode.current === "replace" ? "Data replaced from backup." : "Backup merged in.");
    };
    reader.readAsText(f);
  };
  const quickCapture = () => {
    if (!capture.trim()) return;
    captureThought(capture);
    setCapture("");
  };
  const quickCaptureSmart = () => {
    if (!capture.trim()) return;
    const parsed = resolveSmartTitle(capture, capDismissed);
    const title = parsed.match ? parsed.cleanTitle : capture.trim();
    const item = { ...mk(title), dueDate: parsed.dueDate || "", dueTime: parsed.dueDate ? parsed.dueTime || "" : "", recurrence: parsed.recurrence || "" };
    upd({ ...items, inbox: [item, ...items.inbox] });
    const cur = Pomo.load();
    if (cur && cur.phase === "work") savePomo({ ...cur, marks: (cur.marks || 0) + 1 });
    setCapture("");
    setCapDismissed(/* @__PURE__ */ new Set());
  };
  const formList = LISTS.includes(active) && active !== "done" ? active : "inbox";
  const addItem = () => {
    const parsed = resolveSmartTitle(form.title, formDismissed);
    const effTitle = parsed.match ? parsed.cleanTitle : form.title.trim();
    const effDue = formManual.dueDate ? form.dueDate : parsed.dueDate || form.dueDate;
    const effTime = effDue ? formManual.dueTime ? form.dueTime : parsed.dueTime || form.dueTime : "";
    const effRecRaw = formManual.recurrence ? form.recurrence : parsed.recurrence || form.recurrence;
    const effRecP = effRecRaw.trim() ? parseRecurrence(effRecRaw) : null;
    if (!effTitle || datesClash(form.startDate, effDue) || effRecRaw.trim() && !effRecP) return;
    const linkable = formList === "next" || formList === "waiting";
    const linked = linkable ? linkByPrefix(effTitle, items) : { title: effTitle, projectId: "" };
    const picked = linkable && (items.projects || []).find((p) => String(p.id) === form.projectId);
    const item = { ...mk(linked.title), projectId: picked ? picked.id : linked.projectId, context: form.context, dueDate: effDue, dueTime: effTime, startDate: form.startDate, waitingFor: form.waitingFor, energy: formList === "next" ? form.energy : "", time: formList === "next" ? form.time : "", recurrence: effRecP ? effRecP.rule : "" };
    upd({ ...items, [formList]: [item, ...items[formList]] });
    setAdded(item.title);
    setForm({ ...EMPTY_FORM, projectId: form.projectId, context: form.context });
    setFormManual({ dueDate: false, dueTime: false, recurrence: false });
    setFormDismissed(/* @__PURE__ */ new Set());
  };
  const move = (from, id, to, patch = {}) => {
    const item = items[from].find((i) => i.id === id);
    if (!item) return;
    const moved = relist({ ...item, ...to === "done" ? { doneFrom: from } : {}, ...patch }, from, to, isoDate(/* @__PURE__ */ new Date()));
    upd({ ...items, [from]: items[from].filter((i) => i.id !== id), [to]: [moved, ...items[to]] });
    if (procItem) closeProc();
  };
  const relocate = (from, item, to) => {
    const moved = relist(item, from, to, isoDate(/* @__PURE__ */ new Date()));
    upd({ ...items, [from]: items[from].filter((i) => i.id !== item.id), [to]: [moved, ...items[to] || []] });
    if (to === "waiting" && !moved.waitingFor) setEditCand({ list: "waiting", item: moved });
  };
  const restore = (id) => {
    const it = (items.done || []).find((i) => i.id === id);
    if (it) move("done", id, restoreList(items, it), { doneAt: void 0, doneFrom: void 0 });
  };
  const del = (list, id) => upd({
    ...items,
    [list]: items[list].filter((i) => i.id !== id),
    tombstones: { ...items.tombstones, [id]: Date.now() }
  });
  const applyEdit = (list, item, patch) => {
    if (list === "projects") {
      upd({ ...items, projects: items.projects.map((p) => p.id === item.id ? { ...p, title: patch.title, note: patch.note, dueDate: patch.dueDate, dueTime: patch.dueTime, startDate: patch.startDate, recurrence: patch.recurrence !== void 0 ? patch.recurrence : p.recurrence || "" } : p) });
      return;
    }
    upd({ ...items, [list]: items[list].map((i) => i.id === item.id ? {
      ...i,
      title: patch.title,
      note: patch.note,
      projectId: patch.projectId !== void 0 ? patch.projectId : i.projectId,
      context: patch.context,
      dueDate: patch.dueDate,
      dueTime: patch.dueTime,
      startDate: patch.startDate,
      waitingFor: patch.waitingFor,
      energy: patch.energy,
      time: patch.time,
      recurrence: patch.recurrence !== void 0 ? patch.recurrence : i.recurrence || ""
    } : i) });
  };
  const toggleFocus = (id) => {
    const t = isoDate(/* @__PURE__ */ new Date());
    upd({ ...items, next: items.next.map((i) => i.id === id ? { ...i, focusDate: i.focusDate === t ? "" : t } : i) });
  };
  const handleStalledDecision = (decision, proj, extra) => {
    let n = { ...items };
    if (decision === "next" && extra) {
      const a = { ...mk(extra.title), projectId: proj.id, context: extra.context, dueDate: extra.dueDate };
      n = { ...n, next: [a, ...n.next] };
    }
    if (decision === "waiting" && extra) {
      const w = { ...mk(extra.waitingFor), waitingFor: extra.waitingFor, projectId: proj.id };
      n = { ...n, waiting: [w, ...n.waiting] };
    }
    if (decision === "someday")
      n = { ...n, projects: n.projects.filter((p) => p.id !== proj.id), someday: [proj, ...n.someday] };
    if (decision === "close")
      n = { ...n, projects: n.projects.filter((p) => p.id !== proj.id), done: [{ ...proj, doneAt: ts(), doneFrom: "projects" }, ...n.done] };
    upd(n);
  };
  const confirmComplete = (list, id, decision, nextAct) => {
    const item = (items[list] || []).find((i) => i.id === id);
    if (!item) return;
    const pid = item.projectId || "";
    let n = completeItem(items, list, id, isoDate(/* @__PURE__ */ new Date()));
    if (decision === "next" && nextAct) n = { ...n, next: [nextAct, ...n.next] };
    if (decision === "close" && pid) {
      const p = n.projects.find((p2) => p2.id === pid);
      if (p) n = { ...n, projects: n.projects.filter((x) => x.id !== pid), done: [{ ...p, doneAt: ts(), doneFrom: "projects" }, ...n.done] };
    }
    if (decision === "waiting" && nextAct && pid) {
      const waitItem = { ...mk(nextAct.waitingFor), waitingFor: nextAct.waitingFor, projectId: pid };
      n = { ...n, waiting: [waitItem, ...n.waiting] };
    }
    if (decision === "someday" && pid) {
      const p = n.projects.find((p2) => p2.id === pid);
      if (p) n = { ...n, projects: n.projects.filter((x) => x.id !== pid), someday: [p, ...n.someday] };
      n = { ...n, next: n.next.filter((a) => a.projectId !== pid), someday: [...n.someday, ...n.next.filter((a) => a.projectId === pid)] };
    }
    upd(n);
    setComplCand(null);
  };
  const renderChat = (compact) => /* @__PURE__ */ React.createElement(
    ChatView,
    {
      compact,
      agent,
      model: aiModel,
      onModel: pickModel,
      items,
      todayISO: isoDate(/* @__PURE__ */ new Date()),
      onApply: applyAi,
      onSaveContext: (text) => upd({ ...itemsRef.current, agentContext: text })
    }
  );
  const renderReview = (onGoto) => {
    const at = items._reviewedAt || 0;
    return /* @__PURE__ */ React.createElement(
      WeeklyReview,
      {
        items,
        todayISO: isoDate(/* @__PURE__ */ new Date()),
        reviewedAt: at,
        daysSinceReview: at ? Math.floor((Date.now() - at) / 864e5) : null,
        reviewDay: items._reviewDay == null ? 6 : items._reviewDay,
        onSetReviewDay: (d) => upd({ ...items, _reviewDay: d }),
        onComplete: () => {
          upd({ ...items, _reviewedAt: Date.now() });
          closeAi("review");
        },
        onGoto,
        ai: aiOn ? { ...aiPanel("review"), onRun: (facts) => runAi("review", facts) } : null
      }
    );
  };
  const [deskFloat, setDeskFloat] = useState(false);
  keyCtxRef.current.hasBlockingModal = keyCtxRef.current.hasBlockingModal || deskFloat;
  React.useEffect(() => {
    if (window.GTDDesktop) window.GTDDesktop.onMode((m) => setDeskFloat(m === "float"));
  }, []);
  const showMain = () => {
    if (window.GTDDesktop) window.GTDDesktop.expand();
    window.focus();
  };
  const floatComplete = (list, it) => it.projectId && !(it.recurrence && parseRecurrence(it.recurrence)) ? (setComplCand({ list, item: it }), showMain()) : confirmComplete(list, it.id, "later", null);
  const renderFloat = () => {
    const today = day;
    const pm = projIndex(items);
    return /* @__PURE__ */ React.createElement(
      FloatToday,
      {
        items,
        todayISO: today,
        pnameOf: (i) => i && i.projectId && pm.get(i.projectId) || null,
        onComplete: floatComplete,
        onToggleFocus: toggleFocus,
        canUndo: history.length > 0,
        onUndo: undo,
        onOpen: (v) => {
          setActive(v);
          setCtx("all");
          setShowForm(false);
          showMain();
        },
        onCapture: captureThought,
        onStartPomo: canStartPomo ? startPomo : null,
        pomoBar: renderPomoBar(true),
        updateReady,
        onReload: () => window.location.reload(),
        inbox: {
          next: (it, title) => move("inbox", it.id, "next", { title, context: "@anywhere" }),
          start: canStartPomo ? (it, title) => {
            move("inbox", it.id, "next", { title, context: "@anywhere" });
            startPomo({ id: it.id, title });
          } : null,
          to: (it, list, patch) => move("inbox", it.id, list, patch),
          trash: (it) => del("inbox", it.id),
          more: (it) => {
            setProcItem(it);
            showMain();
          },
          sort: aiOn ? () => agent.send(AGENT_SORT_INBOX) : null
        },
        renderView: (v, onGoto) => v === "chat" ? renderChat(true) : v === "review" ? renderReview(onGoto) : v === "calendar" ? /* @__PURE__ */ React.createElement(
          CalendarView,
          {
            compact: true,
            google,
            items,
            pnameOf: (i) => i && i.projectId && pm.get(i.projectId) || null,
            onComplete: floatComplete,
            onEdit: (list, item) => {
              setEditCand({ list, item });
              showMain();
            },
            onGoto
          }
        ) : null,
        onClose: showMain
      }
    );
  };
  const captureRef = React.useRef(null);
  const mainRef = React.useRef(null);
  const dockRef = useCallback((el) => {
    if (el) new ResizeObserver(() => {
      if (mainRef.current) mainRef.current.style.setProperty("--dock", el.offsetHeight + "px");
    }).observe(el);
  }, []);
  React.useEffect(() => {
    if (!LAUNCH.focusCapture) return;
    const t = setTimeout(() => {
      try {
        captureRef.current && captureRef.current.focus();
      } catch (e) {
      }
    }, 60);
    return () => clearTimeout(t);
  }, []);
  if (authAvailable && !authSession) return /* @__PURE__ */ React.createElement(AuthGate, null);
  if (authAvailable && authSession && !(authSession.profile && authSession.profile.handle)) {
    return /* @__PURE__ */ React.createElement(ProfileOnboarding, { session: authSession, onSignOut: () => Auth.signOut() });
  }
  if (!items) return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", color: "var(--muted)", fontSize: 14 } }, "Loading…");
  if (deskFloat) return renderFloat();
  const searchable = ["next", "waiting", "projects", "someday", "reference", "done"].includes(active);
  const raw = (items[active] || []).filter((i) => !searchable || matchesText(i, q));
  const shown = active === "next" ? raw.filter((i) => (ctx === "all" || i.context === ctx) && fitsLevel(ENERGIES, i.energy, enerF) && fitsLevel(TIMES, i.time, timeF)) : raw;
  const counts = Object.fromEntries(LISTS.map((l) => [l, (items[l] || []).length]));
  const todayStart = /* @__PURE__ */ new Date();
  todayStart.setHours(0, 0, 0, 0);
  const todayDone = (items.done || []).filter((i) => new Date(i.doneAt || i.created) >= todayStart).length;
  const plannedCount = DATED.reduce((n, l) => n + (items[l] || []).filter((i) => i.dueDate).length, 0);
  const todayISO = day;
  const canDefer = active === "next" || active === "waiting";
  const liveShown = canDefer ? engageSort(shown.filter((i) => !isDeferred(i, todayISO)), todayISO) : shown;
  const deferredShown = canDefer ? shown.filter((i) => isDeferred(i, todayISO)).sort((a, b) => a.startDate.localeCompare(b.startDate)) : [];
  const todayList = todayRows(items, todayISO);
  const todayFocus = { count: todayList.length, overdue: todayList.some((r) => r._kind === "overdue") };
  const pmap = projIndex(items);
  const pnameOf = (i) => i && i.projectId && pmap.get(i.projectId) || null;
  const ctxs = items.contexts && items.contexts.length ? items.contexts : CONTEXTS;
  const projActions = {};
  const projWaiting = {};
  (items.next || []).forEach((a) => {
    if (a.projectId) (projActions[a.projectId] = projActions[a.projectId] || []).push(a);
  });
  (items.waiting || []).forEach((a) => {
    if (a.projectId) (projWaiting[a.projectId] = projWaiting[a.projectId] || []).push(a);
  });
  const reviewedAt = items._reviewedAt || 0;
  const reviewDay = items._reviewDay == null ? 6 : items._reviewDay;
  const daysSinceReview = reviewedAt ? Math.floor((Date.now() - reviewedAt) / 864e5) : null;
  const reviewWindowStart = (() => {
    const d = /* @__PURE__ */ new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (d.getDay() - reviewDay + 7) % 7);
    return d.getTime();
  })();
  const reviewDue = reviewedAt < reviewWindowStart;
  const odReady = Drive.available();
  const odOn = odReady && Drive.enabled() && !!odAccount;
  const gdReady = GDrive.available();
  const gdEnabled = gdReady && GDrive.enabled();
  const gdExpired = gdEnabled && !GAuth.live();
  const gdNoScope = gdEnabled && GAuth.live() && !GDrive.hasScope();
  const gdOn = gdEnabled && GAuth.live() && GDrive.hasScope();
  const cloudOn = CloudStore.enabled();
  const anyCloudReady = odReady || gdReady || cloudOn;
  const anyCloudOn = odOn || gdOn || cloudOn;
  const anySyncFailed = odOn && odSyncFailed || gdOn && gdSyncFailed || gdNoScope || cloudOn && cloudSyncFailed;
  const syncLabel = !anyCloudReady ? null : !anyCloudOn && !gdEnabled ? "Connect cloud sync" : syncing ? "Syncing…" : typeof navigator !== "undefined" && navigator.onLine === false ? "Offline" : anySyncFailed ? "Sync failed — open Settings" : gdExpired && !odOn && !cloudOn ? "Reconnect Google" : lastSyncRef.current ? `Synced ${relTime(lastSyncRef.current)}` : "Connected";
  const go = (l) => {
    setActive(l);
    setCtx("all");
    setShowForm(false);
    setNavOpen(false);
  };
  const badgeOf = (l) => l === "today" ? todayFocus.count : l === "inbox" ? counts.inbox : 0;
  const navDay = authAvailable ? [...NAV_DAY, "feed"] : NAV_DAY;
  const navMore = NAV_MORE.filter((l) => l !== "chat" || aiOn);
  const moreShown = moreNav || navMore.includes(active);
  const navRow = (l) => /* @__PURE__ */ React.createElement("button", { key: l, className: "nav-row" + (active === l ? " on" : ""), "aria-current": active === l ? "page" : void 0, onClick: () => go(l) }, /* @__PURE__ */ React.createElement(Ico, { n: l }), /* @__PURE__ */ React.createElement("span", null, META[l].label), l === "review" && reviewDue ? /* @__PURE__ */ React.createElement("em", null, "due") : badgeOf(l) > 0 && /* @__PURE__ */ React.createElement("b", { className: l === "today" && todayFocus.overdue ? "late" : "" }, badgeOf(l)));
  const inTasks = NAV_TASKS.includes(active) || navMore.includes(active);
  const inboxNow = active === "inbox" && shown.length ? shown[shown.length - 1 - inboxSkip % shown.length] : null;
  const card = (item) => /* @__PURE__ */ React.createElement(
    ItemCard,
    {
      key: item.id,
      item,
      list: active,
      pname: pnameOf(item),
      onComplete: () => setComplCand({ list: active, item }),
      onDelete: () => del(active, item.id),
      onMove: (to) => relocate(active, item, to),
      onPromote: active === "next" ? () => setPromoteCand(item) : null,
      onEdit: () => setEditCand({ list: active, item }),
      onToggleFocus: active === "next" && !isDeferred(item, todayISO) ? () => toggleFocus(item.id) : null,
      focused: active === "next" && item.focusDate === todayISO,
      onStartPomo: active === "next" && canStartPomo && !isDeferred(item, todayISO) ? () => startPomo(item) : null
    }
  );
  return /* @__PURE__ */ React.createElement("div", { className: "app-shell" }, /* @__PURE__ */ React.createElement("aside", { className: "app-sidebar" }, /* @__PURE__ */ React.createElement("div", { className: "brand" }, "Cadence"), /* @__PURE__ */ React.createElement("div", { className: "sb-capture" }, /* @__PURE__ */ React.createElement(
    "input",
    {
      ref: captureRef,
      "data-capture": "",
      className: "in",
      value: capture,
      onChange: (e) => setCapture(e.target.value),
      onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && quickCapture(),
      placeholder: "New thought",
      "aria-label": "Capture to Inbox"
    }
  ), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost", onClick: quickCapture, "aria-label": "Add to Inbox", style: { padding: 0, flex: "0 0 44px" } }, /* @__PURE__ */ React.createElement(Ico, { n: "plus", s: 18 }))), /* @__PURE__ */ React.createElement("nav", null, navDay.map(navRow), /* @__PURE__ */ React.createElement("div", { className: "nav-head" }, "Tasks"), NAV_TASKS.map(navRow), /* @__PURE__ */ React.createElement("button", { className: "nav-head", "aria-expanded": moreShown, onClick: () => setMoreNav((m) => !m) }, "More ", /* @__PURE__ */ React.createElement(Ico, { n: moreShown ? "up" : "down", s: 14 })), moreShown && navMore.map(navRow)), /* @__PURE__ */ React.createElement("div", { className: "sb-foot" }, /* @__PURE__ */ React.createElement("button", { className: "nav-row", onClick: () => setShowData(true) }, /* @__PURE__ */ React.createElement(Ico, { n: "settings" }), /* @__PURE__ */ React.createElement("span", null, "Settings")), syncLabel && /* @__PURE__ */ React.createElement("button", { className: "sync-row" + (anySyncFailed || gdExpired && !odOn ? " late" : ""), onClick: () => setShowData(true) }, syncLabel), /* @__PURE__ */ React.createElement("div", { className: "sync-row" }, "Cadence ", APP_VERSION))), /* @__PURE__ */ React.createElement("div", { className: "app-main", ref: mainRef }, /* @__PURE__ */ React.createElement("div", { className: "main-body" + (active === "calendar" ? " roomy" : ["today", "review", "chat"].includes(active) ? "" : " narrow"), key: active, onScroll: (e) => e.currentTarget.classList.toggle("scrolled", e.currentTarget.scrollTop > 4) }, /* @__PURE__ */ React.createElement("header", { className: "main-head" }, /* @__PURE__ */ React.createElement("div", { className: "titles" }, active === "today" && /* @__PURE__ */ React.createElement("small", null, (/* @__PURE__ */ new Date(day + "T12:00")).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }).replace(",", "")), /* @__PURE__ */ React.createElement("h1", null, META[active].label)), /* @__PURE__ */ React.createElement("div", { className: "tools" }, history.length > 0 && /* @__PURE__ */ React.createElement("button", { onClick: undo, title: "Undo (Ctrl+Z)", "aria-label": "Undo", className: "gbtn" }, /* @__PURE__ */ React.createElement(Ico, { n: "undo" })), canStartPomo && ["inbox", "next", "review"].includes(active) && /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => startPomo({ id: null, title: active === "next" && ctx !== "all" ? `Batch ${ctx}` : META[active].label }),
      title: "Start a pomodoro on this view — clear the Inbox, run the review, or batch small actions in one context",
      "aria-label": "Start a pomodoro on this view",
      className: "gbtn"
    },
    /* @__PURE__ */ React.createElement(Ico, { n: "timer" })
  ), window.GTDDesktop && /* @__PURE__ */ React.createElement("button", { onClick: window.GTDDesktop.float, title: "Shrink to a floating, always-on-top window", className: "gbtn" }, /* @__PURE__ */ React.createElement(Ico, { n: "shrink", s: 18 }), " Float"), (anySyncFailed || gdExpired && !odOn) && /* @__PURE__ */ React.createElement("button", { onClick: () => setShowData(true), title: gdExpired && !odOn ? "Google session ended. Open Settings to reconnect." : "The last cloud sync failed. Open Settings.", "aria-label": "Sync needs attention. Open Settings", className: "gbtn warn" }, /* @__PURE__ */ React.createElement(Ico, { n: "cloud" }), " !"), formList === active && active !== "inbox" && /* @__PURE__ */ React.createElement("button", { onClick: () => {
    setAdded("");
    setFormManual({ dueDate: false, dueTime: false, recurrence: false });
    setFormDismissed(/* @__PURE__ */ new Set());
    setShowForm(true);
  }, className: "gbtn", "aria-label": "Add", title: "Add" }, /* @__PURE__ */ React.createElement(Ico, { n: "plus" })), /* @__PURE__ */ React.createElement("button", { className: "gbtn phone-only", onClick: () => setShowData(true), "aria-label": "Settings" }, /* @__PURE__ */ React.createElement(Ico, { n: "settings" })))), inTasks && /* @__PURE__ */ React.createElement("nav", { className: "task-tabs seg phone-only", "aria-label": "Task lists" }, NAV_TASKS.map((l) => /* @__PURE__ */ React.createElement("button", { key: l, className: active === l ? "on" : "", "aria-current": active === l ? "page" : void 0, onClick: () => go(l) }, META[l].label, l === "inbox" && counts.inbox > 0 ? " " + counts.inbox : "")), /* @__PURE__ */ React.createElement("button", { className: navMore.includes(active) ? "on" : "", "aria-expanded": navOpen, onClick: () => setNavOpen(true) }, "More")), active === "next" && /* @__PURE__ */ React.createElement("div", { className: "filter-bar" }, ["all", ...ctxs].map((c) => /* @__PURE__ */ React.createElement("button", { key: c, onClick: () => setCtx(c), "aria-pressed": ctx === c, className: "chip" + (ctx === c ? " on" : "") }, c === "all" ? "All" : c)), /* @__PURE__ */ React.createElement("select", { value: enerF, onChange: (e) => setEnerF(e.target.value), title: "Filter by energy available", "aria-label": "Energy available", className: "chip" + (enerF !== "all" ? " on" : "") }, /* @__PURE__ */ React.createElement("option", { value: "all" }, "Any energy"), ENERGIES.map((e) => /* @__PURE__ */ React.createElement("option", { key: e, value: e }, e, " energy"))), /* @__PURE__ */ React.createElement("select", { value: timeF, onChange: (e) => setTimeF(e.target.value), title: "Filter by time available", "aria-label": "Time available", className: "chip" + (timeF !== "all" ? " on" : "") }, /* @__PURE__ */ React.createElement("option", { value: "all" }, "Any time"), TIMES.map((t) => /* @__PURE__ */ React.createElement("option", { key: t, value: t }, t)))), /* @__PURE__ */ React.createElement("div", { className: active === "chat" ? "fills" : active === "calendar" ? "cal-page" : active === "today" || active === "review" ? "" : "col" }, searchable && ((items[active] || []).length > 5 || q) && /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "search",
      "data-search": "",
      className: "in find",
      value: q,
      onChange: (e) => setQ(e.target.value),
      placeholder: "Search " + META[active].label + "…",
      "aria-label": "Search " + META[active].label
    }
  ), active === "today" ? /* @__PURE__ */ React.createElement(
    TodayView,
    {
      items,
      google,
      archive,
      todayISO,
      pnameOf,
      reviewDue,
      onComplete: (list, item) => setComplCand({ list, item }),
      onToggleFocus: toggleFocus,
      onStartPomo: canStartPomo ? startPomo : null,
      onEdit: (list, item) => setEditCand({ list, item }),
      onGoto: go
    }
  ) : active === "calendar" ? /* @__PURE__ */ React.createElement(
    CalendarView,
    {
      items,
      google,
      pnameOf,
      onComplete: (list, item) => setComplCand({ list, item }),
      onEdit: (list, item) => setEditCand({ list, item }),
      onGoto: go
    }
  ) : active === "workout" ? /* @__PURE__ */ React.createElement(
    WorkoutView,
    {
      items,
      archive,
      onPlans: (p) => upd({ ...itemsRef.current, workoutPlans: p }),
      onFinish: (it) => {
        const cur = itemsRef.current || fresh();
        if (authAvailable && authSession) {
          setShareCand({ item: it, priorLog: workoutLog(cur, archiveRef.current) });
        } else {
          upd({ ...cur, done: [it, ...cur.done || []] });
        }
      }
    }
  ) : active === "feed" && authAvailable ? /* @__PURE__ */ React.createElement(
    FeedView,
    {
      currentUserId: authSession && authSession.user ? authSession.user.id : "",
      onSavePlan: (post) => {
        const plan = workoutPlanFromPost(post);
        const cur = itemsRef.current || fresh();
        upd({ ...cur, workoutPlans: [...workoutPlans(cur), plan] });
      }
    }
  ) : active === "chat" ? renderChat(false) : active === "review" ? renderReview(go) : active === "projects" ? shown.length === 0 ? /* @__PURE__ */ React.createElement(EmptyState, { list: "projects" }) : shown.map((p) => /* @__PURE__ */ React.createElement(
    ProjCard,
    {
      key: p.id,
      proj: p,
      actions: projActions[p.id] || [],
      waiting: projWaiting[p.id] || [],
      ctxs,
      onDelete: () => del("projects", p.id),
      onEdit: () => setEditCand({ list: "projects", item: p }),
      onEditAction: (l, a) => setEditCand({ list: l, item: a }),
      onCompleteAction: (l, id) => setComplCand({ list: l, item: (items[l] || []).find((i) => i.id === id) }),
      onDeleteAction: (l, id) => del(l, id),
      onStalledDecision: handleStalledDecision,
      onAiBreakdown: aiOn ? (pr) => runAi("breakdown", pr) : null
    }
  )) : active === "done" ? /* @__PURE__ */ React.createElement(DoneView, { items: shown, pnameOf, archiveCount: archive.length, onRestore: restore, del }) : active === "inbox" ? !inboxNow ? /* @__PURE__ */ React.createElement(EmptyState, { list: "inbox" }) : /* @__PURE__ */ React.createElement(
    InboxFocus,
    {
      item: inboxNow,
      total: shown.length,
      rest: shown.filter((i) => i !== inboxNow),
      onProcess: () => setProcItem(inboxNow),
      onSkip: shown.length > 1 ? () => setInboxSkip((s) => s + 1) : null,
      onPick: (it) => setInboxSkip(shown.length - 1 - shown.indexOf(it)),
      onEdit: () => setEditCand({ list: "inbox", item: inboxNow }),
      onSort: aiOn ? () => {
        agent.send(AGENT_SORT_INBOX);
        setActive("chat");
      } : null
    }
  ) : liveShown.length === 0 && deferredShown.length === 0 ? /* @__PURE__ */ React.createElement(EmptyState, { list: active, ctx }) : /* @__PURE__ */ React.createElement("div", null, active === "next" && /* @__PURE__ */ React.createElement(GoogleDay, { google, brief: true }), liveShown.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "panel" }, liveShown.map(card)), deferredShown.length > 0 && /* @__PURE__ */ React.createElement(DeferredSection, { count: deferredShown.length }, deferredShown.map(card))))), /* @__PURE__ */ React.createElement("div", { className: "dock", ref: dockRef }, updateReady && /* @__PURE__ */ React.createElement("div", { className: "bubble glass toast" }, /* @__PURE__ */ React.createElement("span", null, "A new version is ready."), /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri btn-sm", onClick: () => window.location.reload() }, "Reload"), /* @__PURE__ */ React.createElement("button", { className: "ibtn", onClick: () => setUpdateReady(false), title: "Dismiss", "aria-label": "Dismiss" }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 18 }))), renderPomoBar(false), /* @__PURE__ */ React.createElement(RestBar, { onOpen: () => go("workout"), awake: active === "workout" }), /* @__PURE__ */ React.createElement("div", { className: "tabbar phone-only" }, /* @__PURE__ */ React.createElement("nav", { className: "tabs glass", "aria-label": "Main" }, [["today", "Today"], ["tasks", "Tasks"], ["calendar", "Calendar"], ["workout", "Training"], ...authAvailable ? [["feed", "Feed"]] : []].map(([l, label]) => {
    const on = l === "tasks" ? inTasks : active === l;
    return /* @__PURE__ */ React.createElement("button", { key: l, className: on ? "on" : "", "aria-current": on ? "page" : void 0, onClick: () => {
      if (active === (l === "tasks" ? "next" : l)) mainRef.current.firstChild.scrollTo({ top: 0, behavior: "smooth" });
      else go(l === "tasks" ? "next" : l);
    } }, /* @__PURE__ */ React.createElement(Ico, { n: l === "tasks" ? "next" : l, s: 24 }), /* @__PURE__ */ React.createElement("span", null, label), l === "tasks" && counts.inbox > 0 && /* @__PURE__ */ React.createElement("i", { "aria-label": counts.inbox + " in the Inbox" }));
  })), /* @__PURE__ */ React.createElement("button", { className: "tab-add", onClick: () => setCapOpen(true), "aria-label": "Capture a thought" }, /* @__PURE__ */ React.createElement(Ico, { n: "plus", s: 28 }))))), navOpen && /* @__PURE__ */ React.createElement(Sheet, { half: true, title: "More", onClose: () => setNavOpen(false) }, navMore.map(navRow)), capOpen && /* @__PURE__ */ React.createElement(Sheet, { half: true, title: "What's on your mind?", label: "Capture", onClose: () => setCapOpen(false) }, /* @__PURE__ */ React.createElement("form", { style: { display: "flex", gap: 8, alignItems: "flex-start" }, onSubmit: (e) => {
    e.preventDefault();
    if (capture.trim()) quickCaptureSmart();
    setCapOpen(false);
  } }, /* @__PURE__ */ React.createElement(
    SmartTitleInput,
    {
      id: "cap",
      box: true,
      autoFocus: true,
      value: capture,
      onChange: setCapture,
      dismissed: capDismissed,
      onDismiss: (k) => setCapDismissed((s) => {
        const n = new Set(s);
        n.add(k);
        return n;
      }),
      onEnter: () => {
        if (capture.trim()) quickCaptureSmart();
        setCapOpen(false);
      },
      placeholder: "Goes to your Inbox",
      ariaLabel: "What's on your mind?"
    }
  ), /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri", style: { minHeight: 50 } }, "Save"))), showForm && formList === active && (() => {
    const recTrim = form.recurrence.trim();
    const recParsed = recTrim ? parseRecurrence(recTrim) : null;
    const recInvalid = !!(recTrim && !recParsed);
    return /* @__PURE__ */ React.createElement(
      Sheet,
      {
        title: "Add to " + META[active].label,
        onClose: () => setShowForm(false),
        action: /* @__PURE__ */ React.createElement("button", { className: "gbtn pri", onClick: addItem, disabled: !form.title.trim() || recInvalid }, "Add")
      },
      /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow", style: { alignItems: "stretch" } }, /* @__PURE__ */ React.createElement(
        SmartTitleInput,
        {
          autoFocus: true,
          value: form.title,
          ariaLabel: "Title",
          onChange: (v) => setForm((f) => ({ ...f, title: v })),
          dismissed: formDismissed,
          onDismiss: (k) => setFormDismissed((s) => {
            const n = new Set(s);
            n.add(k);
            return n;
          }),
          manual: formManual,
          onEnter: addItem,
          placeholder: placeFor(formList)
        }
      )), active === "waiting" && /* @__PURE__ */ React.createElement(Field, { name: "From whom" }, /* @__PURE__ */ React.createElement("input", { className: "in", value: form.waitingFor, onChange: (e) => setForm({ ...form, waitingFor: e.target.value }), placeholder: "Person or source" }))),
      added && /* @__PURE__ */ React.createElement("div", { className: "note-line form", role: "status", style: { paddingTop: 0 } }, "Added “", added, "”. Add another, or close."),
      ["next", "projects", "waiting"].includes(active) && /* @__PURE__ */ React.createElement("div", { className: "panel form" }, (active === "next" || active === "waiting") && items.projects.length > 0 && /* @__PURE__ */ React.createElement(Pick, { name: "Project", none: "None", value: form.projectId, onChange: (v) => setForm({ ...form, projectId: v }), options: items.projects.map((p) => [p.id, p.title]) }), active === "next" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Pick, { name: "Context", value: form.context, onChange: (v) => setForm({ ...form, context: v }), options: ctxs }), /* @__PURE__ */ React.createElement(Pick, { name: "Energy", none: "Any", value: form.energy, onChange: (v) => setForm({ ...form, energy: v }), options: ENERGIES }), /* @__PURE__ */ React.createElement(Pick, { name: "Time needed", none: "Not set", value: form.time, onChange: (v) => setForm({ ...form, time: v }), options: TIMES })), /* @__PURE__ */ React.createElement(
        DateFields,
        {
          start: form.startDate,
          setStart: (v) => setForm((f) => ({ ...f, startDate: v })),
          due: form.dueDate,
          setDue: (v) => {
            setFormManual((m) => ({ ...m, dueDate: true }));
            setForm((f) => ({ ...f, dueDate: v, dueTime: v ? f.dueTime : "" }));
          },
          time: form.dueTime,
          setTime: (v) => {
            setFormManual((m) => ({ ...m, dueTime: true }));
            setForm((f) => ({ ...f, dueTime: v }));
          }
        }
      ), /* @__PURE__ */ React.createElement(Field, { name: "Repeat", hint: recInvalid ? /* @__PURE__ */ React.createElement("span", { role: "alert", className: "late" }, "Unrecognized rule") : recParsed ? recParsed.rule : null }, /* @__PURE__ */ React.createElement(
        "input",
        {
          className: "in",
          "aria-label": "Recurrence",
          value: form.recurrence,
          placeholder: "every weekday, every! 3 days",
          onChange: (e) => {
            setFormManual((m) => ({ ...m, recurrence: true }));
            setForm((f) => ({ ...f, recurrence: e.target.value }));
          }
        }
      ), form.recurrence && /* @__PURE__ */ React.createElement("button", { type: "button", className: "ibtn", onClick: () => {
        setFormManual((m) => ({ ...m, recurrence: true }));
        setForm((f) => ({ ...f, recurrence: "" }));
      }, title: "Clear recurrence", "aria-label": "Clear recurrence", style: { minWidth: 32, minHeight: 32 } }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 16 }))))
    );
  })(), quickAddOpen && /* @__PURE__ */ React.createElement(
    QuickAddSheet,
    {
      defaultList: formList,
      ctxs,
      projects: items.projects,
      items,
      onAdd: (dest, item) => {
        upd({ ...items, [dest]: [item, ...items[dest] || []] });
        setQuickAddOpen(false);
      },
      onClose: () => setQuickAddOpen(false)
    }
  ), shortcutsOpen && /* @__PURE__ */ React.createElement(ShortcutsSheet, { onClose: () => setShortcutsOpen(false) }), /* @__PURE__ */ React.createElement(
    "input",
    {
      ref: fileInputRef,
      type: "file",
      accept: "application/json,.json",
      onChange: onImportFile,
      style: { display: "none" }
    }
  ), legacyPrompt && /* @__PURE__ */ React.createElement(Sheet, { half: true, title: "Import existing tasks?", onClose: () => {
    Store.dismissLegacy();
    setLegacyPrompt(false);
  } }, /* @__PURE__ */ React.createElement("div", { className: "meta", style: { marginBottom: 16, lineHeight: 1.5 } }, "This browser has tasks saved before you signed in. Import them into your account, or start fresh?"), /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri wide", style: { marginBottom: 8 }, onClick: () => {
    const claimed = Store.claimLegacy();
    const next = claimed || Store.loadLocal() || fresh();
    itemsRef.current = next;
    setItems(next);
    const arch = Store.loadArchive();
    archiveRef.current = arch;
    setArchiveState(arch);
    setHistory([]);
    setLegacyPrompt(false);
    fullSyncRef.current();
  } }, "Import existing tasks into my account"), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost wide", onClick: () => {
    Store.dismissLegacy();
    setLegacyPrompt(false);
  } }, "Start fresh")), shareCand && /* @__PURE__ */ React.createElement(
    ShareWorkoutSheet,
    {
      item: shareCand.item,
      priorLog: shareCand.priorLog,
      onSaveLocal: (it) => {
        const cur = itemsRef.current || fresh();
        upd({ ...cur, done: [it, ...cur.done || []] });
      },
      onClose: () => setShareCand(null)
    }
  ), showData && /* @__PURE__ */ React.createElement(
    DataModal,
    {
      counts,
      archiveCount: archive.length,
      account: authAvailable && authSession ? {
        session: authSession,
        syncing,
        lastSynced: cloudLastSyncRef.current,
        failed: cloudSyncFailed,
        onSyncNow: syncNow,
        onSignOut: () => {
          setShowData(false);
          Auth.signOut();
        }
      } : null,
      pomoConfig: items.pomoConfig,
      onPomoConfig: (c) => upd({ ...itemsRef.current, pomoConfig: c }),
      contexts: ctxs,
      onAddContext: (c) => {
        let x = (c || "").trim();
        if (!x) return;
        if (!x.startsWith("@")) x = "@" + x;
        if (items.contexts.some((e) => e.toLowerCase() === x.toLowerCase())) return;
        upd({ ...items, contexts: [...items.contexts, x] });
      },
      onDelContext: (c) => {
        if (c === "@anywhere") return;
        upd({ ...items, contexts: items.contexts.filter((x) => x !== c) });
      },
      onExport: () => exportData({ ...items, archive }),
      onImport: triggerImport,
      cloud: {
        ready: odReady,
        configured: !!MS_CLIENT_ID,
        account: odAccount,
        syncing,
        lastSynced: odLastSyncRef.current,
        failed: odSyncFailed,
        onConnect: connectDrive,
        onDisconnect: disconnectDrive,
        onSyncNow: syncNow
      },
      gAuth: {
        configured: GAuth.configured(),
        available: GAuth.available(),
        live: GAuth.live(),
        email: GAuth.email(),
        err: gAuthErr,
        onConnect: connectGoogle,
        onSignOut: signOutGoogle
      },
      gdrive: {
        ready: gdReady,
        enabled: gdEnabled,
        hasScope: GDrive.hasScope(),
        syncing,
        lastSynced: gdLastSyncRef.current,
        failed: gdSyncFailed,
        error: gdError,
        onConnect: connectGDrive,
        onDisconnect: disconnectGDrive,
        onSyncNow: syncNow
      },
      google,
      view: active,
      ai: {
        hasKey: aiOn,
        masked: Ai.masked(),
        model: aiModel,
        onModel: pickModel,
        online: aiOnline,
        test: aiTest,
        onSave: saveAiKey,
        onClear: () => saveAiKey(""),
        onTest: testAiKey
      },
      onClose: () => setShowData(false)
    }
  ), complCand && complCand.item && /* @__PURE__ */ React.createElement(
    CompleteModal,
    {
      item: complCand.item,
      list: complCand.list,
      pname: pnameOf(complCand.item),
      ctxs,
      onConfirm: (d, a) => confirmComplete(complCand.list, complCand.item.id, d, a),
      onClose: () => setComplCand(null)
    }
  ), promoteCand && /* @__PURE__ */ React.createElement(
    PromoteModal,
    {
      item: promoteCand,
      onConfirm: (outcome) => {
        const proj = { ...mk(outcome), dueDate: promoteCand.dueDate || "" };
        upd({
          ...items,
          next: items.next.map((a) => a.id === promoteCand.id ? { ...a, projectId: proj.id } : a),
          projects: [proj, ...items.projects]
        });
        setPromoteCand(null);
      },
      onClose: () => setPromoteCand(null)
    }
  ), editCand && /* @__PURE__ */ React.createElement(
    EditModal,
    {
      item: editCand.item,
      list: editCand.list,
      ctxs,
      projects: items.projects,
      onConfirm: (patch) => {
        applyEdit(editCand.list, editCand.item, patch);
        setEditCand(null);
      },
      onClose: () => setEditCand(null)
    }
  ), aiJob && aiJob.kind === "breakdown" && /* @__PURE__ */ React.createElement(
    AiModal,
    {
      title: "Break down a project",
      subtitle: aiJob.target ? aiJob.target.title : "",
      ai: { ...aiPanel("breakdown"), onRun: () => runAi("breakdown", aiJob.target) }
    }
  ), procItem && /* @__PURE__ */ React.createElement(
    ProcessModal,
    {
      item: procItem,
      ctxs,
      projects: items.projects,
      ai: aiOn ? ((p) => ({ ...p, onRun: () => runAi("clarify", procItem), onApply: (c) => {
        p.onApply(c);
        setProcItem(null);
      } }))(aiPanel("clarify")) : null,
      onMove: (to, patch) => move("inbox", procItem.id, to, patch),
      onMoveAsProject: (patch, first) => {
        const src = items.inbox.find((i) => i.id === procItem.id);
        if (!src) return;
        let n = { ...items, inbox: items.inbox.filter((i) => i.id !== procItem.id), projects: [{ ...src, ...patch }, ...items.projects] };
        if (first.type === "next") {
          const a = { ...mk(first.title), projectId: src.id, context: first.context, dueDate: first.dueDate, dueTime: first.dueTime || "", startDate: first.startDate };
          n = { ...n, next: [a, ...n.next] };
        } else {
          const w = { ...mk(first.waitingFor), waitingFor: first.waitingFor, projectId: src.id };
          n = { ...n, waiting: [w, ...n.waiting] };
        }
        upd(n);
        closeProc();
      },
      onTrash: () => {
        del("inbox", procItem.id);
        closeProc();
      },
      onClose: closeProc
    }
  ));
}
function DoneView({ items, pnameOf, archiveCount, onRestore, del }) {
  const [groupBy, setGroupBy] = useState("time");
  const archiveNote = archiveCount > 0 && /* @__PURE__ */ React.createElement("div", { className: "note-line" }, archiveCount, " older item", archiveCount !== 1 ? "s" : "", " in the archive (rotated out after ", ARCHIVE_DAYS, " days, included in backup files).");
  if (items.length === 0) return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(EmptyState, { list: "done" }), archiveNote);
  const groups = groupBy === "time" ? doneByTime(items) : doneByProject(items, pnameOf);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Seg, { label: "Group by", value: groupBy, onChange: setGroupBy, options: [["time", "By date"], ["project", "By project"]] }), groups.map((g) => /* @__PURE__ */ React.createElement(Fold, { key: g.label, title: g.label, count: g.items.length, start: g.defaultOpen }, g.items.map((item) => /* @__PURE__ */ React.createElement(
    ItemCard,
    {
      key: item.id,
      item,
      list: "done",
      pname: pnameOf ? pnameOf(item) : null,
      onRestore: () => onRestore(item.id),
      onDelete: () => del("done", item.id)
    }
  )))), archiveNote);
}
function Fold({ title, count, start, children }) {
  const [open, setOpen] = useState(!!start);
  return /* @__PURE__ */ React.createElement("section", { className: "panel fold" + (open ? " open" : "") }, /* @__PURE__ */ React.createElement("button", { className: "fold-h", "aria-expanded": open, onClick: () => setOpen((o) => !o) }, /* @__PURE__ */ React.createElement("span", null, title), /* @__PURE__ */ React.createElement("span", { className: "meta" }, count), /* @__PURE__ */ React.createElement(Ico, { n: "down", s: 18 })), open && children);
}
function ProjCard({ proj, actions, waiting, ctxs, onDelete, onEdit, onEditAction, onCompleteAction, onDeleteAction, onStalledDecision, onAiBreakdown }) {
  const [open, setOpen] = useState(false);
  const [stalledPhase, setStalledPhase] = useState(null);
  const [naTitle, setNaTitle] = useState("");
  const [naCtx, setNaCtx] = useState("@anywhere");
  const [naDue, setNaDue] = useState("");
  const [waitTxt, setWaitTxt] = useState("");
  const stalled = actions.length === 0 && waiting.length === 0;
  const delegated = actions.length === 0 && waiting.length > 0;
  const resetStalled = () => {
    setStalledPhase(null);
    setNaTitle("");
    setNaDue("");
    setWaitTxt("");
  };
  const [sure, setSure] = useState(false);
  const addAction = () => {
    if (naTitle.trim()) {
      onStalledDecision("next", proj, { title: naTitle.trim(), context: naCtx, dueDate: naDue });
      resetStalled();
    }
  };
  const addWait = () => {
    if (waitTxt.trim()) {
      onStalledDecision("waiting", proj, { waitingFor: waitTxt.trim() });
      resetStalled();
    }
  };
  const line = (l, i) => /* @__PURE__ */ React.createElement("div", { className: "row", key: i.id }, /* @__PURE__ */ React.createElement("button", { className: "tick", onClick: () => onCompleteAction(l, i.id), title: l === "waiting" ? "Received / resolved" : "Mark done", "aria-label": "Mark done: " + i.title }), /* @__PURE__ */ React.createElement("button", { className: "row-main", onClick: () => onEditAction(l, i), title: "Edit" }, /* @__PURE__ */ React.createElement("span", { className: "item-title" }, i.title), /* @__PURE__ */ React.createElement(ItemTags, { item: i, ov: isOver(i.dueDate), wait: l === "waiting" })), /* @__PURE__ */ React.createElement("button", { className: "ibtn", onClick: () => onDeleteAction(l, i.id), "aria-label": "Delete: " + i.title, title: "Delete" }, /* @__PURE__ */ React.createElement(Ico, { n: "trash", s: 18 })));
  return /* @__PURE__ */ React.createElement("section", { className: "panel fold" + (open ? " open" : "") }, /* @__PURE__ */ React.createElement("button", { className: "fold-h", "aria-expanded": open, onClick: () => setOpen((o) => !o) }, /* @__PURE__ */ React.createElement("span", null, proj.title, /* @__PURE__ */ React.createElement("span", { className: "meta", style: { fontWeight: 400 } }, actions.length, " next action", actions.length !== 1 ? "s" : "", waiting.length ? ` · ${waiting.length} waiting` : "", proj.dueDate ? ` · due ${dayText(proj.dueDate)}` : "")), stalled && /* @__PURE__ */ React.createElement(Tag, { tone: "now" }, "Stalled"), delegated && /* @__PURE__ */ React.createElement(Tag, null, "Waiting"), /* @__PURE__ */ React.createElement(Ico, { n: "down", s: 18 })), open && /* @__PURE__ */ React.createElement("div", { className: "fold-b" }, stalledPhase === null && !stalled && /* @__PURE__ */ React.createElement("div", { className: "panel", style: { marginBottom: 12 } }, actions.map((a) => line("next", a)), waiting.map((w) => line("waiting", w))), stalledPhase === null && stalled && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "meta", style: { padding: "0 2px 10px" } }, "Nothing moves this project forward right now. What should happen?"), /* @__PURE__ */ React.createElement("div", { className: "panel", style: { marginBottom: 12 } }, /* @__PURE__ */ React.createElement(Choice, { icon: "next", title: "Define next action", sub: "Keep it moving", onClick: () => setStalledPhase("define") }), onAiBreakdown && /* @__PURE__ */ React.createElement(Choice, { icon: "spark", title: "Ask Claude", sub: "It names the very next action", onClick: () => onAiBreakdown(proj) }), /* @__PURE__ */ React.createElement(Choice, { icon: "waiting", tone: "now", title: "Waiting for…", sub: "The next step is someone else's", onClick: () => setStalledPhase("waiting") }), /* @__PURE__ */ React.createElement(Choice, { icon: "someday", tone: "off", title: "Someday/Maybe", sub: "Not a priority now", onClick: () => onStalledDecision("someday", proj, null) }), /* @__PURE__ */ React.createElement(Choice, { icon: "done", tone: "ok", title: "Mark complete", sub: "The outcome is achieved", onClick: () => onStalledDecision("close", proj, null) }))), stalledPhase === "define" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: true,
      className: "in whole",
      value: naTitle,
      onChange: (e) => setNaTitle(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter" && !e.nativeEvent.isComposing) addAction();
      },
      placeholder: "What is the very next physical action?",
      "aria-label": "Next action for " + proj.title
    }
  )), /* @__PURE__ */ React.createElement(Pick, { name: "Context", value: naCtx, onChange: setNaCtx, options: ctxs }), /* @__PURE__ */ React.createElement(DateFields, { due: naDue, setDue: setNaDue })), /* @__PURE__ */ React.createElement("div", { className: "acts", style: { marginBottom: 12 } }, /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri", onClick: addAction, disabled: !naTitle.trim() }, "Add action"), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost", onClick: resetStalled }, "Cancel"))), stalledPhase === "waiting" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: true,
      className: "in whole",
      value: waitTxt,
      onChange: (e) => setWaitTxt(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter" && !e.nativeEvent.isComposing) addWait();
      },
      placeholder: "What are you waiting for?",
      "aria-label": "What are you waiting for?"
    }
  ))), /* @__PURE__ */ React.createElement("div", { className: "acts", style: { marginBottom: 12 } }, /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri", onClick: addWait, disabled: !waitTxt.trim() }, "Add to Waiting"), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost", onClick: resetStalled }, "Cancel"))), /* @__PURE__ */ React.createElement("div", { className: "acts" }, !stalled && stalledPhase === null && /* @__PURE__ */ React.createElement("button", { onClick: () => setStalledPhase("define"), className: "btn btn-ghost btn-sm" }, /* @__PURE__ */ React.createElement(Ico, { n: "plus", s: 16 }), "Next action"), !stalled && onAiBreakdown && /* @__PURE__ */ React.createElement("button", { onClick: () => onAiBreakdown(proj), title: "Ask Claude for the next action", className: "btn btn-ghost btn-sm" }, /* @__PURE__ */ React.createElement(Ico, { n: "spark", s: 16 }), "Ask Claude"), /* @__PURE__ */ React.createElement("button", { onClick: onEdit, className: "btn btn-ghost btn-sm" }, "Edit"), !stalled && /* @__PURE__ */ React.createElement("button", { onClick: () => onStalledDecision("close", proj, null), title: "The outcome is achieved: move the project to Done", className: "btn btn-ghost btn-sm" }, "Mark complete"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    if (sure) onDelete();
    else {
      setSure(true);
      setTimeout(() => setSure(false), 4e3);
    }
  }, className: "btn btn-red btn-sm" }, sure ? "Tap again to remove for good" : "Remove"))));
}
const DeferredSection = ({ count, children }) => /* @__PURE__ */ React.createElement(Fold, { title: "Starts later", count }, children);
function ItemCard({ item, list, pname, onComplete, onDelete, onRestore, onMove, onPromote, onToggleFocus, onStartPomo, onEdit, focused }) {
  const [menuPos, setMenuPos] = useState(null);
  const moveRef = React.useRef(null);
  const btnRef = React.useRef(null);
  const menuRef = React.useRef(null);
  const showMove = !!menuPos;
  const openMenu = () => {
    const r = btnRef.current.getBoundingClientRect();
    const right = Math.max(8, window.innerWidth - r.right);
    const below = window.innerHeight - r.bottom;
    if (below < 380) setMenuPos({ bottom: window.innerHeight - r.top + 4, right, transformOrigin: "100% 100%" });
    else setMenuPos({ top: r.bottom + 4, right, transformOrigin: "100% 0" });
  };
  useEffect(() => {
    if (!showMove) return;
    const close = (e) => {
      if (moveRef.current && moveRef.current.contains(e.target)) return;
      if (menuRef.current && menuRef.current.contains(e.target)) return;
      setMenuPos(null);
    };
    const dismiss = () => setMenuPos(null);
    document.addEventListener("mousedown", close);
    window.addEventListener("scroll", dismiss, true);
    window.addEventListener("resize", dismiss);
    return () => {
      document.removeEventListener("mousedown", close);
      window.removeEventListener("scroll", dismiss, true);
      window.removeEventListener("resize", dismiss);
    };
  }, [showMove]);
  const ov = isOver(item.dueDate) && list !== "done";
  const MOVE_TARGETS = { next: ["waiting", "someday", "reference"], waiting: ["next", "someday"], someday: ["next", "waiting", "projects"], reference: ["next", "someday"] };
  const targets = onMove ? MOVE_TARGETS[list] || [] : [];
  const pick = (fn) => () => {
    setMenuPos(null);
    fn();
  };
  return /* @__PURE__ */ React.createElement("div", { className: "item-card row" + (list === "done" ? " is-done" : "") }, list === "done" ? /* @__PURE__ */ React.createElement("span", { className: "tick on" }, /* @__PURE__ */ React.createElement(Ico, { n: "done", s: 22 })) : /* @__PURE__ */ React.createElement("button", { onClick: onComplete, className: "tick", title: "Mark done", "aria-label": "Mark done: " + item.title }), /* @__PURE__ */ React.createElement("div", { className: "row-main", onClick: onEdit || void 0, style: onEdit ? { cursor: "pointer" } : void 0 }, /* @__PURE__ */ React.createElement("span", { className: "item-title" }, item.title.replace(/^🏋️\s*/, "")), item.note && /* @__PURE__ */ React.createElement("div", { className: "note" }, item.note), /* @__PURE__ */ React.createElement(ItemTags, { item, ov, wait: list === "waiting", pname })), /* @__PURE__ */ React.createElement("div", { className: "row-acts" }, onRestore && /* @__PURE__ */ React.createElement("button", { onClick: onRestore, className: "btn btn-ghost btn-sm" }, "Restore"), onStartPomo && /* @__PURE__ */ React.createElement("button", { onClick: onStartPomo, title: "Start a pomodoro", "aria-label": "Start a pomodoro", className: "ibtn wide-only" }, /* @__PURE__ */ React.createElement(Ico, { n: "timer" })), onToggleFocus && /* @__PURE__ */ React.createElement(StarBtn, { on: focused, title: item.title, onClick: onToggleFocus }), /* @__PURE__ */ React.createElement("div", { ref: moveRef }, /* @__PURE__ */ React.createElement("button", { ref: btnRef, onClick: () => showMove ? setMenuPos(null) : openMenu(), className: "ibtn", title: "More", "aria-label": "More: " + item.title, "aria-expanded": showMove }, /* @__PURE__ */ React.createElement(Ico, { n: "more" })), showMove && ReactDOM.createPortal(
    /* @__PURE__ */ React.createElement("div", { ref: menuRef, className: "menu glass", style: menuPos }, onStartPomo && /* @__PURE__ */ React.createElement("button", { onClick: pick(onStartPomo) }, /* @__PURE__ */ React.createElement(Ico, { n: "timer" }), "Start a pomodoro"), onEdit && /* @__PURE__ */ React.createElement("button", { onClick: pick(onEdit) }, /* @__PURE__ */ React.createElement(Ico, { n: "edit" }), "Edit"), targets.map((t) => /* @__PURE__ */ React.createElement("button", { key: t, onClick: pick(() => onMove(t)) }, /* @__PURE__ */ React.createElement(Ico, { n: t }), "Move to ", META[t].label)), onPromote && /* @__PURE__ */ React.createElement("button", { onClick: pick(onPromote) }, /* @__PURE__ */ React.createElement(Ico, { n: "projects" }), "Make into project"), /* @__PURE__ */ React.createElement("button", { className: "late", onClick: pick(onDelete) }, /* @__PURE__ */ React.createElement(Ico, { n: "trash" }), "Delete")),
    document.body
  ))));
}
function TodayView({ items, google, archive, todayISO, pnameOf, reviewDue, onComplete, onToggleFocus, onStartPomo, onGoto, onEdit }) {
  const rows = todayRows(items, todayISO);
  const inbox = (items.inbox || []).length;
  return /* @__PURE__ */ React.createElement("div", { className: "home" }, /* @__PURE__ */ React.createElement("div", { className: "home-main" }, /* @__PURE__ */ React.createElement(TrainingCard, { items, archive, onOpen: () => onGoto("workout") }), /* @__PURE__ */ React.createElement(PhoneCalendarCard, { items }), /* @__PURE__ */ React.createElement("section", { "aria-label": "Tasks" }, /* @__PURE__ */ React.createElement("h2", null, "Tasks"), rows.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "panel" }, rows.map((i) => /* @__PURE__ */ React.createElement("div", { className: "row", key: i.id }, /* @__PURE__ */ React.createElement("button", { className: "tick", onClick: () => onComplete(i._list, { ...i }), title: "Mark done", "aria-label": "Mark done: " + i.title }), /* @__PURE__ */ React.createElement("button", { className: "row-main", onClick: () => onEdit(i._list, i), title: "Edit" }, /* @__PURE__ */ React.createElement("span", { className: "item-title" }, i.title), /* @__PURE__ */ React.createElement(ItemTags, { item: i, ov: i._kind === "overdue", wait: i._list === "waiting", pname: pnameOf(i) })), i._list === "next" && /* @__PURE__ */ React.createElement("span", { className: "row-acts" }, onStartPomo && /* @__PURE__ */ React.createElement("button", { className: "ibtn", onClick: () => onStartPomo(i), title: "Start a pomodoro", "aria-label": "Start a pomodoro: " + i.title }, /* @__PURE__ */ React.createElement(Ico, { n: "timer" })), /* @__PURE__ */ React.createElement(StarBtn, { on: i.focusDate === todayISO, title: i.title, onClick: () => onToggleFocus(i.id) }))))), /* @__PURE__ */ React.createElement("div", { className: "pick" }, rows.length === 0 && /* @__PURE__ */ React.createElement("span", null, "Nothing planned for today."), inbox > 0 && /* @__PURE__ */ React.createElement("button", { className: "link", onClick: () => onGoto("inbox") }, "Sort ", inbox, " in Inbox"), /* @__PURE__ */ React.createElement("button", { className: "link", onClick: () => onGoto("next") }, "Choose from Next")))), /* @__PURE__ */ React.createElement("div", { className: "home-side" }, /* @__PURE__ */ React.createElement(GoogleDay, { google, onMore: () => onGoto("calendar") }), /* @__PURE__ */ React.createElement(WeekCard, { items, archive, onOpen: () => onGoto("workout") }), reviewDue && /* @__PURE__ */ React.createElement("button", { className: "panel review-line", onClick: () => onGoto("review") }, /* @__PURE__ */ React.createElement("span", { className: "ci now" }, /* @__PURE__ */ React.createElement(Ico, { n: "review" })), /* @__PURE__ */ React.createElement("span", null, "Weekly review is due"), /* @__PURE__ */ React.createElement("span", { className: "link" }, "Start"))));
}
const StarBtn = ({ on, title, onClick }) => /* @__PURE__ */ React.createElement("button", { className: "ibtn star" + (on ? " on" : ""), onClick, "aria-pressed": !!on, title: on ? "Remove from Today" : "Do today", "aria-label": (on ? "Remove from Today: " : "Do today: ") + title }, /* @__PURE__ */ React.createElement(Ico, { n: "star", fill: on }));
function PhoneCalendarCard({ items }) {
  const can = typeof AndroidWidget !== "undefined" && AndroidWidget && AndroidWidget.calendar;
  const read = () => {
    try {
      return can ? JSON.parse(AndroidWidget.calendar() || "null") : null;
    } catch {
      return null;
    }
  };
  const [events, setEvents] = useState(read);
  useEffect(() => {
    if (!can) return;
    const again = () => {
      if (!document.hidden) setEvents(read());
    };
    const timer = setInterval(again, 6e4);
    document.addEventListener("visibilitychange", again);
    window.addEventListener("gtd:calendar", again);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", again);
      window.removeEventListener("gtd:calendar", again);
    };
  }, []);
  if (!can) return null;
  if (!events) return /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost wide", onClick: () => AndroidWidget.askCalendar() }, /* @__PURE__ */ React.createElement(Ico, { n: "calendar" }), "Show my calendar here");
  const mine = new Set(googleEvents(items, "").map((v) => v.summary + (v.start.date || v.start.dateTime.slice(0, 10))));
  const dayOf = (e) => {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() + e.day);
    return isoDate(d);
  };
  const shown = events.filter((e) => !mine.has(e.title + dayOf(e)));
  const today = shown.filter((e) => e.day === 0), all = today.length ? today : shown, list = all.slice(0, 5);
  const time = (ms) => new Date(ms).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  return /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, today.length || !list.length ? "Coming up" : "Tomorrow"), /* @__PURE__ */ React.createElement("div", { className: "panel agenda" }, !list.length && /* @__PURE__ */ React.createElement("div", { className: "meta" }, "Nothing else on your calendar."), list.map((e, k) => /* @__PURE__ */ React.createElement("div", { key: k, className: !e.allDay && e.begin <= Date.now() ? "on" : "" }, /* @__PURE__ */ React.createElement("span", null, e.allDay ? "All day" : time(e.begin) + "–" + time(e.end)), /* @__PURE__ */ React.createElement("span", null, e.title || "(No title)"))), all.length > 5 && /* @__PURE__ */ React.createElement("div", { className: "meta" }, "+", all.length - 5, " more")));
}
function useGoogle(items, synced, authTick, onAuthChange) {
  const on = GCal.available() && !LAUNCH.headless;
  const [copy, setCopy] = useState(() => on ? GCal.cached() : null);
  const [err, setErr] = useState(GOOGLE_BACK.err);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(0);
  const [pushes, setPushes] = useState(() => GCal.pushes());
  const latest = React.useRef(items);
  latest.current = items;
  const onAuthRef = React.useRef(onAuthChange);
  onAuthRef.current = onAuthChange;
  const read = useCallback(async (ask, view) => {
    setBusy(true);
    try {
      setCopy(await GCal.refresh(ask, view));
      setErr("");
      if (ask && onAuthRef.current) onAuthRef.current();
    } catch (e) {
      setErr(e.message);
      if (onAuthRef.current) onAuthRef.current();
    }
    setBusy(false);
  }, []);
  useEffect(() => {
    if (!on) return;
    if (GCal.live()) read(false);
    const id = setInterval(() => {
      if (GCal.live() && GCal.cached()) read(false);
    }, 6e5);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (!on || !authTick) return;
    if (GCal.live() && GCal.cached()) read(false);
  }, [authTick]);
  const lists = items ? DATED.map((l) => items[l]) : [];
  useEffect(() => {
    if (!on || !items || !synced || !copy || !GCal.canWrite() || !pushes) return;
    const id = setTimeout(() => GCal.push(latest.current).then(() => setSent(Date.now()), (e) => {
      setErr("Your tasks didn't reach Google: " + e.message);
      if (onAuthRef.current) onAuthRef.current();
    }), 3e3);
    return () => clearTimeout(id);
  }, [...lists, synced, pushes, copy && copy.at, authTick]);
  return {
    on,
    copy,
    err,
    busy,
    sent,
    pushes,
    synced,
    live: on && GCal.live(),
    canWrite: on && GCal.canWrite(),
    refresh: (view) => read(true, view),
    setPushes: (v) => {
      GCal.setPushes(v);
      setPushes(v);
    },
    forget: () => {
      GCal.forget();
      setCopy(null);
      setErr("");
      setSent(0);
      if (onAuthRef.current) onAuthRef.current();
    }
  };
}
const clock24 = (ms) => new Date(ms).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
const GoogleFoot = ({ google: g, view }) => /* @__PURE__ */ React.createElement("div", { className: "note-line gfoot" }, /* @__PURE__ */ React.createElement("span", { role: g.err ? "alert" : void 0, className: g.err ? "late" : void 0 }, g.busy ? window.GTDDesktop && !g.live ? "Waiting for Google in your browser…" : "Reading Google Calendar…" : g.err || "Google Calendar, read " + relTime(g.copy.at)), !g.busy && /* @__PURE__ */ React.createElement("button", { className: "link", onClick: () => g.refresh(view) }, "Refresh"));
function GoogleDay({ google: g, brief, onMore }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 3e4);
    return () => clearInterval(id);
  }, []);
  if (!g.on || !g.copy) return null;
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  if (now >= g.copy.to) return /* @__PURE__ */ React.createElement(GoogleFoot, { google: g, view: brief ? "next" : "today" });
  const rows = calendarRows(g.copy.events, now, midnight.getTime()), head = rows[0];
  const from = head && head.gap ? 1 : 0;
  const whole = eventsByDay(g.copy.events.filter((v) => v.allDay))[isoDate(now)] || [];
  const line = !head ? "Nothing more today" : head.gap ? head.e >= midnight.getTime() ? "Free for the rest of today" : `Free until ${clock24(head.e)} · ${fmtSpan(head.e - now)}` : head.s <= now ? `${head.title} until ${clock24(head.e)}` : `${head.title} at ${clock24(head.s)}`;
  if (brief) return /* @__PURE__ */ React.createElement("div", { className: "gbrief" }, /* @__PURE__ */ React.createElement(Ico, { n: "calendar", s: 18 }), /* @__PURE__ */ React.createElement("b", null, line), rows[1] && /* @__PURE__ */ React.createElement("span", { className: "meta" }, "then ", rows[1].gap ? "free " + fmtSpan(rows[1].e - rows[1].s) : rows[1].title));
  return /* @__PURE__ */ React.createElement("section", { "aria-label": "Google Calendar", className: "gday" }, /* @__PURE__ */ React.createElement("div", { className: "panel agenda short" }, /* @__PURE__ */ React.createElement("strong", null, line), whole.map((v, k) => /* @__PURE__ */ React.createElement("div", { key: "d" + k }, /* @__PURE__ */ React.createElement("span", null, "All day"), /* @__PURE__ */ React.createElement("span", { title: v.title }, v.title))), rows.slice(from, from + 5).map((r, k) => /* @__PURE__ */ React.createElement("div", { key: k, className: r.gap ? "free" : r.s <= now ? "on" : void 0 }, /* @__PURE__ */ React.createElement("span", null, r.s <= now ? "Now" : clock24(r.s)), /* @__PURE__ */ React.createElement("span", { title: r.title }, r.gap ? "Free" : r.title), /* @__PURE__ */ React.createElement("span", null, fmtSpan(r.e - r.s)))), /* @__PURE__ */ React.createElement("button", { className: "link", onClick: onMore }, rows.length > from + 5 ? `+${rows.length - from - 5} more today` : "Open Calendar")), (g.err || g.busy || now - g.copy.at > 36e5) && /* @__PURE__ */ React.createElement(GoogleFoot, { google: g, view: "today" }));
}
function GoogleSettings({ google: g, gAuth, gdrive: gd, view }) {
  if (!GAuth.configured() || window.AndroidWidget) return null;
  if (!g.on) return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, "Google"), /* @__PURE__ */ React.createElement("div", { className: "callout" }, "Update the Windows app to connect Google: pull the repo, then close Cadence and open it again."));
  const auth = gAuth || {};
  const drv = gd || {};
  const out = !g.pushes ? "Off on this device" : g.live && !g.canWrite ? "Google's page was left without this permission. Disconnect, then connect again to give it." : !g.synced ? "Waits for OneDrive or Google Drive to sync first, so every device sends the same tasks" : !g.live ? "Goes out the next time you refresh" : g.sent ? "Up to date" : "Sending…";
  const drvStatus = drv.syncing ? "Syncing…" : !auth.live ? "Session ended — reconnect Google to sync" : !drv.hasScope ? "Missing Google Drive permission" : drv.failed ? "Sync failed" : drv.lastSynced ? `Last synced ${relTime(drv.lastSynced)}` : "Connected";
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, "Google"), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, !auth.live && !auth.email && !drv.enabled && !g.copy ? /* @__PURE__ */ React.createElement(
    Choice,
    {
      icon: "person",
      title: g.busy ? "Waiting for Google…" : "Sign in with Google",
      disabled: g.busy,
      onClick: () => auth.onConnect("settings"),
      sub: "One Gmail sign-in for Google Drive sync and Google Calendar"
    }
  ) : /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "Google account", /* @__PURE__ */ React.createElement("small", { style: { wordBreak: "break-all" } }, auth.live ? auth.email || "Signed in" : auth.email ? `${auth.email} · Session ended` : "Not signed in")), !auth.live ? /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri btn-sm", disabled: g.busy, onClick: () => auth.onConnect("settings") }, auth.email ? "Reconnect" : "Sign in") : /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost btn-sm", onClick: auth.onSignOut }, "Sign out"))), auth.err && /* @__PURE__ */ React.createElement("div", { className: "note-line form late", role: "alert" }, auth.err), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, !drv.enabled ? /* @__PURE__ */ React.createElement(Choice, { icon: "cloud", title: "Connect Google Drive", sub: "Sync tasks and archive to your Google Drive app folder, alongside or instead of OneDrive.", onClick: () => drv.onConnect("settings") }) : /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "Google Drive sync", /* @__PURE__ */ React.createElement("small", { className: drv.failed || auth.live && !drv.hasScope ? "late" : void 0 }, drvStatus)), auth.live && drv.hasScope ? /* @__PURE__ */ React.createElement("button", { onClick: drv.onSyncNow, disabled: drv.syncing, className: "btn btn-ghost btn-sm" }, drv.syncing ? "Syncing…" : "Sync now") : /* @__PURE__ */ React.createElement("button", { onClick: () => drv.onConnect("settings"), disabled: drv.syncing, className: "btn btn-pri btn-sm" }, "Reconnect"), /* @__PURE__ */ React.createElement("button", { onClick: drv.onDisconnect, className: "btn btn-red btn-sm" }, "Disconnect"))), drv.error && /* @__PURE__ */ React.createElement("div", { className: "note-line form late", role: "alert" }, drv.error), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, !g.copy ? /* @__PURE__ */ React.createElement(
    Choice,
    {
      icon: "calendar",
      title: g.busy ? "Waiting for Google…" : "Connect Google Calendar",
      disabled: g.busy,
      onClick: () => g.refresh(view),
      sub: "Shows your events here, and your dated tasks in a separate Google calendar named Cadence"
    }
  ) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "Your events", /* @__PURE__ */ React.createElement("small", null, g.busy ? "Reading…" : "Read " + relTime(g.copy.at))), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost btn-sm", disabled: g.busy, onClick: () => g.refresh(view) }, "Refresh"), /* @__PURE__ */ React.createElement("button", { className: "btn btn-red btn-sm", onClick: g.forget }, "Disconnect")), /* @__PURE__ */ React.createElement(Field, { name: "Dated tasks in Google", hint: out }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", role: "switch", className: "sw", checked: g.pushes, onChange: (e) => g.setPushes(e.target.checked) })))), g.err && /* @__PURE__ */ React.createElement("div", { className: "note-line form late", role: "alert" }, g.err), g.copy && g.copy.missed.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "note-line form" }, "Couldn't read: ", g.copy.missed.join(", "), "."), /* @__PURE__ */ React.createElement("div", { className: "note-line form" }, "Your own calendars are only read, and that copy stays on this device. The Cadence calendar is one way: change a task here, not there. Google gives access for an hour at a time, then asks for a click on Reconnect or Refresh."));
}
function PomoBar({ pomo, config, compact, onStop, onBreak, onSkip, onNext, onCapture }) {
  const [, setNow] = useState(0);
  const [thought, setThought] = useState("");
  const [big, setBig] = useState(false);
  const [sure, setSure] = useState(false);
  const box = React.useRef(null);
  const stop = () => {
    if (pomo.phase !== "work" || sure) {
      setSure(false);
      onStop();
    } else {
      setSure(true);
      setTimeout(() => setSure(false), 3e3);
    }
  };
  const fire = () => {
    const t = thought.trim();
    if (!t) return;
    onCapture(t);
    setThought("");
  };
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1e3);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (!pomo) setBig(false);
  }, [pomo]);
  useEffect(() => {
    if (big && box.current) box.current.focus();
  }, [big]);
  if (!pomo) return null;
  const notif = window.Notification ? Notification.permission : "granted";
  const { phase } = pomo, stopped = phase === "idle" || phase === "rest", cfg = config || POMO_DEFAULTS;
  const clockSize = stopped ? "min(13vw,30vh)" : "min(28vw,50vh)";
  const first = phase === "rest" ? pomoBreakMs(pomo.done, config, Date.now()) : 0;
  const el = /* @__PURE__ */ React.createElement(
    "div",
    {
      role: "timer",
      ref: box,
      tabIndex: big ? -1 : void 0,
      onKeyDown: (e) => {
        if (big && e.key === "Escape") {
          e.stopPropagation();
          setBig(false);
        }
      },
      className: "pomo " + (big ? "big" : compact ? "strip" : "bubble glass") + (phase === "rest" || phase === "break" ? " calm" : phase === "idle" ? " idle" : "")
    },
    /* @__PURE__ */ React.createElement("b", { style: big ? { fontSize: clockSize } : void 0 }, phase === "idle" ? "Break over" : phase === "rest" ? "Session done" : pomoClock(pomo.endsAt - Date.now())),
    /* @__PURE__ */ React.createElement("span", { className: "what" }, phase === "break" ? "Break — step away" : pomo.title),
    /* @__PURE__ */ React.createElement("div", { style: big ? void 0 : { display: "contents" } }, pomo.done > 0 && /* @__PURE__ */ React.createElement("span", { className: "n", title: "Sessions finished in this run" }, "× ", pomo.done), phase === "work" && pomo.marks > 0 && /* @__PURE__ */ React.createElement("span", { className: "n", title: "Thoughts captured during this session" }, "’ ", pomo.marks), notif !== "granted" && /* @__PURE__ */ React.createElement(
      "button",
      {
        disabled: notif === "denied",
        onClick: () => {
          window.focus();
          Pomo.arm();
        },
        className: "btn btn-ghost btn-sm",
        "aria-label": notif === "denied" ? "Notifications are blocked" : "Turn on notifications",
        title: notif === "denied" ? "Blocked: allow notifications for this site in the browser's settings" : "Get a notification when the timer ends. The prompt appears in the main window."
      },
      /* @__PURE__ */ React.createElement(Ico, { n: "mute", s: 16 }),
      /* @__PURE__ */ React.createElement("span", { className: big ? void 0 : "wide-only" }, notif === "denied" ? "Blocked" : "Turn on")
    ), first > 0 && [first, ...[cfg.short, cfg.long].map((m) => m * 6e4).filter((ms) => ms !== first)].map((ms, k) => /* @__PURE__ */ React.createElement("button", { key: ms, onClick: () => onBreak(ms), className: "btn btn-sm " + (k ? "btn-ghost" : "btn-pri"), title: k ? "Take this break instead of the suggested one" : void 0 }, k ? ms / 6e4 + " min" : "Start " + ms / 6e4 + " min break")), (phase === "break" || phase === "rest") && /* @__PURE__ */ React.createElement("button", { onClick: onSkip, className: "btn btn-ghost btn-sm" }, "Skip"), phase === "idle" && /* @__PURE__ */ React.createElement("button", { onClick: onNext, className: "btn btn-pri btn-sm" }, "Next"), /* @__PURE__ */ React.createElement("button", { onClick: () => setBig((b) => !b), title: big ? "Back to the small timer (Esc)" : "Enlarge the clock", "aria-label": big ? "Back to the small timer" : "Enlarge the clock", className: "ibtn" }, /* @__PURE__ */ React.createElement(Ico, { n: big ? "shrink" : "expand", s: compact && !big ? 14 : 18 })), /* @__PURE__ */ React.createElement("button", { onClick: stop, title: "Stop (an unfinished session isn't counted)", "aria-label": "Stop timer", className: sure ? "btn btn-sm btn-red" : "ibtn" }, sure ? "Stop?" : /* @__PURE__ */ React.createElement(Ico, { n: "x", s: compact && !big ? 14 : 20 }))),
    onCapture && phase === "work" && (!compact || big) && /* @__PURE__ */ React.createElement(
      "input",
      {
        value: thought,
        onChange: (e) => setThought(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && fire(),
        placeholder: compact ? "A thought? Enter sends it to the Inbox" : "Something on your mind? It goes to the Inbox",
        "aria-label": "Capture to Inbox",
        className: "in"
      }
    )
  );
  return big ? ReactDOM.createPortal(el, document.body) : el;
}
function ItemTags({ item, ov, wait, pname }) {
  const age = wait ? waitDays(item, Date.now()) : 0, n = pomoTotal(item);
  const bits = [
    item.dueDate && /* @__PURE__ */ React.createElement("span", { key: "d", className: ov ? "late" : "" }, ov ? "Overdue, " : "Due ", dayText(item.dueDate), item.dueTime ? " " + item.dueTime : ""),
    item.recurrence && /* @__PURE__ */ React.createElement("span", { key: "r", className: "rec-badge", title: "Repeats: " + item.recurrence }, /* @__PURE__ */ React.createElement(Ico, { n: "repeat", s: 13 }), item.recurrence),
    pname,
    item.context && item.context !== "@anywhere" && item.context,
    item.waitingFor && "from " + item.waitingFor,
    wait && /* @__PURE__ */ React.createElement("span", { key: "w", className: age >= 7 ? "late" : "" }, age === 0 ? "since today" : age === 1 ? "1 day" : age + " days"),
    item.energy && item.energy + " energy",
    item.time,
    item.startDate && "starts " + dayText(item.startDate),
    n > 0 && n + (n === 1 ? " pomodoro" : " pomodoros") + (!item.doneAt && n >= POMO_SPLIT ? ", break it down?" : ""),
    item.doneAt && "done " + dayText(isoDate(item.doneAt))
  ].filter(Boolean);
  if (!bits.length) return null;
  return /* @__PURE__ */ React.createElement("span", { className: "meta" }, bits.map((b, k) => /* @__PURE__ */ React.createElement(React.Fragment, { key: k }, k > 0 && " · ", b)));
}
function FloatToday({ items, todayISO, pnameOf, canUndo, onUndo, onOpen, onComplete, onToggleFocus, onStartPomo, pomoBar, onCapture, onClose, updateReady, onReload, renderView, inbox }) {
  const [tab, setTab] = useState("today");
  const [text, setText] = useState("");
  const fire = () => {
    const t = text.trim();
    if (!t) return;
    onCapture(t);
    setText("");
  };
  const today = todayRows(items, todayISO);
  const listRows = (l) => (l === "next" || l === "waiting" ? engageSort((items[l] || []).filter((i) => !isDeferred(i, todayISO)), todayISO) : items[l] || []).map((i) => ({ ...i, _list: l }));
  const rows = tab === "today" ? today : tab === "done" ? listRows("done").slice(0, 50) : listRows(tab);
  const count = (v) => v === "today" ? today.length : v === "inbox" ? (items.inbox || []).length : 0;
  const special = renderView(tab, setTab);
  const card = tab === "inbox" && rows.length ? rows[rows.length - 1] : null;
  const listed = card ? rows.slice(0, -1) : rows;
  const waitingInbox = (tab === "today" || tab === "next") && (items.inbox || []).length;
  return /* @__PURE__ */ React.createElement("div", { className: "float" }, /* @__PURE__ */ React.createElement("nav", null, NAV.filter((v) => v !== "workout" && (v !== "chat" || Ai.enabled())).map((v) => /* @__PURE__ */ React.createElement("button", { key: v, onClick: () => setTab(v), title: META[v].label, "aria-label": META[v].label, className: tab === v ? "on" : "" }, /* @__PURE__ */ React.createElement(Ico, { n: v, s: 17 }), count(v) > 0 && /* @__PURE__ */ React.createElement("i", { className: v === "inbox" ? "in-i" : "" }, count(v)))), canUndo && /* @__PURE__ */ React.createElement("button", { onClick: onUndo, title: "Undo", "aria-label": "Undo" }, /* @__PURE__ */ React.createElement(Ico, { n: "undo", s: 16 })), /* @__PURE__ */ React.createElement("button", { onClick: onClose, title: "Back to the main window", "aria-label": "Back to the main window" }, /* @__PURE__ */ React.createElement(Ico, { n: "expand", s: 15 }))), pomoBar, updateReady && /* @__PURE__ */ React.createElement("div", { className: "f-cap", style: { alignItems: "center", fontSize: 12 } }, /* @__PURE__ */ React.createElement("span", { style: { flex: 1 } }, "A new version is ready."), /* @__PURE__ */ React.createElement("button", { onClick: onReload, className: "link", style: { minHeight: 0, fontSize: 12 } }, "Refresh")), tab !== "chat" && /* @__PURE__ */ React.createElement("div", { className: "f-cap" }, /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: true,
      "data-capture": "",
      value: text,
      onChange: (e) => setText(e.target.value),
      onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && fire(),
      placeholder: "Capture a thought…",
      "aria-label": "Capture to Inbox",
      className: "in"
    }
  ), onStartPomo && /* @__PURE__ */ React.createElement("button", { className: "ibtn", onClick: () => onStartPomo({ id: null, title: META[tab].label }), title: "Start a pomodoro on " + META[tab].label, "aria-label": "Start a pomodoro on " + META[tab].label }, /* @__PURE__ */ React.createElement(Ico, { n: "timer", s: 17 }))), special ? /* @__PURE__ */ React.createElement("div", { className: "f-body f-pad" }, special) : /* @__PURE__ */ React.createElement("div", { className: "f-body" }, card && /* @__PURE__ */ React.createElement(FloatProcess, { key: card.id, item: card, total: rows.length, inbox, onSorted: () => setTab("chat") }), !card && rows.length === 0 && /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", padding: 12 } }, waitingInbox ? /* @__PURE__ */ React.createElement("button", { onClick: () => setTab("inbox"), className: "link", style: { fontSize: 13 } }, (items.inbox || []).length, " in the Inbox. Turn them into next actions") : /* @__PURE__ */ React.createElement("span", { className: "meta" }, "Nothing here.")), listed.map((i) => {
    const foc = i._list === "next" && i.focusDate === todayISO;
    const late = i.dueDate && i.dueDate < todayISO && i._list !== "done";
    const pname = pnameOf(i);
    return /* @__PURE__ */ React.createElement("div", { key: i.id, className: "f-row" }, (i._list === "next" || i._list === "waiting") && /* @__PURE__ */ React.createElement("button", { onClick: () => onComplete(i._list, i), title: "Mark done", "aria-label": "Mark done: " + i.title, className: "tick" }), /* @__PURE__ */ React.createElement("button", { className: "t" + (late ? " late" : ""), onClick: () => onOpen(i._list), title: (pname ? pname + " · " : "") + i.title + " (open in the main window)" }, i.title), i.dueDate && /* @__PURE__ */ React.createElement("small", { className: late ? "late" : "" }, dueLabel(i.dueDate, i.dueTime)), i.recurrence && /* @__PURE__ */ React.createElement("small", { className: "rec-badge", title: "Repeats: " + i.recurrence }, /* @__PURE__ */ React.createElement(Ico, { n: "repeat", s: 11 })), pomoTotal(i) > 0 && /* @__PURE__ */ React.createElement("small", { title: "Pomodoros so far" }, "×", pomoTotal(i)), i._list === "next" && onStartPomo && /* @__PURE__ */ React.createElement("button", { className: "ibtn", onClick: () => onStartPomo(i), title: "Start a pomodoro", "aria-label": "Start a pomodoro: " + i.title }, /* @__PURE__ */ React.createElement(Ico, { n: "timer", s: 16 })), i._list === "next" && /* @__PURE__ */ React.createElement("button", { className: "ibtn star" + (foc ? " on" : ""), onClick: () => onToggleFocus(i.id), title: foc ? "Unfocus" : "Focus for today", "aria-label": (foc ? "Unfocus: " : "Focus for today: ") + i.title }, /* @__PURE__ */ React.createElement(Ico, { n: "star", s: 16, fill: foc })));
  })));
}
function FloatProcess({ item, total, inbox, onSorted }) {
  const [title, setTitle] = useState(item.title);
  const t = title.trim();
  const small = (label, tip, fn) => /* @__PURE__ */ React.createElement("button", { onClick: fn, title: tip, className: "btn btn-ghost" }, label);
  return /* @__PURE__ */ React.createElement("div", { className: "f-card" }, /* @__PURE__ */ React.createElement("div", { className: "meta", style: { fontSize: 12, marginBottom: 4 } }, total, " to sort · what's the next physical action?"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 4, marginBottom: 5 } }, /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: true,
      value: title,
      onChange: (e) => setTitle(e.target.value),
      onFocus: (e) => e.target.select(),
      "aria-label": "Next action",
      onKeyDown: (e) => {
        if (e.key === "Enter" && t && !e.nativeEvent.isComposing) inbox.next(item, t);
      },
      className: "in in-sm",
      style: { flex: 1, minWidth: 0 }
    }
  ), /* @__PURE__ */ React.createElement("button", { onClick: () => inbox.next(item, t), disabled: !t, title: "Make it a next action (Enter)", "aria-label": "Make it a next action", className: "btn btn-pri" }, /* @__PURE__ */ React.createElement(Ico, { n: "check", s: 15 })), inbox.start && /* @__PURE__ */ React.createElement("button", { onClick: () => inbox.start(item, t), disabled: !t, title: "Make it a next action and start a pomodoro on it", "aria-label": "Make it a next action and start a pomodoro", className: "btn btn-ghost" }, /* @__PURE__ */ React.createElement(Ico, { n: "timer", s: 15 }))), /* @__PURE__ */ React.createElement("div", { className: "acts", style: { gap: 4 } }, small("Done", "Took under two minutes: already done", () => inbox.to(item, "done", { doneAt: ts() })), small("Someday", void 0, () => inbox.to(item, "someday", {})), small("Reference", void 0, () => inbox.to(item, "reference", {})), small("Trash", void 0, () => inbox.trash(item)), small("More…", "Project, waiting for, dates (opens the main window)", () => inbox.more(item)), inbox.sort && small("Sort all", "The Agent proposes for the whole inbox; nothing changes until you approve", () => {
    inbox.sort();
    onSorted();
  })));
}
const HOUR_PX = 60;
function DayGrid({ iso, events }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 6e4);
    return () => clearInterval(id);
  }, []);
  const box = React.useRef(null);
  const from = (/* @__PURE__ */ new Date(iso + "T00:00")).getTime(), next = new Date(from);
  next.setDate(next.getDate() + 1);
  const to = next.getTime(), H = 36e5, whole = events.filter((v) => v.allDay), rows = dayLanes(events, from, to);
  const starts = rows.filter((r) => r.v.s >= from).map((r) => r.s), first = starts.length ? Math.min(...starts) : Math.min(...rows.map((r) => r.e)) - H;
  const h0 = Math.max(0, Math.floor((first - from) / H)), h1 = Math.max(h0 + 1, Math.ceil((Math.max(...rows.map((r) => r.e)) - from) / H));
  const at = (ms) => (ms - from) / H * HOUR_PX - h0 * HOUR_PX, nowAt = at(now), live = now >= from && now < to && nowAt >= 0 && nowAt <= (h1 - h0) * HOUR_PX;
  useEffect(() => {
    if (box.current && live) box.current.scrollTop = nowAt - 90;
  }, []);
  return /* @__PURE__ */ React.createElement("div", { className: "panel dg", ref: box }, whole.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "dg-all" }, whole.map((v, k) => /* @__PURE__ */ React.createElement("span", { key: k, title: v.title }, v.title))), rows.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "dg-in", style: { height: (h1 - h0) * HOUR_PX } }, Array.from({ length: h1 - h0 + 1 }, (_, k) => /* @__PURE__ */ React.createElement("small", { key: k, style: { top: k * HOUR_PX } }, String((h0 + k) % 24).padStart(2, "0"), ":00")), rows.filter((r) => r.e > from + h0 * H).map((r, k) => {
    const top = Math.max(0, at(r.s)), tall = Math.max(at(Math.max(r.e, r.s + SLOT_MIN)) - top, 15);
    const time = r.v.s < from ? "until " + clock24(r.v.e) : r.v.e > to ? "from " + clock24(r.v.s) : clock24(r.v.s) + "–" + clock24(r.v.e);
    return /* @__PURE__ */ React.createElement(
      "div",
      {
        key: k,
        title: r.v.title + ", " + time,
        className: "dg-e" + (tall < 42 ? " one" : "") + (r.cols > 1 ? " tight" : "") + (r.v.free ? " free" : "") + (r.v.e <= now ? " past" : r.v.s <= now ? " on" : ""),
        style: { top, height: tall - 2, left: `calc(50px + (100% - 50px) * ${r.col / r.cols})`, width: `calc((100% - 50px) / ${r.cols} - 3px)`, "--lines": Math.max(1, Math.floor((tall - 24) / 17)) }
      },
      /* @__PURE__ */ React.createElement("b", null, r.v.title),
      /* @__PURE__ */ React.createElement("span", null, time)
    );
  }), live && /* @__PURE__ */ React.createElement("i", { className: "dg-now", style: { top: nowAt } })));
}
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function CalendarView({ compact, google: g, items, pnameOf, onComplete, onGoto, onEdit }) {
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  const todayISO = isoDate(today);
  const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState(todayISO);
  const dots = compact || isPhone();
  const byDate = {};
  DATED.forEach((l) => (items[l] || []).forEach((i) => {
    if (i.dueDate) (byDate[i.dueDate] = byDate[i.dueDate] || []).push({ ...i, _list: l, _kind: "due" });
    if (i.startDate) (byDate[i.startDate] = byDate[i.startDate] || []).push({ ...i, _list: l, _kind: "start" });
  }));
  const sortKey = (x) => x._kind === "start" ? "25:00" : x.dueTime || "24:00";
  Object.values(byDate).forEach((arr) => arr.sort((a, b) => sortKey(a).localeCompare(sortKey(b))));
  const events = eventsByDay(g.on && g.copy ? g.copy.events : []);
  const month = isoDate(cursor).slice(0, 8);
  const usual = routines(Object.fromEntries(Object.entries(events).filter(([d]) => d.startsWith(month))));
  const y = cursor.getFullYear(), mo = cursor.getMonth();
  const startDow = (new Date(y, mo, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(y, mo + 1, 0).getDate();
  const cells = [...Array(startDow).fill(null), ...Array.from({ length: daysInMonth }, (_, d) => new Date(y, mo, d + 1))];
  while (cells.length % 7) cells.push(null);
  const stepMonth = (n) => setCursor(new Date(y, mo + n, 1));
  const goToday = () => {
    setCursor(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelected(todayISO);
  };
  const selItems = byDate[selected] || [], selEvents = events[selected] || [];
  const unread = g.on && g.copy && (new Date(y, mo + 1, 1) <= g.copy.from || new Date(y, mo, 1) >= g.copy.to);
  const mark = (i, iso) => i._kind === "start" ? "start" : iso < todayISO ? "od" : i._list;
  return /* @__PURE__ */ React.createElement("div", { className: compact ? void 0 : "cal-wrap" }, /* @__PURE__ */ React.createElement("div", { className: "panel cal" + (dots ? " small" : "") }, /* @__PURE__ */ React.createElement("div", { className: "tcal-h" }, /* @__PURE__ */ React.createElement("strong", null, cursor.toLocaleDateString("en-US", { month: "long", year: "numeric" })), /* @__PURE__ */ React.createElement("span", null, (selected !== todayISO || cursor.getMonth() !== today.getMonth() || y !== today.getFullYear()) && /* @__PURE__ */ React.createElement("button", { onClick: goToday, className: "link" }, "Today"), /* @__PURE__ */ React.createElement("button", { onClick: () => stepMonth(-1), className: "ibtn", title: "Previous month", "aria-label": "Previous month" }, /* @__PURE__ */ React.createElement(Ico, { n: "back" })), /* @__PURE__ */ React.createElement("button", { onClick: () => stepMonth(1), className: "ibtn", title: "Next month", "aria-label": "Next month" }, /* @__PURE__ */ React.createElement(Ico, { n: "chev" })))), /* @__PURE__ */ React.createElement("div", { className: "cal-g", style: { "--weeks": cells.length / 7 } }, WEEKDAYS.map((w) => /* @__PURE__ */ React.createElement("small", { key: w }, w)), cells.map((d, idx) => {
    if (!d) return /* @__PURE__ */ React.createElement("div", { key: idx });
    const iso = isoDate(d), list = byDate[iso] || [], evs = events[iso] || [];
    const own = evs.filter((v) => !usual.has(habit(v))), room = Math.max(0, 3 - list.length), over = list.length + own.length - 3;
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        key: idx,
        onClick: () => setSelected(iso),
        "aria-pressed": iso === selected,
        className: "cal-d" + (iso === todayISO ? " today" : "") + (iso === selected ? " on" : "") + (list.length + own.length < 3 ? " airy" : ""),
        "aria-label": d.toLocaleDateString("en-GB", { day: "numeric", month: "long" }) + (list.length ? `, ${list.length} item${list.length > 1 ? "s" : ""}` : "") + (evs.length ? `, ${evs.length} event${evs.length > 1 ? "s" : ""}` : "")
      },
      /* @__PURE__ */ React.createElement("b", null, d.getDate()),
      !dots && evs.length > 0 && /* @__PURE__ */ React.createElement("small", null, evs.length, " event", evs.length > 1 ? "s" : ""),
      dots ? /* @__PURE__ */ React.createElement("span", { className: "dots" }, list.slice(0, 3).map((i) => /* @__PURE__ */ React.createElement("i", { key: i.id + i._kind, className: mark(i, iso) })), room > 0 && own.length > 0 && /* @__PURE__ */ React.createElement("i", { className: "g" })) : list.slice(0, 3).map((i) => /* @__PURE__ */ React.createElement("span", { key: i.id + i._kind, title: (i._kind === "start" ? "Starts: " : "") + i.title, className: mark(i, iso) === "od" ? "late" : "" }, /* @__PURE__ */ React.createElement("i", { className: mark(i, iso) }), /* @__PURE__ */ React.createElement("em", null, i._kind !== "start" && i.dueTime ? i.dueTime + " " : "", i.title))),
      !dots && own.slice(0, room).map((v, k) => /* @__PURE__ */ React.createElement("span", { key: "g" + k, title: v.title, className: v.allDay ? "g whole" : "g" }, /* @__PURE__ */ React.createElement("i", { className: "g" }), /* @__PURE__ */ React.createElement("em", null, v.allDay || isoDate(v.s) !== iso ? "" : clock24(v.s) + " ", v.title))),
      !dots && over > 0 && /* @__PURE__ */ React.createElement("span", { className: "meta", style: { fontSize: 12 } }, "+", over, " more")
    );
  })), !compact && usual.size > 0 && /* @__PURE__ */ React.createElement("div", { className: "meta cal-note" }, "Events that repeat on most days are left out here. Pick a day to see them all.")), /* @__PURE__ */ React.createElement("section", { className: "cal-day" }, /* @__PURE__ */ React.createElement("h2", null, selected === todayISO ? "Today, " : "", (/* @__PURE__ */ new Date(selected + "T00:00")).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }).replace(",", "")), selItems.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "note-line", style: { paddingTop: 0 } }, selEvents.length ? "No tasks." : "Nothing scheduled.") : /* @__PURE__ */ React.createElement("div", { className: "panel" }, selItems.map((i) => {
    const isStart = i._kind === "start", bits = [isStart ? "Starts" : i.dueTime, META[i._list].label, pnameOf(i), i.context && i.context !== "@anywhere" && i.context, i.waitingFor && "from " + i.waitingFor].filter(Boolean);
    return /* @__PURE__ */ React.createElement("div", { key: i.id + i._kind, className: "row" }, i._list !== "projects" ? /* @__PURE__ */ React.createElement("button", { className: "tick", onClick: () => onComplete(i._list, { ...i }), title: "Mark done", "aria-label": "Mark done: " + i.title }) : /* @__PURE__ */ React.createElement("span", { className: "tick", style: { cursor: "default", color: "var(--accent)" } }, /* @__PURE__ */ React.createElement(Ico, { n: "projects" })), /* @__PURE__ */ React.createElement("button", { className: "row-main", onClick: () => onEdit(i._list, i), title: "Edit" }, /* @__PURE__ */ React.createElement("span", { className: "item-title" }, i.title), /* @__PURE__ */ React.createElement("span", { className: "meta" }, mark(i, selected) === "od" && /* @__PURE__ */ React.createElement("span", { className: "late" }, "Overdue · "), bits.join(" · "), i.recurrence && /* @__PURE__ */ React.createElement(React.Fragment, null, bits.length > 0 && " · ", /* @__PURE__ */ React.createElement("span", { className: "rec-badge", title: "Repeats: " + i.recurrence }, /* @__PURE__ */ React.createElement(Ico, { n: "repeat", s: 13 }), i.recurrence)))), /* @__PURE__ */ React.createElement("button", { className: "ibtn", onClick: () => onGoto(i._list), title: "Open " + META[i._list].label, "aria-label": "Open " + META[i._list].label }, /* @__PURE__ */ React.createElement(Ico, { n: "open" })));
  })), selEvents.length > 0 && !compact && /* @__PURE__ */ React.createElement(DayGrid, { key: selected, iso: selected, events: selEvents }), selEvents.length > 0 && compact && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", { style: { marginTop: 22 } }, "Google Calendar"), /* @__PURE__ */ React.createElement("div", { className: "panel agenda" }, selEvents.map((v, k) => {
    const from = isoDate(v.s) < selected ? "…" : clock24(v.s), to = isoDate(v.e - 1) > selected ? "…" : clock24(v.e);
    return /* @__PURE__ */ React.createElement("div", { key: k, className: !v.allDay && !v.free && v.s <= Date.now() && v.e > Date.now() ? "on" : void 0 }, /* @__PURE__ */ React.createElement("span", null, v.allDay ? "All day" : from + "–" + to), /* @__PURE__ */ React.createElement("span", { title: v.title }, v.title));
  }))), unread && /* @__PURE__ */ React.createElement("div", { className: "note-line" }, "Google Calendar is read from last month to ", GCAL_MONTHS, " months ahead."), g.on && (g.copy ? /* @__PURE__ */ React.createElement(GoogleFoot, { google: g, view: "calendar" }) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost wide", style: { marginTop: 14 }, disabled: g.busy, onClick: () => g.refresh("calendar") }, /* @__PURE__ */ React.createElement(Ico, { n: "calendar" }), g.busy ? "Waiting for Google…" : "Show Google Calendar here"), g.err && /* @__PURE__ */ React.createElement("div", { className: "note-line late", role: "alert" }, g.err)))));
}
function WeeklyReview({ items, todayISO, reviewedAt, daysSinceReview, reviewDay, onSetReviewDay, onComplete, onGoto, ai }) {
  const [done, setDone] = useState(() => {
    try {
      const s = JSON.parse(localStorage.getItem("gtd_review_v1"));
      return s && s.at === reviewedAt && Date.now() - s.t < 864e5 ? s.done : {};
    } catch {
      return {};
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("gtd_review_v1", JSON.stringify({ at: reviewedAt, t: Date.now(), done }));
    } catch {
    }
  }, [done]);
  const toggle = (k) => setDone((d) => ({ ...d, [k]: !d[k] }));
  const WD = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const inbox = (items.inbox || []).length;
  const nextC = (items.next || []).length;
  const someC = (items.someday || []).length;
  const waiting = items.waiting || [];
  const staleWait = waiting.filter((w) => waitDays(w, Date.now()) > 7).length;
  const projects = items.projects || [];
  const linkedActive = /* @__PURE__ */ new Set();
  ["next", "waiting"].forEach((l) => (items[l] || []).forEach((a) => {
    if (a.projectId) linkedActive.add(a.projectId);
  }));
  const stalled = projects.filter((p) => !linkedActive.has(p.id));
  let overdue = 0, upcoming = 0;
  DATED.forEach((l) => (items[l] || []).forEach((i) => {
    if (i.dueDate) {
      i.dueDate < todayISO ? overdue++ : upcoming++;
    }
  }));
  const phases = [
    { name: "1. Get clear", key: "clear", steps: [
      { k: "collect", label: "Collect loose papers & materials", hint: "Round up stray notes, receipts, cards — drop them in your Inbox." },
      { k: "inbox", label: "Sort your Inbox to zero", hint: "Decide what each item is and where it belongs — don't put anything back.", goto: "inbox", count: inbox, danger: inbox > 0, note: inbox === 0 ? "empty" : null },
      { k: "mind", label: "Empty your head", hint: "Capture any uncaptured commitments, ideas, or open loops." }
    ] },
    { name: "2. Get current", key: "current", steps: [
      { k: "next", label: "Review Next", hint: "Tick off completed ones; is each still the real next step?", goto: "next", count: nextC },
      { k: "cal", label: "Review Calendar — past & upcoming", hint: "Check last week for loose ends, the week ahead for commitments.", goto: "calendar", count: overdue + upcoming, danger: overdue > 0, note: overdue > 0 ? `${overdue} overdue` : null },
      { k: "waiting", label: "Review Waiting", hint: "Anyone to follow up on or nudge?", goto: "waiting", count: waiting.length, note: staleWait > 0 ? `${staleWait} over a week old` : null },
      { k: "projects", label: "Review Projects", hint: "Every active project needs a defined next action.", goto: "projects", count: projects.length, danger: stalled.length > 0, note: stalled.length > 0 ? `${stalled.length} stalled` : null },
      { k: "someday", label: "Review Someday", hint: "Anything ready to activate? Anything to let go?", goto: "someday", count: someC }
    ] },
    { name: "3. Get creative", key: "creative", steps: [
      { k: "creative", label: "Add new ideas & projects", hint: "What's possible now? Capture anything fresh that surfaced." }
    ] }
  ];
  const pomoWeek = pomoTally(items, isoDate((/* @__PURE__ */ new Date(todayISO + "T12:00")).getTime() - 6 * 864e5), todayISO);
  const facts = [
    `inbox: ${inbox}`,
    `next actions: ${nextC}`,
    `waiting: ${waiting.length} (${staleWait} over a week old)`,
    `projects: ${projects.length} (${stalled.length} stalled: ${stalled.map((p) => p.title).join("; ") || "none"})`,
    `someday: ${someC}`,
    `dated: ${overdue} overdue, ${upcoming} upcoming`,
    `weekly review: ${daysSinceReview === null ? "never run" : daysSinceReview + " days since the last one"}`,
    `pomodoros in the last 7 days: ${pomoWeek}`
  ].join("\n");
  const obsFor = (key) => (ai && ai.data && ai.data.observations || []).filter((o) => o.phase === key);
  const allSteps = phases.flatMap((p) => p.steps);
  const completed = allSteps.filter((s) => done[s.k]).length;
  const pct = Math.round(completed / allSteps.length * 100);
  const finish = () => {
    onComplete();
    setDone({});
  };
  const lastTxt = reviewedAt ? daysSinceReview === 0 ? "Last reviewed today." : `Last reviewed ${daysSinceReview} day${daysSinceReview === 1 ? "" : "s"} ago.` : "You haven't run a weekly review yet.";
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "note-line", style: { padding: "0 16px 12px", fontSize: 15 } }, /* @__PURE__ */ React.createElement("span", { style: daysSinceReview >= 7 || daysSinceReview === null ? { color: "var(--now)" } : void 0 }, lastTxt), " Walk through each step, then finish.", pomoWeek > 0 && ` ${pomoWeek} focused sessions in the last 7 days.`), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, padding: "0 16px 18px" } }, /* @__PURE__ */ React.createElement("div", { className: "bar" }, /* @__PURE__ */ React.createElement("i", { className: pct === 100 ? "full" : "", style: { width: pct + "%" } })), /* @__PURE__ */ React.createElement("div", { className: "meta" }, completed, "/", allSteps.length, " steps")), ai && (ai.active ? /* @__PURE__ */ React.createElement(
    AiOpsReview,
    {
      ops: ai.ops,
      results: ai.results,
      notes: ai.notes,
      busy: ai.busy,
      error: ai.error,
      applyLabel: "Apply",
      onApply: ai.onApply,
      onRetry: () => ai.onRun(facts),
      onCancel: ai.onClose
    }
  ) : /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(
    Choice,
    {
      icon: "spark",
      title: "Coach me through this review",
      onClick: () => ai.onRun(facts),
      disabled: !ai.online,
      sub: ai.online ? "Reads your lists and says what needs attention. Nothing changes without your OK." : "Offline. Claude needs a connection."
    }
  ))), /* @__PURE__ */ React.createElement("div", { className: "phases" }, phases.map((ph) => /* @__PURE__ */ React.createElement("section", { key: ph.name }, /* @__PURE__ */ React.createElement("h2", null, ph.name), obsFor(ph.key).map((o, k) => /* @__PURE__ */ React.createElement("div", { key: "obs" + k, className: "callout info", style: { marginBottom: 8 } }, o.text)), /* @__PURE__ */ React.createElement("div", { className: "panel" }, ph.steps.map((s) => {
    const on = !!done[s.k];
    return /* @__PURE__ */ React.createElement("div", { key: s.k, className: "row" + (on ? " done" : "") }, /* @__PURE__ */ React.createElement("button", { className: "tick" + (on ? " on" : ""), onClick: () => toggle(s.k), "aria-pressed": on, title: on ? "Mark not done" : "Mark done", "aria-label": (on ? "Mark not done: " : "Mark done: ") + s.label }, on && /* @__PURE__ */ React.createElement(Ico, { n: "done", s: 24 })), /* @__PURE__ */ React.createElement("div", { className: "row-main" }, /* @__PURE__ */ React.createElement("span", { className: "item-title" }, s.label), /* @__PURE__ */ React.createElement("span", { className: "meta" }, s.hint), s.note && /* @__PURE__ */ React.createElement("span", { className: "meta" + (s.danger ? " late" : "") }, s.note)), s.goto && /* @__PURE__ */ React.createElement("button", { onClick: () => onGoto(s.goto), title: "Open " + META[s.goto].label, "aria-label": "Open " + META[s.goto].label, className: "btn btn-ghost btn-sm", style: { alignSelf: "center" } }, s.count || 0, /* @__PURE__ */ React.createElement(Ico, { n: "chev", s: 14 })));
  }))))), /* @__PURE__ */ React.createElement("button", { onClick: finish, className: "btn wide " + (pct === 100 ? "btn-ok" : "btn-pri") }, pct === 100 ? "Finish weekly review" : "Finish anyway"), onSetReviewDay && /* @__PURE__ */ React.createElement("div", { className: "panel form", style: { marginTop: 18 } }, /* @__PURE__ */ React.createElement(Pick, { name: "Review day", value: reviewDay, onChange: (v) => onSetReviewDay(Number(v)), options: WD.map((d, i) => [i, d]) })), /* @__PURE__ */ React.createElement("div", { className: "note-line", style: { paddingTop: 0 } }, "You get a reminder from this day each week until the review is finished."));
}
function CompleteModal({ item, list, pname, ctxs, onConfirm, onClose }) {
  const rec = item.recurrence ? parseRecurrence(item.recurrence) : null;
  const rollDue = rec ? nextRecurrenceDate(item.recurrence, item.dueDate, isoDate(/* @__PURE__ */ new Date())) : "";
  const [phase, setPhase] = useState(pname && !rec ? "decide" : "simple");
  const [nextTitle, setNextTitle] = useState("");
  const [nextCtx, setNextCtx] = useState(item.context || "@anywhere");
  const [nextDue, setNextDue] = useState("");
  const [waitingFor, setWaitingFor] = useState("");
  const addNext = () => {
    if (nextTitle.trim()) onConfirm("next", { ...mk(nextTitle.trim()), projectId: item.projectId, context: nextCtx, dueDate: nextDue });
  };
  const addWait = () => {
    if (waitingFor.trim()) onConfirm("waiting", { waitingFor: waitingFor.trim() });
  };
  const back = () => setPhase("decide");
  if (phase === "simple") return /* @__PURE__ */ React.createElement(Sheet, { half: true, title: "Mark as done?", onClose }, /* @__PURE__ */ React.createElement("div", { className: "quote" }, item.title, rec && rollDue && /* @__PURE__ */ React.createElement("span", { className: "meta", style: { fontWeight: 400, marginTop: 6 } }, "Repeats (", rec.rule, ") · next due ", dayText(rollDue))), /* @__PURE__ */ React.createElement("button", { onClick: () => onConfirm("later", null), className: "btn btn-pri wide" }, "Done"));
  if (phase === "decide") return /* @__PURE__ */ React.createElement(Sheet, { title: "Done. What's next?", onClose }, /* @__PURE__ */ React.createElement("div", { className: "quote", style: { fontSize: 17, paddingBottom: 14 } }, item.title, /* @__PURE__ */ React.createElement("span", { className: "meta", style: { fontWeight: 400 } }, pname)), /* @__PURE__ */ React.createElement("div", { className: "panel" }, /* @__PURE__ */ React.createElement(Choice, { icon: "next", title: "Define the next action now", sub: "Keeps the project moving", onClick: () => setPhase("define") }), /* @__PURE__ */ React.createElement(Choice, { icon: "waiting", tone: "now", title: "Waiting for someone", sub: "The next step is theirs", onClick: () => setPhase("waiting") }), /* @__PURE__ */ React.createElement(Choice, { icon: "review", title: "Decide at the next weekly review", sub: "The project shows as stalled until then", onClick: () => onConfirm("later", null) }), /* @__PURE__ */ React.createElement(Choice, { icon: "someday", tone: "off", title: "Move to Someday/Maybe", sub: "Its other next actions are parked with it", onClick: () => onConfirm("someday", null) }), /* @__PURE__ */ React.createElement(Choice, { icon: "done", tone: "ok", title: "The project is complete", sub: "Close it: the outcome is achieved", onClick: () => onConfirm("close", null) })));
  if (phase === "define") return /* @__PURE__ */ React.createElement(Sheet, { title: "Next action", onClose, onBack: back, action: /* @__PURE__ */ React.createElement("button", { className: "gbtn pri", onClick: addNext, disabled: !nextTitle.trim() }, "Add") }, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: true,
      className: "in whole",
      value: nextTitle,
      onChange: (e) => setNextTitle(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter" && !e.nativeEvent.isComposing) addNext();
      },
      placeholder: "e.g. Gọi điện cho anh Sơn về tiến độ",
      "aria-label": "Next action"
    }
  )), /* @__PURE__ */ React.createElement(Pick, { name: "Context", value: nextCtx, onChange: setNextCtx, options: ctxs }), /* @__PURE__ */ React.createElement(DateFields, { due: nextDue, setDue: setNextDue })), /* @__PURE__ */ React.createElement("div", { className: "note-line", style: { paddingTop: 0 } }, "The very next physical, visible step for ", pname, "."));
  return /* @__PURE__ */ React.createElement(Sheet, { title: "Waiting for", onClose, onBack: back, action: /* @__PURE__ */ React.createElement("button", { className: "gbtn pri", onClick: addWait, disabled: !waitingFor.trim() }, "Add") }, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: true,
      className: "in whole",
      value: waitingFor,
      onChange: (e) => setWaitingFor(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter" && !e.nativeEvent.isComposing) addWait();
      },
      placeholder: "e.g. John's approval on the proposal",
      "aria-label": "What or who are you waiting for?"
    }
  ))), /* @__PURE__ */ React.createElement("div", { className: "note-line", style: { paddingTop: 0 } }, "What or who ", pname, " needs before it can move."));
}
const AI_REASON = {
  "no-such-item": "that item is gone",
  "no-such-list": "not a valid list",
  "no-such-project": "no such project",
  "empty-title": "empty title",
  "wrong-list": "only next actions can be focused",
  "noop": "already true",
  "unknown-op": "unsupported action",
  "bad-shape": "malformed",
  "too-many": "batch too long"
};
function AiOpsReview({ ops, results, notes, busy, error, onApply, onRetry, onCancel, applyLabel }) {
  const [off, setOff] = useState({});
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    setOff({});
  }, [ops]);
  useEffect(() => {
    if (!busy) {
      setSecs(0);
      return;
    }
    const t = setInterval(() => setSecs((n) => n + 1), 1e3);
    return () => clearInterval(t);
  }, [busy]);
  const rows = results || [];
  const chosen = rows.filter((r) => r.ok && !off[r.i]).map((r) => r.i);
  if (busy) return /* @__PURE__ */ React.createElement("div", { className: "callout info" }, /* @__PURE__ */ React.createElement("b", null, "Asking Claude… ", secs > 2 ? `${secs}s` : ""), secs > 20 && /* @__PURE__ */ React.createElement("div", null, "Longer than usual. It gives up at 60s — check DevTools → Network → “messages” if this repeats."), onCancel && /* @__PURE__ */ React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm", style: { marginTop: 8 } }, "Cancel"));
  if (error) return /* @__PURE__ */ React.createElement("div", { className: "callout red" }, error, /* @__PURE__ */ React.createElement("div", { className: "acts", style: { marginTop: 8 } }, onRetry && /* @__PURE__ */ React.createElement("button", { onClick: onRetry, className: "btn btn-pri btn-sm" }, "Try again"), onCancel && /* @__PURE__ */ React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm" }, "Dismiss")));
  if (!rows.length && !(notes || []).length) return null;
  return /* @__PURE__ */ React.createElement("div", { className: "callout info" }, (notes || []).map((n, k) => /* @__PURE__ */ React.createElement("div", { key: k, style: { marginBottom: 6 } }, n)), rows.map((r) => {
    const op = (ops || [])[r.i] || {};
    return /* @__PURE__ */ React.createElement("label", { key: r.i, style: { display: "flex", gap: 10, alignItems: "flex-start", padding: "7px 0", cursor: r.ok ? "pointer" : "default", opacity: r.ok ? 1 : 0.6 } }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "checkbox",
        disabled: !r.ok,
        checked: r.ok && !off[r.i],
        onChange: () => setOff((o) => ({ ...o, [r.i]: !o[r.i] })),
        style: { width: 20, height: 20, flexShrink: 0, accentColor: "var(--accent)" }
      }
    ), /* @__PURE__ */ React.createElement("span", { style: { flex: 1, minWidth: 0 } }, r.effect || op.op, !r.ok && /* @__PURE__ */ React.createElement("span", { className: "late" }, " — skipped: ", AI_REASON[r.reason] || r.reason), op.why && /* @__PURE__ */ React.createElement("span", { className: "meta" }, op.why), r.ok && r.clamped && r.clamped.length > 0 && /* @__PURE__ */ React.createElement("span", { className: "meta", style: { color: "var(--now)" } }, "ignored: ", r.clamped.join(", "))));
  }), /* @__PURE__ */ React.createElement("div", { className: "acts", style: { marginTop: 9 } }, rows.length ? /* @__PURE__ */ React.createElement("button", { onClick: () => onApply(chosen), disabled: !chosen.length, className: "btn btn-pri btn-sm", style: { flex: 1 } }, applyLabel || "Apply", " ", chosen.length ? `${chosen.length} of ${rows.length}` : "") : onRetry && /* @__PURE__ */ React.createElement("button", { onClick: onRetry, className: "btn btn-ghost btn-sm" }, "Ask again"), onCancel && /* @__PURE__ */ React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm" }, rows.length ? "Discard" : "Dismiss")));
}
const AiModal = ({ title, subtitle, ai }) => /* @__PURE__ */ React.createElement(Sheet, { title, onClose: ai.onClose }, subtitle && /* @__PURE__ */ React.createElement("div", { className: "quote", style: { fontSize: 17, paddingBottom: 14 } }, subtitle), /* @__PURE__ */ React.createElement(
  AiOpsReview,
  {
    ops: ai.ops,
    results: ai.results,
    notes: ai.notes,
    busy: ai.busy,
    error: ai.error,
    applyLabel: "Add",
    onApply: ai.onApply,
    onRetry: ai.onRun,
    onCancel: ai.onClose
  }
));
function useAgentSession(items, archive, pomo, authUid) {
  const readChat = () => {
    try {
      const m = JSON.parse(localStorage.getItem(Store.key(AGENT_LS)));
      return Array.isArray(m) ? m : [];
    } catch {
      return [];
    }
  };
  const [msgs, setMsgs] = useState(readChat);
  const [step, setStep] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [cost, setCost] = useState(0);
  const [proposal, setProposal] = useState(null);
  const [attached, setAttached] = useState([]);
  const abort = React.useRef(null);
  const keyRef = React.useRef(Store.key(AGENT_LS));
  useEffect(() => {
    const k = Store.key(AGENT_LS);
    if (keyRef.current !== k) {
      keyRef.current = k;
      if (abort.current) abort.current.abort();
      setMsgs(readChat());
      setProposal(null);
      setError("");
      setAttached([]);
    }
  }, [authUid]);
  useEffect(() => {
    const k = Store.key(AGENT_LS);
    if (keyRef.current !== k) return;
    try {
      localStorage.setItem(k, JSON.stringify(msgs.slice(-AGENT_KEEP)));
    } catch {
    }
  }, [msgs]);
  const send = async (q) => {
    if (abort.current) return;
    const history = [...msgs, { role: "user", content: q }];
    setMsgs(history);
    setError("");
    setProposal(null);
    setStep("");
    setBusy(true);
    const ctrl = new AbortController();
    abort.current = ctrl;
    const timerLine = pomo && pomo.phase === "work" ? `They are in a pomodoro on "${pomo.title}" with ${pomoClock(pomo.endsAt - Date.now())} left; keep it short and don't pull them off it.` : "No pomodoro is running.";
    const model = Ai.model();
    const r = await AiTasks.agent(items, archive, history, isoDate(/* @__PURE__ */ new Date()), timerLine, { model, attached, signal: ctrl.signal, onStep: setStep });
    abort.current = null;
    setBusy(false);
    setStep("");
    if (r.usage) setCost((c) => c + agentCost(r.usage, model));
    if (!r.ok) {
      if (r.code !== "cancelled") setError(r.msg);
      return;
    }
    const listed = r.ops.length ? "Proposed:\n" + applyAiOps(items, r.ops, { refs: r.refs, todayISO: isoDate(/* @__PURE__ */ new Date()) }).results.map((x, k) => `${k + 1}. ${x.effect || r.ops[k].op}`).join("\n") : "";
    if (r.text || listed) setMsgs((h) => [...h, { role: "assistant", content: [r.text, listed].filter(Boolean).join("\n\n") }]);
    if (r.ops.length) setProposal({ ops: r.ops, refs: r.refs });
  };
  const note = (text) => setMsgs((h) => {
    const k = h.map((m) => m.role).lastIndexOf("assistant");
    return k < 0 ? h : h.map((m, j) => j === k ? { ...m, content: m.content + "\n\n" + text } : m);
  });
  return {
    msgs,
    step,
    busy,
    error,
    cost,
    proposal,
    attached,
    send,
    setProposal,
    note,
    attach: (files) => setAttached((p) => attachAdd(p, files)),
    detach: () => setAttached([]),
    stop: () => {
      if (abort.current) abort.current.abort();
    },
    clear: () => {
      setMsgs([]);
      setProposal(null);
      setError("");
      setAttached([]);
    }
  };
}
function ModelSelect({ compact, value, onChange }) {
  return /* @__PURE__ */ React.createElement(
    "select",
    {
      value,
      onChange: (e) => onChange(e.target.value),
      className: "in in-sm",
      "aria-label": "Claude model",
      title: "Model for the agent and every AI task. Prices are USD per million tokens, in/out.",
      style: { width: "auto", maxWidth: "100%", fontSize: compact ? 12 : 14 }
    },
    AI_MODELS.map((m) => /* @__PURE__ */ React.createElement("option", { key: m.id, value: m.id }, compact ? m.name : `${m.name} · $${m.price.input}/$${m.price.output}`))
  );
}
function ChatView({ compact, agent, model, onModel, items, todayISO, onApply, onSaveContext }) {
  const { msgs, step, busy, error, cost, proposal } = agent;
  const [draft, setDraft] = useState("");
  const [ctxText, setCtxText] = useState(null);
  const foot = React.useRef(null);
  const input = React.useRef(null);
  const filePick = React.useRef(null);
  const dirPick = React.useRef(null);
  const started = msgs.length > 0;
  const canAttach = !compact && !window.AndroidWidget;
  const onPaste = (e) => {
    const imgs = Array.from(e.clipboardData.files || []).filter((f) => Object.values(ATTACH_IMAGE).includes(f.type));
    if (!imgs.length || !canAttach) return;
    e.preventDefault();
    agent.attach(imgs.map((f, k) => new File([f], `pasted-${Date.now()}-${k}.${f.type.split("/")[1]}`, { type: f.type })));
  };
  const onPick = (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    agent.attach(files);
  };
  useEffect(() => {
    if (started && foot.current) foot.current.scrollIntoView({ block: "end" });
  }, [msgs, busy, proposal, error]);
  useEffect(() => {
    const t = input.current;
    if (!t) return;
    t.style.height = "auto";
    t.style.height = Math.min(t.scrollHeight, compact ? 72 : 200) + "px";
  }, [draft]);
  const results = proposal ? applyAiOps(items, proposal.ops, { refs: proposal.refs, todayISO }).results : [];
  const submit = () => {
    const q = draft.trim();
    if (!q || busy) return;
    setDraft("");
    agent.send(q);
  };
  return /* @__PURE__ */ React.createElement("div", { className: "chat" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6, flexWrap: "wrap", marginBottom: compact ? 4 : 10 } }, /* @__PURE__ */ React.createElement(ModelSelect, { compact, value: model, onChange: onModel }), canAttach && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("input", { ref: filePick, type: "file", multiple: true, onChange: onPick, style: { display: "none" } }), /* @__PURE__ */ React.createElement("input", { ref: dirPick, type: "file", webkitdirectory: "", onChange: onPick, style: { display: "none" } }), /* @__PURE__ */ React.createElement("button", { onClick: () => filePick.current.click(), className: "btn btn-ghost btn-sm", title: "Let the agent read files" }, /* @__PURE__ */ React.createElement(Ico, { n: "clip", s: 16 }), "Files"), /* @__PURE__ */ React.createElement("button", { onClick: () => dirPick.current.click(), className: "btn btn-ghost btn-sm", title: "Let the agent read a folder. Hidden files are left out." }, /* @__PURE__ */ React.createElement(Ico, { n: "reference", s: 16 }), "Folder")), /* @__PURE__ */ React.createElement("button", { onClick: () => setCtxText(ctxText === null ? items.agentContext || "" : null), className: "btn btn-ghost btn-sm", title: "What it knows", "aria-label": "What it knows" }, /* @__PURE__ */ React.createElement(Ico, { n: "person", s: 16 }), !compact && "What it knows"), started && /* @__PURE__ */ React.createElement("button", { onClick: agent.clear, disabled: busy, className: "btn btn-ghost btn-sm" }, "New chat")), ctxText !== null && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 10 } }, /* @__PURE__ */ React.createElement(
    "textarea",
    {
      value: ctxText,
      onChange: (e) => setCtxText(e.target.value),
      rows: compact ? 3 : 5,
      className: "in",
      style: { resize: "vertical" },
      placeholder: "Who you are, what matters now, how you want it to help. Follows you to all your devices.",
      "aria-label": "What the agent knows about you"
    }
  ), /* @__PURE__ */ React.createElement("div", { className: "acts", style: { marginTop: 6 } }, /* @__PURE__ */ React.createElement("button", { onClick: () => {
    onSaveContext(ctxText);
    setCtxText(null);
  }, className: "btn btn-pri btn-sm" }, "Save"), /* @__PURE__ */ React.createElement("button", { onClick: () => setCtxText(null), className: "btn btn-ghost btn-sm" }, "Cancel"))), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minHeight: 0, overflowY: "auto", marginBottom: compact ? 5 : 12, display: "flex", flexDirection: "column", justifyContent: started ? "flex-start" : "flex-end" } }, !started && /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", fontSize: compact ? 15 : 24, fontWeight: 700, letterSpacing: "-.3px" } }, "What should we look at?"), msgs.map((m, k) => /* @__PURE__ */ React.createElement("div", { key: k, className: "say" + (m.role === "user" ? " me" : ""), style: compact ? { fontSize: 13, padding: "6px 11px", marginBottom: 5 } : void 0 }, m.content)), busy && /* @__PURE__ */ React.createElement("div", { className: "meta", style: { marginBottom: 8 } }, step ? `reading: ${step}…` : "thinking…"), error && /* @__PURE__ */ React.createElement("div", { className: "callout red" }, error), proposal && /* @__PURE__ */ React.createElement(
    AiOpsReview,
    {
      ops: proposal.ops,
      results,
      applyLabel: "Approve",
      onApply: (chosen) => {
        const res = onApply(proposal.ops.filter((_, i) => chosen.indexOf(i) >= 0), proposal.refs);
        const done = (res && res.results || []).filter((r) => r.ok).length;
        agent.note(`[Approved and applied ${done} of ${proposal.ops.length}: ${chosen.map((i) => i + 1).join(", ")}]`);
        agent.setProposal(null);
      },
      onCancel: () => {
        agent.note("[Discarded, nothing changed]");
        agent.setProposal(null);
      }
    }
  ), /* @__PURE__ */ React.createElement("div", { ref: foot })), agent.attached.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "meta", style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0, marginBottom: 6, fontSize: 13 } }, /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, agent.attached.length, " file", agent.attached.length === 1 ? "" : "s", ", ", attachSize(agent.attached.reduce((n, e) => n + e.size, 0)), ". The names and whatever it reads go to Anthropic."), /* @__PURE__ */ React.createElement("button", { onClick: agent.detach, disabled: busy, className: "btn btn-ghost btn-sm" }, "Remove")), /* @__PURE__ */ React.createElement("div", { className: "agent-box glass" }, /* @__PURE__ */ React.createElement(
    "textarea",
    {
      ref: input,
      autoFocus: !window.matchMedia("(pointer:coarse)").matches,
      rows: 1,
      value: draft,
      placeholder: canAttach ? "Ask, or tell it what to do… (paste a screenshot to show it)" : "Ask, or tell it what to do…",
      "aria-label": "Message to the agent",
      onChange: (e) => setDraft(e.target.value),
      onPaste,
      onKeyDown: (e) => {
        if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
          e.preventDefault();
          submit();
        }
      }
    }
  ), busy ? /* @__PURE__ */ React.createElement("button", { onClick: agent.stop, className: "gbtn", "aria-label": "Stop", style: { height: 38, minWidth: 38, padding: 0 } }, /* @__PURE__ */ React.createElement(Ico, { n: "stop" })) : /* @__PURE__ */ React.createElement("button", { onClick: submit, disabled: !draft.trim(), className: "gbtn pri", "aria-label": "Send", style: { height: 38, minWidth: 38, padding: 0 } }, /* @__PURE__ */ React.createElement(Ico, { n: "send" }))), !started && /* @__PURE__ */ React.createElement("div", { className: "meta", style: { flex: 1, minHeight: 0, overflow: "hidden", paddingTop: 14, textAlign: "center", lineHeight: 1.7 } }, !compact && /* @__PURE__ */ React.createElement(React.Fragment, null, "It reads your whole system and proposes changes. Nothing changes until you approve.", /* @__PURE__ */ React.createElement("br", null), "Try: “what should I do in the next hour?” · “turn my inbox into next actions” · “which projects haven't moved?”")), cost > 0 && /* @__PURE__ */ React.createElement("div", { className: "meta", style: { fontSize: 13, marginTop: compact ? 2 : 6, textAlign: "right" } }, "≈ $", cost.toFixed(3), " this session"));
}
function PromoteModal({ item, onConfirm, onClose }) {
  const [outcome, setOutcome] = useState("");
  const can = outcome.trim();
  const confirm = () => {
    if (can) onConfirm(can);
  };
  return /* @__PURE__ */ React.createElement(Sheet, { title: "Make into a project", onClose, action: /* @__PURE__ */ React.createElement("button", { className: "gbtn pri", onClick: confirm, disabled: !can }, "Create") }, /* @__PURE__ */ React.createElement("h2", null, "What does “done” look like?"), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: true,
      className: "in whole",
      value: outcome,
      onChange: (e) => setOutcome(e.target.value),
      onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && confirm(),
      placeholder: "e.g. Bathroom leak fully fixed",
      "aria-label": "Project outcome"
    }
  ))), /* @__PURE__ */ React.createElement("div", { className: "note-line", style: { paddingTop: 0 } }, "“", item.title, "” stays on as its first next action."));
}
function EditModal({ item, list, ctxs, projects, onConfirm, onClose }) {
  const [title, setTitle] = useState(item.title);
  const [projectId, setProjectId] = useState(item.projectId || "");
  const [context, setContext] = useState(item.context || "@anywhere");
  const [dueDate, setDueDate] = useState(item.dueDate || "");
  const [dueTime, setDueTime] = useState(item.dueTime || "");
  const [startDate, setStartDate] = useState(item.startDate || "");
  const [recurrence, setRecurrence] = useState(item.recurrence || "");
  const [waitingFor, setWaitingFor] = useState(item.waitingFor || "");
  const [energy, setEnergy] = useState(item.energy || "");
  const [time, setTime] = useState(item.time || "");
  const [note, setNote] = useState(item.note || "");
  const recTrim = recurrence.trim();
  const recParsed = recTrim ? parseRecurrence(recTrim) : null;
  const recInvalid = !!(recTrim && !recParsed);
  const can = title.trim() && !datesClash(startDate, dueDate) && !recInvalid;
  const showCtx = list === "next";
  const showWait = list === "waiting";
  const showProj = list === "next" || list === "waiting";
  const showDue = ["next", "projects", "waiting", "someday"].includes(list);
  const resolvePid = () => {
    if (projectId === "") return "";
    const hit = (projects || []).find((p) => String(p.id) === String(projectId));
    return hit ? hit.id : item.projectId;
  };
  const confirm = () => {
    if (can) onConfirm({ title: title.trim(), note: note.trim(), projectId: resolvePid(), context, dueDate, dueTime: dueDate ? dueTime : "", startDate, recurrence: recParsed ? recParsed.rule : "", waitingFor: waitingFor.trim(), energy, time });
  };
  return /* @__PURE__ */ React.createElement(Sheet, { title: "Edit " + (META[list]?.label || "item"), onClose, action: /* @__PURE__ */ React.createElement("button", { className: "gbtn pri", onClick: confirm, disabled: !can }, "Save") }, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: !window.matchMedia("(pointer:coarse)").matches,
      className: "in whole",
      style: { fontWeight: 600 },
      "aria-label": list === "projects" ? "Project outcome" : "Title",
      value: title,
      onChange: (e) => setTitle(e.target.value),
      onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && can && confirm()
    }
  )), /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("textarea", { className: "in whole", rows: list === "reference" ? 6 : 3, style: { resize: "vertical", borderRadius: 0 }, placeholder: "Note: details, links, what was agreed", "aria-label": "Note", value: note, onChange: (e) => setNote(e.target.value) }))), showWait && /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(Field, { name: "Waiting for whom?" }, /* @__PURE__ */ React.createElement("input", { className: "in", value: waitingFor, placeholder: "Person or source", onChange: (e) => setWaitingFor(e.target.value) }))), (showProj || showCtx) && /* @__PURE__ */ React.createElement("div", { className: "panel form" }, showProj && /* @__PURE__ */ React.createElement(Pick, { name: "Project", none: "None", value: projectId, onChange: setProjectId, options: [
    ...(projects || []).map((p) => [p.id, p.title]),
    ...projectId && !(projects || []).some((p) => String(p.id) === String(projectId)) ? [[projectId, "(current link)"]] : []
  ] }), showCtx && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Pick, { name: "Context", value: context, onChange: setContext, options: ctxs }), /* @__PURE__ */ React.createElement(Pick, { name: "Energy", none: "Not set", value: energy, onChange: setEnergy, options: ENERGIES }), /* @__PURE__ */ React.createElement(Pick, { name: "Time needed", none: "Not set", value: time, onChange: setTime, options: TIMES }))), showDue && /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(DateFields, { start: startDate, setStart: setStartDate, due: dueDate, setDue: setDueDate, time: dueTime, setTime: setDueTime }), /* @__PURE__ */ React.createElement(Field, { name: "Repeat", hint: recInvalid ? /* @__PURE__ */ React.createElement("span", { role: "alert", className: "late" }, "Unrecognized rule") : recParsed ? recParsed.rule : null }, /* @__PURE__ */ React.createElement("input", { className: "in", "aria-label": "Recurrence", value: recurrence, placeholder: "every weekday, every! 3 days", onChange: (e) => setRecurrence(e.target.value) }), recurrence && /* @__PURE__ */ React.createElement("button", { type: "button", className: "ibtn", onClick: () => setRecurrence(""), title: "Clear recurrence", "aria-label": "Clear recurrence", style: { minWidth: 32, minHeight: 32 } }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 16 })))));
}
function QuickAddSheet({ defaultList, ctxs, projects, items, onAdd, onClose }) {
  const [dest, setDest] = useState(LISTS.includes(defaultList) && defaultList !== "done" ? defaultList : "inbox");
  const [title, setTitle] = useState("");
  const [projectId, setProjectId] = useState("");
  const [context, setContext] = useState("@anywhere");
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("");
  const [startDate, setStartDate] = useState("");
  const [recurrence, setRecurrence] = useState("");
  const [waitingFor, setWaitingFor] = useState("");
  const [manual, setManual] = useState({ dueDate: false, dueTime: false, recurrence: false });
  const [dismissed, setDismissed] = useState(() => /* @__PURE__ */ new Set());
  const parsed = resolveSmartTitle(title, dismissed);
  const effTitle = parsed.match ? parsed.cleanTitle : title.trim();
  const effDue = manual.dueDate ? dueDate : parsed.dueDate || dueDate;
  const effTime = effDue ? manual.dueTime ? dueTime : parsed.dueTime || dueTime : "";
  const effRecRaw = manual.recurrence ? recurrence : parsed.recurrence || recurrence;
  const effRecP = effRecRaw.trim() ? parseRecurrence(effRecRaw) : null;
  const recInvalid = !!(recurrence.trim() && !parseRecurrence(recurrence.trim()));
  const can = !!effTitle && !datesClash(startDate, effDue) && !recInvalid;
  const submit = () => {
    if (!can) return;
    const linkable = dest === "next" || dest === "waiting";
    const linked = linkable ? linkByPrefix(effTitle, items) : { title: effTitle, projectId: "" };
    const picked = linkable && (projects || []).find((p) => String(p.id) === String(projectId));
    const item = {
      ...mk(linked.title),
      projectId: picked ? picked.id : linked.projectId,
      context: dest === "next" ? context : "@anywhere",
      dueDate: effDue,
      dueTime: effTime,
      startDate,
      waitingFor: dest === "waiting" ? waitingFor.trim() : "",
      recurrence: effRecP ? effRecP.rule : ""
    };
    onAdd(dest, item);
  };
  const destOptions = ["inbox", "next", "waiting", "projects", "someday", "reference"].map((l) => [l, META[l].label]);
  const showProj = dest === "next" || dest === "waiting";
  const showDates = dest !== "reference";
  return /* @__PURE__ */ React.createElement(Sheet, { title: "Quick add", onClose, action: /* @__PURE__ */ React.createElement("button", { className: "gbtn pri", onClick: submit, disabled: !can }, "Add") }, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow", style: { alignItems: "stretch" } }, /* @__PURE__ */ React.createElement(
    SmartTitleInput,
    {
      autoFocus: true,
      value: title,
      onChange: setTitle,
      dismissed,
      onDismiss: (k) => setDismissed((s) => {
        const n = new Set(s);
        n.add(k);
        return n;
      }),
      manual,
      onEnter: submit,
      placeholder: "Task title — try “tomorrow 3pm” or “every weekday”",
      ariaLabel: "Task title"
    }
  )), /* @__PURE__ */ React.createElement(Pick, { name: "List", value: dest, onChange: setDest, options: destOptions }), dest === "waiting" && /* @__PURE__ */ React.createElement(Field, { name: "From whom" }, /* @__PURE__ */ React.createElement("input", { className: "in", value: waitingFor, onChange: (e) => setWaitingFor(e.target.value), placeholder: "Person or source" }))), (showProj || dest === "next" || showDates) && /* @__PURE__ */ React.createElement("div", { className: "panel form" }, showProj && (projects || []).length > 0 && /* @__PURE__ */ React.createElement(Pick, { name: "Project", none: "None", value: projectId, onChange: setProjectId, options: projects.map((p) => [p.id, p.title]) }), dest === "next" && /* @__PURE__ */ React.createElement(Pick, { name: "Context", value: context, onChange: setContext, options: ctxs }), showDates && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
    DateFields,
    {
      start: startDate,
      setStart: setStartDate,
      due: dueDate,
      setDue: (v) => {
        setManual((m) => ({ ...m, dueDate: true }));
        setDueDate(v);
        if (!v) setDueTime("");
      },
      time: dueTime,
      setTime: (v) => {
        setManual((m) => ({ ...m, dueTime: true }));
        setDueTime(v);
      }
    }
  ), /* @__PURE__ */ React.createElement(Field, { name: "Repeat", hint: recInvalid ? /* @__PURE__ */ React.createElement("span", { role: "alert", className: "late" }, "Unrecognized rule") : recurrence.trim() && parseRecurrence(recurrence.trim()) ? parseRecurrence(recurrence.trim()).rule : null }, /* @__PURE__ */ React.createElement(
    "input",
    {
      className: "in",
      "aria-label": "Recurrence",
      value: recurrence,
      placeholder: "every weekday, every! 3 days",
      onChange: (e) => {
        setManual((m) => ({ ...m, recurrence: true }));
        setRecurrence(e.target.value);
      }
    }
  ), recurrence && /* @__PURE__ */ React.createElement("button", { type: "button", className: "ibtn", onClick: () => {
    setManual((m) => ({ ...m, recurrence: true }));
    setRecurrence("");
  }, title: "Clear recurrence", "aria-label": "Clear recurrence", style: { minWidth: 32, minHeight: 32 } }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 16 }))))));
}
function ShortcutsSheet({ onClose }) {
  const rows = [
    [["q"], "Quick add task"],
    [["/"], "Focus search"],
    [["?"], "Show or hide keyboard shortcuts"],
    [["Ctrl", "Z"], "Undo last change"],
    [["Esc"], "Close open sheet"]
  ];
  const navRows = [
    [["g", "t"], "Go to Today"],
    [["g", "i"], "Go to Inbox"],
    [["g", "n"], "Go to Next"],
    [["g", "c"], "Go to Calendar"],
    [["g", "p"], "Go to Projects"],
    [["g", "w"], "Go to Waiting"],
    [["g", "s"], "Go to Someday"],
    [["g", "d"], "Go to Done"]
  ];
  const renderRow = ([keys, desc], idx) => /* @__PURE__ */ React.createElement("div", { className: "frow", key: idx }, /* @__PURE__ */ React.createElement("span", null, desc), /* @__PURE__ */ React.createElement("span", { className: "kbd-group" }, keys.map((k, j) => /* @__PURE__ */ React.createElement(React.Fragment, { key: j }, j > 0 && /* @__PURE__ */ React.createElement("span", { className: "meta" }, keys[0] === "Ctrl" ? "+" : "then"), /* @__PURE__ */ React.createElement("kbd", { className: "kbd" }, k)))));
  return /* @__PURE__ */ React.createElement(Sheet, { title: "Keyboard shortcuts", onClose }, /* @__PURE__ */ React.createElement("h2", null, "Actions"), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, rows.map(renderRow)), /* @__PURE__ */ React.createElement("h2", null, "Navigation"), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, navRows.map(renderRow)));
}
function InboxFocus({ item, total, rest, onProcess, onSkip, onPick, onEdit, onSort }) {
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "panel", style: { padding: "22px 18px 18px", marginBottom: 26 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" } }, /* @__PURE__ */ React.createElement("span", { className: "meta" }, total, " to sort · captured ", fmtDate(item.created)), onEdit && /* @__PURE__ */ React.createElement("button", { onClick: onEdit, title: "Fix the wording", "aria-label": "Edit this item", className: "ibtn" }, /* @__PURE__ */ React.createElement(Ico, { n: "edit", s: 18 }))), /* @__PURE__ */ React.createElement("div", { className: "quote", style: { textAlign: "left", fontSize: 22, padding: "10px 0 24px" } }, item.title), /* @__PURE__ */ React.createElement("button", { onClick: onProcess, className: "btn btn-pri wide" }, "Sort this"), onSkip && /* @__PURE__ */ React.createElement("button", { onClick: onSkip, className: "btn btn-ghost wide", style: { marginTop: 8 }, title: "It stays in the Inbox; the next one comes up" }, "Not now, show the next one")), onSort && /* @__PURE__ */ React.createElement("div", { className: "panel", style: { marginBottom: 26 } }, /* @__PURE__ */ React.createElement(Choice, { icon: "spark", title: "Sort them all with the Agent", sub: "It proposes, you approve", onClick: onSort })), rest && rest.length > 0 && /* @__PURE__ */ React.createElement(Fold, { title: "Also in the Inbox", count: rest.length, start: rest.length < 8 }, rest.slice().reverse().map((i) => /* @__PURE__ */ React.createElement("button", { key: i.id, className: "row choice", onClick: () => onPick(i), title: "Bring this one up" }, /* @__PURE__ */ React.createElement("span", { className: "row-main item-title" }, i.title)))));
}
function ProcessModal({ item, ctxs, projects, ai, onMove, onMoveAsProject, onTrash, onClose }) {
  const [title, setTitle] = useState(item.title);
  const kept = title.trim() || item.title;
  const [naProj, setNaProj] = useState("");
  const [naEnergy, setNaEnergy] = useState("");
  const [naTime, setNaTime] = useState("");
  const [due, setDue] = useState("");
  const [from, setFrom] = useState("");
  const [phase, setPhase] = useState("main");
  const [firstType, setFirstType] = useState("next");
  const [naTitle, setNaTitle] = useState("");
  const [naCtx, setNaCtx] = useState("@anywhere");
  const [naDue, setNaDue] = useState("");
  const [naDueTime, setNaDueTime] = useState("");
  const [naStart, setNaStart] = useState("");
  const [waitTxt, setWaitTxt] = useState("");
  const [secsLeft, setSecsLeft] = useState(120);
  useEffect(() => {
    if (phase !== "doit") return;
    setSecsLeft(120);
    const id = setInterval(() => setSecsLeft((s) => Math.max(0, s - 1)), 1e3);
    return () => clearInterval(id);
  }, [phase]);
  const back = () => setPhase("main");
  const open = (to, first) => {
    setNaTitle(first);
    setNaCtx("@anywhere");
    setNaDue("");
    setNaDueTime("");
    setNaStart("");
    setPhase(to);
  };
  const dates = /* @__PURE__ */ React.createElement(DateFields, { start: naStart, setStart: setNaStart, due: naDue, setDue: setNaDue, time: naDueTime, setTime: setNaDueTime });
  if (phase === "doit") {
    const over = secsLeft === 0;
    return /* @__PURE__ */ React.createElement(Sheet, { half: true, title: "Do it now", onClose: back, onBack: back }, /* @__PURE__ */ React.createElement("div", { className: "quote", style: { paddingBottom: 6 } }, item.title), /* @__PURE__ */ React.createElement("div", { role: "timer", style: { textAlign: "center", fontSize: 64, fontWeight: 700, letterSpacing: "-2px", color: over ? "var(--red)" : secsLeft <= 30 ? "var(--now)" : "var(--ink)", fontVariantNumeric: "tabular-nums" } }, Math.floor(secsLeft / 60), ":", String(secsLeft % 60).padStart(2, "0")), /* @__PURE__ */ React.createElement("div", { className: "meta", style: { textAlign: "center", marginBottom: 20 } }, over ? "Time's up. Did you finish?" : "Two minutes, then back to the Inbox"), /* @__PURE__ */ React.createElement("button", { onClick: () => onMove("done", { doneAt: ts() }), className: "btn btn-pri wide", style: { marginBottom: 8 } }, "Done"), /* @__PURE__ */ React.createElement("button", { onClick: back, className: "btn btn-ghost wide" }, "It takes longer. Defer it instead"));
  }
  if (phase === "next") {
    const can = naTitle.trim() && !datesClash(naStart, naDue);
    const proj = (projects || []).find((p) => String(p.id) === naProj);
    const confirm = () => {
      if (can) onMove("next", { title: naTitle.trim(), projectId: proj ? proj.id : "", context: naCtx, energy: naEnergy, time: naTime, dueDate: naDue, dueTime: naDue ? naDueTime : "", startDate: naStart });
    };
    return /* @__PURE__ */ React.createElement(Sheet, { title: "Define the next action", onClose, onBack: back }, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        autoFocus: true,
        className: "in whole",
        value: naTitle,
        onChange: (e) => setNaTitle(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && can && confirm(),
        placeholder: "What is the very next physical action?",
        "aria-label": "Next action"
      }
    ))), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, (projects || []).length > 0 && /* @__PURE__ */ React.createElement(Pick, { name: "Project", none: "None", value: naProj, onChange: setNaProj, options: projects.map((p) => [p.id, p.title]) }), /* @__PURE__ */ React.createElement(Pick, { name: "Context", value: naCtx, onChange: setNaCtx, options: ctxs }), /* @__PURE__ */ React.createElement(Pick, { name: "Energy needed", none: "Not set", value: naEnergy, onChange: setNaEnergy, options: ENERGIES }), /* @__PURE__ */ React.createElement(Pick, { name: "Time needed", none: "Not set", value: naTime, onChange: setNaTime, options: TIMES })), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, dates), /* @__PURE__ */ React.createElement("button", { onClick: confirm, disabled: !can, className: "btn btn-pri wide" }, "Add to Next Actions"));
  }
  if (phase === "project") {
    const canConfirm = firstType === "next" ? naTitle.trim() && !datesClash(naStart, naDue) : waitTxt.trim();
    const confirm = () => {
      if (!canConfirm) return;
      const first = firstType === "next" ? { type: "next", title: naTitle.trim(), context: naCtx, dueDate: naDue, dueTime: naDue ? naDueTime : "", startDate: naStart } : { type: "waiting", waitingFor: waitTxt.trim() };
      onMoveAsProject({ title: kept, dueDate: due }, first);
    };
    return /* @__PURE__ */ React.createElement(Sheet, { title: "New project", onClose, onBack: back }, /* @__PURE__ */ React.createElement("h2", null, "What does done look like?"), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("input", { className: "in whole", value: title, onChange: (e) => setTitle(e.target.value), "aria-label": "Outcome" }))), /* @__PURE__ */ React.createElement("h2", null, "What moves it first?"), /* @__PURE__ */ React.createElement("div", { className: "seg", style: { marginBottom: 12 } }, [["next", "Next action"], ["waiting", "Waiting for"]].map(([v, t]) => /* @__PURE__ */ React.createElement("button", { key: v, className: firstType === v ? "on" : "", "aria-pressed": firstType === v, onClick: () => setFirstType(v) }, t))), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, firstType === "next" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        autoFocus: true,
        className: "in whole",
        value: naTitle,
        onChange: (e) => setNaTitle(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && confirm(),
        placeholder: "What is the very next physical action?",
        "aria-label": "First next action"
      }
    )), /* @__PURE__ */ React.createElement(Pick, { name: "Context", value: naCtx, onChange: setNaCtx, options: ctxs }), dates) : /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        autoFocus: true,
        className: "in whole",
        value: waitTxt,
        onChange: (e) => setWaitTxt(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && confirm(),
        placeholder: "Waiting for whom or what?",
        "aria-label": "Waiting for whom or what?"
      }
    ))), /* @__PURE__ */ React.createElement("button", { onClick: confirm, disabled: !canConfirm, className: "btn btn-pri wide" }, "Create project"));
  }
  if (phase === "waiting") return /* @__PURE__ */ React.createElement(Sheet, { title: "Waiting for", onClose, onBack: back }, /* @__PURE__ */ React.createElement("div", { className: "quote", style: { fontSize: 17, paddingBottom: 14 } }, kept), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(Field, { name: "From whom" }, /* @__PURE__ */ React.createElement("input", { autoFocus: true, className: "in", value: from, onChange: (e) => setFrom(e.target.value), placeholder: "Person or source" })), /* @__PURE__ */ React.createElement(Field, { name: "Follow up by" }, /* @__PURE__ */ React.createElement("input", { className: "in", type: "date", value: due, onChange: (e) => setDue(e.target.value) }))), /* @__PURE__ */ React.createElement("button", { onClick: () => onMove("waiting", { title: kept, waitingFor: from.trim(), dueDate: due }), className: "btn btn-pri wide" }, "Add to Waiting"));
  return /* @__PURE__ */ React.createElement(Sheet, { title: "Clarify this item", onClose }, /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("input", { className: "in whole", style: { fontWeight: 600 }, value: title, onChange: (e) => setTitle(e.target.value), "aria-label": "Wording", title: "Reword it here if the capture was rough" }))), ai && (ai.active ? /* @__PURE__ */ React.createElement(
    AiOpsReview,
    {
      ops: ai.ops,
      results: ai.results,
      notes: ai.notes,
      busy: ai.busy,
      error: ai.error,
      applyLabel: "Apply",
      onApply: ai.onApply,
      onRetry: ai.onRun,
      onCancel: ai.onClose
    }
  ) : /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(
    Choice,
    {
      icon: "spark",
      title: "Ask Claude to clarify this",
      onClick: ai.onRun,
      disabled: !ai.online,
      sub: ai.online ? "Suggests where it belongs. You approve before anything changes." : "Offline. Claude needs a connection."
    }
  ))), /* @__PURE__ */ React.createElement("h2", null, "It needs doing"), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(Choice, { icon: "bolt", tone: "ok", title: "Do it now", sub: "Under two minutes, with a timer", onClick: () => setPhase("doit") }), /* @__PURE__ */ React.createElement(Choice, { icon: "next", title: "Next Action", sub: "One step, and you do it", onClick: () => open("next", kept) }), /* @__PURE__ */ React.createElement(Choice, { icon: "projects", title: "Project", sub: "It takes more than one step", onClick: () => open("project", "") }), /* @__PURE__ */ React.createElement(Choice, { icon: "waiting", tone: "now", title: "Waiting For", sub: "Someone else does it", onClick: () => setPhase("waiting") })), /* @__PURE__ */ React.createElement("h2", null, "Nothing to do"), /* @__PURE__ */ React.createElement("div", { className: "panel" }, /* @__PURE__ */ React.createElement(Choice, { icon: "someday", tone: "off", title: "Someday/Maybe", sub: "Revisit when the time is right", onClick: () => onMove("someday", { title: kept }) }), /* @__PURE__ */ React.createElement(Choice, { icon: "reference", tone: "off", title: "Reference", sub: "Keep it to look up later", onClick: () => onMove("reference", { title: kept }) }), /* @__PURE__ */ React.createElement(Choice, { icon: "trash", tone: "red", title: "Trash", sub: "Not needed", onClick: onTrash })));
}
function PomoSettings({ config, onChange }) {
  const [draft, setDraft] = useState({});
  const fields = [["work", "Pomodoro", "minutes"], ["short", "Short break", "minutes"], ["long", "Long break", "minutes"], ["every", "Long break after", "sessions"]];
  const save = (k) => {
    if (draft[k] == null) return;
    if (draft[k] !== "") onChange(pomoSettings({ ...config, [k]: draft[k] }));
    setDraft((d) => ({ ...d, [k]: null }));
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "panel" }, fields.map(([k, label, unit]) => /* @__PURE__ */ React.createElement(Field, { key: k, name: label }, /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "number",
      min: POMO_LIMITS[k][0],
      max: POMO_LIMITS[k][1],
      className: "in",
      style: { flex: "0 0 56px" },
      "aria-label": label + ", " + unit,
      value: draft[k] != null ? draft[k] : config[k],
      onChange: (e) => setDraft({ ...draft, [k]: e.target.value }),
      onBlur: () => save(k),
      onKeyDown: (e) => {
        if (e.key === "Enter") e.target.blur();
      }
    }
  ), /* @__PURE__ */ React.createElement("span", { className: "meta", style: { flex: "0 0 62px" } }, unit))), /* @__PURE__ */ React.createElement(Field, { name: "No long break in office hours", hint: "Mon–Fri 8:00–11:30, 13:00–17:00" }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", role: "switch", className: "sw", checked: !!config.atWork, onChange: (e) => onChange(pomoSettings({ ...config, atWork: e.target.checked })) }))), /* @__PURE__ */ React.createElement("div", { className: "note-line form" }, "Syncs to your other devices. A session already running keeps its length."));
}
const SOLID_LS = "gtd_solid_v1";
const applySolid = () => document.documentElement.classList.toggle("solid", localStorage.getItem(SOLID_LS) === "1");
try {
  applySolid();
} catch {
}
function LookSettings() {
  const [solid, setSolid] = useState(() => document.documentElement.classList.contains("solid"));
  const set = (on) => {
    try {
      on ? localStorage.setItem(SOLID_LS, "1") : localStorage.removeItem(SOLID_LS);
    } catch {
    }
    applySolid();
    setSolid(on);
  };
  return /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(Field, { name: "Reduce transparency", hint: "Solid bars on this device: easier to read, and smoother on a slow phone" }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", role: "switch", className: "sw", checked: solid, onChange: (e) => set(e.target.checked) })));
}
function AccountSettings({ account }) {
  const prof = account.session && account.session.profile || {};
  const email = account.session && account.session.user && account.session.user.email || "";
  const [displayName, setDisplayName] = useState(prof.displayName || "");
  const [bio, setBio] = useState(prof.bio || "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  useEffect(() => {
    setDisplayName(prof.displayName || "");
    setBio(prof.bio || "");
  }, [prof.displayName, prof.bio]);
  const save = async () => {
    const dn = displayName.trim();
    if (!dn) {
      setErr("Display name is required.");
      return;
    }
    setBusy(true);
    setErr("");
    setMsg("");
    try {
      await Feed.upsertProfile({ displayName: dn, bio: bio.trim() });
      setMsg("Profile saved.");
    } catch (e) {
      setErr(e && e.message || "Could not save profile.");
    } finally {
      setBusy(false);
    }
  };
  const syncText = account.syncing ? "Syncing…" : account.failed ? "Sync failed" : account.lastSynced ? `Last synced ${relTime(account.lastSynced)}` : "Connected";
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, "Account"), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, email, /* @__PURE__ */ React.createElement("small", null, prof.handle ? `@${prof.handle}` : "No handle set")), /* @__PURE__ */ React.createElement("button", { onClick: account.onSignOut, className: "btn btn-red btn-sm" }, "Sign out")), /* @__PURE__ */ React.createElement(Field, { name: "Display name" }, /* @__PURE__ */ React.createElement("input", { className: "in", value: displayName, onChange: (e) => setDisplayName(e.target.value), placeholder: "Your name", "aria-label": "Display name" })), /* @__PURE__ */ React.createElement(Field, { name: "Bio" }, /* @__PURE__ */ React.createElement("input", { className: "in", value: bio, onChange: (e) => setBio(e.target.value), placeholder: "Optional short bio", "aria-label": "Bio" })), /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, err ? /* @__PURE__ */ React.createElement("span", { className: "late", role: "alert" }, err) : msg ? /* @__PURE__ */ React.createElement("small", { role: "status" }, msg) : /* @__PURE__ */ React.createElement("small", null, "Shown on your training profile and feed posts")), /* @__PURE__ */ React.createElement("button", { onClick: save, disabled: busy || !displayName.trim(), className: "btn btn-pri btn-sm" }, busy ? "Saving…" : "Save"))), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "Account cloud sync", /* @__PURE__ */ React.createElement("small", { className: account.failed ? "late" : void 0 }, syncText)), /* @__PURE__ */ React.createElement("button", { onClick: account.onSyncNow, disabled: account.syncing, className: "btn btn-ghost btn-sm" }, account.syncing ? "Syncing…" : "Sync now"))));
}
function DataModal({ account, counts, archiveCount, pomoConfig, onPomoConfig, contexts, onAddContext, onDelContext, onExport, onImport, cloud, gAuth, gdrive, google, view, ai, onClose }) {
  const total = LISTS.reduce((n, l) => n + (counts[l] || 0), 0);
  const [newCtx, setNewCtx] = useState("");
  const fireAddCtx = () => {
    if (newCtx.trim()) {
      onAddContext(newCtx);
      setNewCtx("");
    }
  };
  const [key, setKey] = useState(""), [keyWarn, setKeyWarn] = useState("");
  const a = ai || {};
  const saveKey = () => {
    const v = key.trim();
    if (!v) return;
    setKeyWarn(v.startsWith("sk-ant-") ? "" : "That doesn't look like an Anthropic key, saving it anyway.");
    a.onSave && a.onSave(v);
    setKey("");
  };
  const c = cloud || {};
  return /* @__PURE__ */ React.createElement(Sheet, { title: "Settings", onClose }, account && /* @__PURE__ */ React.createElement(AccountSettings, { account }), /* @__PURE__ */ React.createElement("h2", null, "Cloud sync"), !c.configured ? /* @__PURE__ */ React.createElement("div", { className: "callout" }, "Not set up yet. Register a free Azure app, paste its ", /* @__PURE__ */ React.createElement("strong", null, "client ID"), " into ", /* @__PURE__ */ React.createElement("code", null, "MS_CLIENT_ID"), " in ", /* @__PURE__ */ React.createElement("code", null, "adapters.js"), ", then reload. See the README → “Cloud sync (OneDrive)”.") : !c.account ? /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement(Choice, { icon: "cloud", title: "Connect OneDrive", sub: "Sign in with your Microsoft account. Syncs every device, no server.", onClick: c.onConnect })) : /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "OneDrive", /* @__PURE__ */ React.createElement("small", { style: { wordBreak: "break-all" } }, c.account.username || "Connected")), /* @__PURE__ */ React.createElement("button", { onClick: c.onSyncNow, disabled: c.syncing, className: "btn btn-ghost btn-sm" }, c.syncing ? "Syncing…" : "Sync now")), /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, c.syncing ? /* @__PURE__ */ React.createElement("small", null, "Syncing…") : c.failed ? /* @__PURE__ */ React.createElement("small", { className: "late" }, "The last sync failed", c.lastSynced ? `, last good one ${relTime(c.lastSynced)}` : "", ". If Sync now fails too, sign in again.") : /* @__PURE__ */ React.createElement("small", null, c.lastSynced ? `Last synced ${relTime(c.lastSynced)}` : "Not synced yet")), c.failed && !c.syncing && /* @__PURE__ */ React.createElement("button", { onClick: c.onConnect, className: "btn btn-pri btn-sm" }, "Sign in again"), /* @__PURE__ */ React.createElement("button", { onClick: c.onDisconnect, className: "btn btn-red btn-sm" }, "Disconnect"))), /* @__PURE__ */ React.createElement(GoogleSettings, { google, gAuth, gdrive, view }), /* @__PURE__ */ React.createElement("h2", null, "Look"), /* @__PURE__ */ React.createElement(LookSettings, null), /* @__PURE__ */ React.createElement("h2", null, "Pomodoro"), /* @__PURE__ */ React.createElement(PomoSettings, { config: pomoConfig, onChange: onPomoConfig }), /* @__PURE__ */ React.createElement("h2", null, "Contexts"), /* @__PURE__ */ React.createElement("div", { className: "panel", style: { padding: "14px 16px" } }, /* @__PURE__ */ React.createElement("div", { className: "acts", style: { marginBottom: 12 } }, (contexts || []).map((c2) => /* @__PURE__ */ React.createElement("span", { key: c2, className: "chip", style: { display: "inline-flex", alignItems: "center", gap: 4, cursor: "default", paddingRight: c2 === "@anywhere" ? void 0 : 4 } }, c2, c2 !== "@anywhere" && /* @__PURE__ */ React.createElement("button", { onClick: () => onDelContext(c2), title: `Remove ${c2}`, "aria-label": `Remove ${c2}`, className: "ibtn", style: { minWidth: 32, minHeight: 32 } }, /* @__PURE__ */ React.createElement(Ico, { n: "x", s: 15 }))))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(
    "input",
    {
      className: "in",
      style: { flex: 1, minWidth: 0, background: "var(--fill)" },
      value: newCtx,
      placeholder: "@new-context",
      "aria-label": "New context",
      onChange: (e) => setNewCtx(e.target.value),
      onKeyDown: (e) => e.key === "Enter" && fireAddCtx()
    }
  ), /* @__PURE__ */ React.createElement("button", { onClick: fireAddCtx, className: "btn btn-ghost" }, "Add"))), /* @__PURE__ */ React.createElement("div", { className: "note-line form" }, "Contexts live in your data and sync everywhere. Removing one doesn't touch existing items."), /* @__PURE__ */ React.createElement("h2", null, "Claude"), !a.hasKey ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "panel", style: { padding: "14px 16px" } }, /* @__PURE__ */ React.createElement("div", { className: "meta", style: { marginBottom: 10 } }, "An Anthropic API key turns on Clarify, project breakdowns, the weekly review coach and the Agent. Without one the app works as it does now."), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(
    "input",
    {
      className: "in",
      style: { flex: 1, minWidth: 0, background: "var(--fill)" },
      type: "password",
      value: key,
      "aria-label": "Anthropic API key",
      autoComplete: "off",
      spellCheck: false,
      placeholder: "sk-ant-…",
      onChange: (e) => setKey(e.target.value),
      onKeyDown: (e) => e.key === "Enter" && saveKey()
    }
  ), /* @__PURE__ */ React.createElement("button", { onClick: saveKey, className: "btn btn-ghost" }, "Save"))), keyWarn && /* @__PURE__ */ React.createElement("div", { className: "note-line", style: { color: "var(--now)" } }, keyWarn), /* @__PURE__ */ React.createElement("div", { className: "note-line form" }, "Get one at console.anthropic.com. Each device needs its own: the key is never synced.")) : /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "Key saved", /* @__PURE__ */ React.createElement("small", { style: { wordBreak: "break-all" } }, a.masked)), /* @__PURE__ */ React.createElement("button", { onClick: a.onTest, disabled: a.test === "…", className: "btn btn-ghost btn-sm" }, a.test === "…" ? "Testing…" : "Test key"), /* @__PURE__ */ React.createElement("button", { onClick: a.onClear, className: "btn btn-red btn-sm" }, "Remove")), /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "Model", !a.online && /* @__PURE__ */ React.createElement("small", null, "offline")), /* @__PURE__ */ React.createElement(ModelSelect, { value: a.model, onChange: a.onModel })), a.test && a.test !== "…" && /* @__PURE__ */ React.createElement("div", { className: "frow", role: "status" }, /* @__PURE__ */ React.createElement("span", { style: { color: a.test.ok ? "var(--ok)" : "var(--red)" } }, a.test.ok ? "The key works." : a.test.msg))), /* @__PURE__ */ React.createElement("div", { className: "callout" }, "The key is stored unencrypted in this device's browser storage. It is never synced to OneDrive and never written into a backup file, but any script running on this page could read it. Use a key with a ", /* @__PURE__ */ React.createElement("strong", null, "spend limit"), " set in the Anthropic Console, and revoke it if you lose the device."), /* @__PURE__ */ React.createElement("h2", null, "Backup"), window.AndroidWidget ? /* @__PURE__ */ React.createElement("div", { className: "note-line form", style: { paddingTop: 0 } }, "Backup files can't be saved or opened inside the Android app. Use the desktop app or a browser; OneDrive already holds this phone's data.") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "panel" }, /* @__PURE__ */ React.createElement(Choice, { icon: "down2", title: "Save backup file", sub: "Downloads gtd-backup-….json (uses the share sheet on phones)", onClick: onExport }), /* @__PURE__ */ React.createElement(Choice, { icon: "plus", tone: "ok", title: "Import and merge", sub: "Adds the file's items to this device. Nothing is duplicated.", onClick: () => onImport("merge") }), /* @__PURE__ */ React.createElement(Choice, { icon: "review", tone: "red", title: "Import and replace", sub: "Discards what's here and loads the file exactly", onClick: () => onImport("replace") })), /* @__PURE__ */ React.createElement("div", { className: "note-line form" }, total, " item", total !== 1 ? "s" : "", " on this device", archiveCount ? `, and ${archiveCount} archived` : "", ".")), /* @__PURE__ */ React.createElement(ApkLink, null), /* @__PURE__ */ React.createElement(UpdateCheck, null));
}
function ApkLink() {
  const [there, setThere] = useState(false);
  useEffect(() => {
    if (window.AndroidWidget || !/Android/i.test(navigator.userAgent)) return;
    fetch("cadence.apk", { method: "HEAD", cache: "no-store" }).then((r) => setThere(r.ok)).catch(() => {
    });
  }, []);
  if (!there) return null;
  return /* @__PURE__ */ React.createElement("div", { className: "form" }, /* @__PURE__ */ React.createElement("a", { className: "btn btn-ghost wide", href: "cadence.apk", download: true, style: { textDecoration: "none" } }, "Download the Android app"), /* @__PURE__ */ React.createElement("div", { className: "note-line" }, "Adds the home-screen widget and alarms that ring with the screen off. Android will ask you to allow installs from this browser. The app starts empty: connect the same OneDrive there to bring your data over."));
}
function UpdateCheck() {
  const [msg, setMsg] = useState("");
  const check = async () => {
    setMsg("Checking…");
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      await reg.update();
      setMsg(reg.installing || reg.waiting ? "A new version is downloading. The refresh prompt follows." : "This is the latest version.");
    } catch {
      setMsg("Couldn't check. Are you offline?");
    }
  };
  return /* @__PURE__ */ React.createElement("div", { className: "panel" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement("span", null, "Cadence ", APP_VERSION, /* @__PURE__ */ React.createElement("small", { role: "status" }, msg)), /* @__PURE__ */ React.createElement("button", { onClick: check, disabled: msg === "Checking…", className: "btn btn-ghost btn-sm" }, "Check for updates")));
}
function EmptyState({ list, ctx }) {
  const [title, sub] = {
    inbox: ["Inbox zero", "Everything's captured and sorted."],
    next: ["No next actions", "Sort your Inbox to find some."],
    projects: ["No projects yet", "Add outcomes that need more than one step."],
    waiting: ["Nothing waiting", "Track what you've handed to others."],
    someday: ["Nothing for someday", "Capture ideas to come back to."],
    reference: ["No reference material", "Keep things here that need no action."],
    done: ["Nothing completed yet", "Mark items done and they appear here."]
  }[list];
  return /* @__PURE__ */ React.createElement("div", { className: "empty" }, /* @__PURE__ */ React.createElement(Ico, { n: list, s: 44 }), /* @__PURE__ */ React.createElement("b", null, title), list === "next" && ctx !== "all" ? `No actions in ${ctx}.` : sub);
}
const AUTH_ERRORS = {
  invalid_email: "Please enter a valid email address.",
  invalid_password: "Password must be 6–128 characters.",
  email_taken: "An account with this email already exists.",
  invalid_credentials: "Incorrect email or password.",
  invalid_handle: "Handle must be 3–24 lowercase letters, numbers, or underscores.",
  handle_taken: "That @handle is already taken.",
  invalid_display_name: "Please enter a display name."
};
const authErrMsg = (e) => {
  const code = e && e.data && e.data.error;
  if (code && AUTH_ERRORS[code]) return AUTH_ERRORS[code];
  return e && e.message || "Something went wrong. Please try again.";
};
function AuthGate() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) return;
    setBusy(true);
    setError("");
    try {
      if (mode === "signup") await Auth.signup(email.trim(), password, displayName.trim());
      else await Auth.login(email.trim(), password);
    } catch (err) {
      setError(authErrMsg(err));
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ React.createElement("div", { className: "auth-page" }, /* @__PURE__ */ React.createElement("form", { className: "auth-card", onSubmit: submit, "aria-label": "Sign in to Cadence" }, /* @__PURE__ */ React.createElement("div", { className: "auth-brand" }, /* @__PURE__ */ React.createElement("h1", null, "Cadence"), /* @__PURE__ */ React.createElement("p", null, mode === "login" ? "Sign in to your workspace" : "Create your Cadence account")), /* @__PURE__ */ React.createElement("div", { className: "seg", role: "group", "aria-label": "Authentication mode" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: mode === "login" ? "on" : "", "aria-pressed": mode === "login", onClick: () => {
    setMode("login");
    setError("");
  } }, "Sign In"), /* @__PURE__ */ React.createElement("button", { type: "button", className: mode === "signup" ? "on" : "", "aria-pressed": mode === "signup", onClick: () => {
    setMode("signup");
    setError("");
  } }, "Sign Up")), /* @__PURE__ */ React.createElement("div", { className: "panel" }, mode === "signup" && /* @__PURE__ */ React.createElement(Field, { name: "Name" }, /* @__PURE__ */ React.createElement("input", { className: "in", type: "text", autoComplete: "name", value: displayName, onChange: (e) => setDisplayName(e.target.value), placeholder: "Your name", "aria-label": "Display name" })), /* @__PURE__ */ React.createElement(Field, { name: "Email" }, /* @__PURE__ */ React.createElement("input", { className: "in", type: "email", required: true, autoFocus: true, autoComplete: "email", value: email, onChange: (e) => setEmail(e.target.value), placeholder: "you@example.com", "aria-label": "Email" })), /* @__PURE__ */ React.createElement(Field, { name: "Password" }, /* @__PURE__ */ React.createElement("input", { className: "in", type: "password", required: true, autoComplete: mode === "signup" ? "new-password" : "current-password", value: password, onChange: (e) => setPassword(e.target.value), placeholder: mode === "signup" ? "At least 6 characters" : "Password", "aria-label": "Password" }))), error && /* @__PURE__ */ React.createElement("div", { className: "callout red", role: "alert", style: { marginBottom: 0 } }, error), /* @__PURE__ */ React.createElement("button", { type: "submit", className: "btn btn-pri wide", disabled: busy || !email.trim() || !password }, busy ? "Please wait…" : mode === "login" ? "Sign In" : "Create Account")));
}
function ProfileOnboarding({ session, onSignOut }) {
  const [displayName, setDisplayName] = useState(session && session.profile && session.profile.displayName || "");
  const [handle, setHandle] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const cleaned = handle.trim().toLowerCase().replace(/^@/, "");
  const validHandle = /^[a-z0-9_]{3,24}$/.test(cleaned);
  const submit = async (e) => {
    e.preventDefault();
    if (!displayName.trim()) {
      setError("Please enter a display name.");
      return;
    }
    if (!validHandle) {
      setError(AUTH_ERRORS.invalid_handle);
      return;
    }
    setBusy(true);
    setError("");
    try {
      await Feed.upsertProfile({ handle: cleaned, displayName: displayName.trim() });
    } catch (err) {
      setError(authErrMsg(err));
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ React.createElement("div", { className: "auth-page" }, /* @__PURE__ */ React.createElement("form", { className: "auth-card", onSubmit: submit, "aria-label": "Set up your athlete profile" }, /* @__PURE__ */ React.createElement("div", { className: "auth-brand" }, /* @__PURE__ */ React.createElement("h1", null, "Set up your profile"), /* @__PURE__ */ React.createElement("p", null, "Choose your display name and unique @handle for the training feed.")), /* @__PURE__ */ React.createElement("div", { className: "panel" }, /* @__PURE__ */ React.createElement(Field, { name: "Display name" }, /* @__PURE__ */ React.createElement("input", { className: "in", autoFocus: true, required: true, value: displayName, onChange: (e) => setDisplayName(e.target.value), placeholder: "Alex Rivera", "aria-label": "Display name" })), /* @__PURE__ */ React.createElement(Field, { name: "@handle", hint: "3–24 lowercase letters, numbers, or _" }, /* @__PURE__ */ React.createElement("input", { className: "in", required: true, value: handle, onChange: (e) => setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "")), placeholder: "alex_lifts", "aria-label": "Handle" }))), error && /* @__PURE__ */ React.createElement("div", { className: "callout red", role: "alert", style: { marginBottom: 0 } }, error), /* @__PURE__ */ React.createElement("button", { type: "submit", className: "btn btn-pri wide", disabled: busy || !displayName.trim() || !validHandle }, busy ? "Saving…" : "Continue"), /* @__PURE__ */ React.createElement("div", { className: "auth-foot" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "link", onClick: onSignOut }, "Sign out"))));
}
const initialsOf = (name) => {
  const parts = String(name || "?").trim().split(/\s+/).filter(Boolean);
  return (parts.length >= 2 ? parts[0][0] + parts[1][0] : (parts[0] || "?").slice(0, 2)).toUpperCase();
};
const fmtVol = (v) => Math.round(v).toLocaleString("en-US");
function ShareWorkoutSheet({ item, priorLog, onSaveLocal, onClose }) {
  const visKey = Store.key("gtd_feed_vis");
  const [visibility, setVisibility] = useState(() => {
    try {
      const v = localStorage.getItem(visKey);
      return ["public", "followers", "private"].includes(v) ? v : "followers";
    } catch {
      return "followers";
    }
  });
  const [caption, setCaption] = useState("");
  const [busy, setBusy] = useState(false);
  const [savedLocal, setSavedLocal] = useState(false);
  const [error, setError] = useState("");
  const stats = React.useMemo(() => workoutStats(item.workout), [item]);
  const prs = React.useMemo(() => workoutPRs(item.workout, priorLog), [item, priorLog]);
  const title = item.title.replace(/^🏋️\s*/, "");
  const pickVis = (v) => {
    setVisibility(v);
    try {
      localStorage.setItem(visKey, v);
    } catch {
    }
  };
  const closeSafely = () => {
    if (!savedLocal) onSaveLocal(item);
    onClose();
  };
  const confirm = async () => {
    setBusy(true);
    setError("");
    if (!savedLocal) {
      onSaveLocal(item);
      setSavedLocal(true);
    }
    if (visibility === "private") {
      setBusy(false);
      onClose();
      return;
    }
    try {
      await Feed.publishWorkout({
        clientItemId: String(item.id),
        title: item.title,
        caption: caption.trim(),
        visibility,
        doneAt: item.doneAt,
        durationMin: stats.totalMinutes,
        totalVolume: stats.totalVolume,
        totalSets: stats.totalSets,
        prCount: prs.length,
        workout: item.workout,
        prs
      });
      setBusy(false);
      onClose();
    } catch (err) {
      setBusy(false);
      setError(err && err.message ? `Saved to your private log, but couldn't publish: ${err.message}` : "Saved to your private log, but couldn't publish while offline.");
    }
  };
  return /* @__PURE__ */ React.createElement(Sheet, { title: "Share workout", onClose: closeSafely }, /* @__PURE__ */ React.createElement("div", { className: "panel", style: { padding: "14px 16px", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { className: "feed-title", style: { marginBottom: 10 } }, /* @__PURE__ */ React.createElement(Ico, { n: WORKOUT_KINDS[workoutKind(item)][0], s: 20 }), title), /* @__PURE__ */ React.createElement("div", { className: "feed-stats" }, stats.totalMinutes > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Duration"), /* @__PURE__ */ React.createElement("b", null, stats.totalMinutes, " min")), stats.totalVolume > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Volume"), /* @__PURE__ */ React.createElement("b", null, fmtVol(stats.totalVolume), " ", WORKOUT_UNIT)), stats.totalKm > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Distance"), /* @__PURE__ */ React.createElement("b", null, stats.totalKm, " km")), stats.totalSets > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Sets"), /* @__PURE__ */ React.createElement("b", null, stats.totalSets)), prs.length > 0 && /* @__PURE__ */ React.createElement(Tag, { tone: "now" }, /* @__PURE__ */ React.createElement(Ico, { n: "trophy", s: 13 }), " ", prs.length, " PR", prs.length === 1 ? "" : "s")), prs.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 } }, prs.map((p, k) => /* @__PURE__ */ React.createElement(Tag, { key: k, tone: "now" }, "PR · ", p.exercise, " (", p.type === "weight" ? `${p.value} ${WORKOUT_UNIT}` : p.type === "e1rm" ? `e1RM ${p.value} ${WORKOUT_UNIT}` : `${p.value} reps`, ")")))), /* @__PURE__ */ React.createElement("div", { className: "panel form" }, /* @__PURE__ */ React.createElement("div", { className: "frow" }, /* @__PURE__ */ React.createElement(
    "textarea",
    {
      className: "in whole",
      rows: 2,
      style: { resize: "vertical" },
      value: caption,
      onChange: (e) => setCaption(e.target.value),
      placeholder: "How did it feel?",
      "aria-label": "Workout caption"
    }
  ))), /* @__PURE__ */ React.createElement("h2", null, "Visibility"), /* @__PURE__ */ React.createElement("div", { className: "vis-pills", role: "group", "aria-label": "Post visibility", style: { marginBottom: 16 } }, [["public", "Public"], ["followers", "Followers"], ["private", "Private"]].map(([v, label]) => /* @__PURE__ */ React.createElement("button", { type: "button", key: v, className: visibility === v ? "on" : "", "aria-pressed": visibility === v, onClick: () => pickVis(v) }, label))), error && /* @__PURE__ */ React.createElement("div", { className: "callout red", role: "alert" }, error), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-pri wide", disabled: busy, onClick: confirm }, busy ? "Sharing…" : visibility === "private" ? "Save privately" : "Save & Share"));
}
const bestSetText = (sets) => {
  if (!Array.isArray(sets) || !sets.length) return "";
  if (sets[0] && sets[0].min != null) return sets.map(workoutSetText).join(", ");
  let best = sets[0], score = -1;
  for (const s of sets) {
    const w = workoutNum(s.w), r = workoutNum(s.r);
    const cur = w > 0 ? w * 1e3 + r : r;
    if (cur > score) {
      score = cur;
      best = s;
    }
  }
  return best ? `${sets.length}× · best ${workoutSetText(best)}` : "";
};
function FeedPostCard({ post, currentUserId, onOpenProfile, onSavePlan, onUpdated, onDeleted }) {
  const [expanded, setExpanded] = useState(false);
  const [kudoed, setKudoed] = useState(!!post.kudoedByMe);
  const [kudosCount, setKudosCount] = useState(Number(post.kudosCount || 0));
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState(null);
  const [commentsCount, setCommentsCount] = useState(Number(post.commentsCount || 0));
  const [cmtDraft, setCmtDraft] = useState("");
  const [cmtBusy, setCmtBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    setKudoed(!!post.kudoedByMe);
    setKudosCount(Number(post.kudosCount || 0));
    setCommentsCount(Number(post.commentsCount || 0));
  }, [post.id, post.kudoedByMe, post.kudosCount, post.commentsCount]);
  const isMine = currentUserId && post.userId === currentUserId;
  const author = post.author || {};
  const title = String(post.title || "Workout").replace(/^🏋️\s*/, "");
  const stats = workoutStats(post.workout, post.durationMin);
  const duration = Number(post.durationMin || 0) || stats.totalMinutes;
  const volume = Number(post.totalVolume || 0) || stats.totalVolume;
  const totalSets = Number(post.totalSets || 0) || stats.totalSets;
  const prs = Array.isArray(post.prs) ? post.prs : [];
  const prCount = Number(post.prCount || 0) || prs.length;
  const prSet = new Set(prs.map((p) => String(p && p.exercise || "").trim().toLowerCase()));
  const exercises = post.workout && Array.isArray(post.workout.ex) ? post.workout.ex : [];
  const kindIcon = WORKOUT_KINDS[workoutKind({ workout: post.workout })][0];
  const when = relTime(new Date(post.doneAt || post.createdAt).getTime());
  const toggleKudo = async () => {
    const prevK = kudoed, prevC = kudosCount;
    setKudoed(!prevK);
    setKudosCount(Math.max(0, prevC + (prevK ? -1 : 1)));
    try {
      const res = await Feed.toggleKudo(post.id);
      if (res) {
        setKudoed(!!res.kudoed);
        setKudosCount(Number(res.kudosCount || 0));
      }
    } catch {
      setKudoed(prevK);
      setKudosCount(prevC);
    }
  };
  const toggleComments = async () => {
    const next = !showComments;
    setShowComments(next);
    if (next && comments === null) {
      try {
        const res = await Feed.listComments(post.id);
        setComments(res && res.comments || []);
      } catch {
        setComments([]);
      }
    }
  };
  const submitComment = async (e) => {
    e.preventDefault();
    const body = cmtDraft.trim();
    if (!body || cmtBusy) return;
    setCmtBusy(true);
    try {
      const res = await Feed.addComment(post.id, body);
      if (res && res.comment) {
        setComments((list) => [...list || [], res.comment]);
        setCommentsCount((n) => n + 1);
      }
      setCmtDraft("");
    } catch {
    } finally {
      setCmtBusy(false);
    }
  };
  const removeComment = async (id) => {
    try {
      await Feed.deleteComment(id);
      setComments((list) => (list || []).filter((c) => c.id !== id));
      setCommentsCount((n) => Math.max(0, n - 1));
    } catch {
    }
  };
  const switchVis = async (nextVis) => {
    setMenuOpen(false);
    try {
      const res = await Feed.updateVisibility(post.id, nextVis);
      if (onUpdated && res && res.post) onUpdated(res.post);
    } catch {
    }
  };
  const deletePost = async () => {
    setMenuOpen(false);
    try {
      await Feed.deletePost(post.id);
      if (onDeleted) onDeleted(post.id);
    } catch {
    }
  };
  const savePlan = () => {
    if (onSavePlan) onSavePlan(post);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };
  return /* @__PURE__ */ React.createElement("article", { className: "panel feed-card" }, /* @__PURE__ */ React.createElement("div", { className: "feed-head" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "feed-who", onClick: () => author.handle && onOpenProfile && onOpenProfile(author.handle), disabled: !author.handle }, /* @__PURE__ */ React.createElement("span", { className: "avatar", "aria-hidden": "true" }, initialsOf(author.displayName || author.handle)), /* @__PURE__ */ React.createElement("span", { className: "feed-who-t" }, /* @__PURE__ */ React.createElement("b", null, author.displayName || "Athlete"), /* @__PURE__ */ React.createElement("small", null, author.handle ? `@${author.handle}` : "", author.handle && when ? " · " : "", when))), /* @__PURE__ */ React.createElement(Tag, null, post.visibility === "public" ? "Public" : post.visibility === "private" ? "Private" : "Followers"), isMine && /* @__PURE__ */ React.createElement("div", { style: { position: "relative" } }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "ibtn", "aria-label": "Post options", "aria-expanded": menuOpen, onClick: () => setMenuOpen((o) => !o) }, /* @__PURE__ */ React.createElement(Ico, { n: "more" })), menuOpen && /* @__PURE__ */ React.createElement("div", { className: "menu glass", style: { position: "absolute", right: 0, top: 44, zIndex: 50 } }, post.visibility !== "public" && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => switchVis("public") }, /* @__PURE__ */ React.createElement(Ico, { n: "globe", s: 18 }), "Make Public"), post.visibility !== "followers" && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => switchVis("followers") }, /* @__PURE__ */ React.createElement(Ico, { n: "feed", s: 18 }), "Make Followers-only"), post.visibility !== "private" && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => switchVis("private") }, /* @__PURE__ */ React.createElement(Ico, { n: "lock", s: 18 }), "Make Private"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "late", onClick: deletePost }, /* @__PURE__ */ React.createElement(Ico, { n: "trash", s: 18 }), "Delete post")))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "feed-title" }, /* @__PURE__ */ React.createElement(Ico, { n: kindIcon, s: 18 }), title), post.caption && /* @__PURE__ */ React.createElement("div", { className: "feed-cap", style: { marginTop: 4 } }, post.caption)), /* @__PURE__ */ React.createElement("div", { className: "feed-stats" }, duration > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Duration"), /* @__PURE__ */ React.createElement("b", null, duration, " min")), volume > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Volume"), /* @__PURE__ */ React.createElement("b", null, fmtVol(volume), " ", WORKOUT_UNIT)), stats.totalKm > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Distance"), /* @__PURE__ */ React.createElement("b", null, stats.totalKm, " km")), totalSets > 0 && /* @__PURE__ */ React.createElement("div", { className: "feed-stat" }, /* @__PURE__ */ React.createElement("small", null, "Sets"), /* @__PURE__ */ React.createElement("b", null, totalSets)), prCount > 0 && /* @__PURE__ */ React.createElement(Tag, { tone: "now" }, /* @__PURE__ */ React.createElement(Ico, { n: "trophy", s: 13 }), " ", prCount, " PR", prCount === 1 ? "" : "s")), /* @__PURE__ */ React.createElement("div", { className: "feed-ex" }, !expanded ? /* @__PURE__ */ React.createElement(React.Fragment, null, exercises.slice(0, 3).map((e, k) => /* @__PURE__ */ React.createElement("div", { key: k, className: "feed-ex-row" }, /* @__PURE__ */ React.createElement("span", { className: "feed-ex-name" }, /* @__PURE__ */ React.createElement("span", null, e.n), prSet.has(e.n.trim().toLowerCase()) && /* @__PURE__ */ React.createElement(Tag, { tone: "now" }, "PR")), /* @__PURE__ */ React.createElement("span", { className: "feed-ex-sets" }, bestSetText(e.sets)))), (exercises.length > 3 || exercises.some((e) => e.sets.length > 1)) && /* @__PURE__ */ React.createElement("button", { type: "button", className: "link", style: { alignSelf: "flex-start", minHeight: 32, fontSize: 14 }, onClick: () => setExpanded(true) }, exercises.length > 3 ? `Show all ${exercises.length} exercises` : "Show all sets")) : /* @__PURE__ */ React.createElement(React.Fragment, null, exercises.map((e, k) => /* @__PURE__ */ React.createElement("div", { key: k, className: "feed-ex-all" }, /* @__PURE__ */ React.createElement("div", { className: "feed-ex-name" }, /* @__PURE__ */ React.createElement("span", null, e.n), prSet.has(e.n.trim().toLowerCase()) && /* @__PURE__ */ React.createElement(Tag, { tone: "now" }, "PR")), /* @__PURE__ */ React.createElement("div", { className: "meta" }, e.sets.map(workoutSetText).join(", ")))), /* @__PURE__ */ React.createElement("button", { type: "button", className: "link", style: { alignSelf: "flex-start", minHeight: 32, fontSize: 14 }, onClick: () => setExpanded(false) }, "Show less"))), /* @__PURE__ */ React.createElement("div", { className: "feed-acts" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "feed-act" + (kudoed ? " on" : ""), "aria-pressed": kudoed, onClick: toggleKudo }, /* @__PURE__ */ React.createElement(Ico, { n: "heart", s: 16, fill: kudoed }), /* @__PURE__ */ React.createElement("span", null, "Kudos", kudosCount > 0 ? ` ${kudosCount}` : "")), /* @__PURE__ */ React.createElement("button", { type: "button", className: "feed-act", "aria-expanded": showComments, onClick: toggleComments }, /* @__PURE__ */ React.createElement(Ico, { n: "comment", s: 16 }), /* @__PURE__ */ React.createElement("span", null, "Comments", commentsCount > 0 ? ` ${commentsCount}` : "")), /* @__PURE__ */ React.createElement("button", { type: "button", className: "feed-act push" + (saved ? " saved" : ""), onClick: savePlan }, /* @__PURE__ */ React.createElement(Ico, { n: saved ? "check" : "bookmark", s: 16 }), /* @__PURE__ */ React.createElement("span", null, saved ? "Saved!" : "Save as Plan"))), showComments && /* @__PURE__ */ React.createElement("div", { className: "feed-comments" }, comments === null ? /* @__PURE__ */ React.createElement("div", { className: "meta" }, "Loading comments…") : comments.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "meta" }, "No comments yet.") : comments.map((c) => /* @__PURE__ */ React.createElement("div", { key: c.id, className: "feed-cmt" }, /* @__PURE__ */ React.createElement("div", { className: "feed-cmt-body" }, /* @__PURE__ */ React.createElement("b", null, c.author && c.author.displayName || "Athlete"), /* @__PURE__ */ React.createElement("span", null, c.body), /* @__PURE__ */ React.createElement("span", { className: "meta", style: { display: "inline", marginLeft: 6, fontSize: 12 } }, relTime(new Date(c.createdAt).getTime()))), (c.userId === currentUserId || isMine) && /* @__PURE__ */ React.createElement("button", { type: "button", className: "ibtn", style: { minWidth: 32, minHeight: 32 }, "aria-label": "Delete comment", onClick: () => removeComment(c.id) }, /* @__PURE__ */ React.createElement(Ico, { n: "trash", s: 15 })))), /* @__PURE__ */ React.createElement("form", { className: "feed-cmt-form", onSubmit: submitComment }, /* @__PURE__ */ React.createElement("input", { className: "in in-sm", value: cmtDraft, onChange: (e) => setCmtDraft(e.target.value), placeholder: "Write a comment…", "aria-label": "Write a comment" }), /* @__PURE__ */ React.createElement("button", { type: "submit", className: "btn btn-pri btn-sm", disabled: cmtBusy || !cmtDraft.trim() }, "Post"))));
}
function AthleteSearchSheet({ currentUserId, onOpenProfile, onClose }) {
  const [q, setQ] = useState("");
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  useEffect(() => {
    let active = true;
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await Feed.searchProfiles(q);
        if (active) setProfiles(res && res.profiles || []);
      } catch {
        if (active) setProfiles([]);
      } finally {
        if (active) setLoading(false);
      }
    }, q ? 180 : 0);
    return () => {
      active = false;
      clearTimeout(t);
    };
  }, [q]);
  const toggleFollow = async (p) => {
    setBusyId(p.userId);
    try {
      if (p.isFollowing) await Feed.unfollow(p.userId);
      else await Feed.follow(p.userId);
      setProfiles((list) => list.map((x) => x.userId === p.userId ? { ...x, isFollowing: !p.isFollowing } : x));
      Feed._emit();
    } catch {
    } finally {
      setBusyId("");
    }
  };
  return /* @__PURE__ */ React.createElement(Sheet, { title: "Find athletes", onClose }, /* @__PURE__ */ React.createElement("input", { type: "search", autoFocus: true, className: "in find", value: q, onChange: (e) => setQ(e.target.value), placeholder: "Search by name or @handle…", "aria-label": "Search athletes" }), loading ? /* @__PURE__ */ React.createElement("div", { className: "meta", style: { padding: "12px 4px" } }, "Searching…") : profiles.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "meta", style: { padding: "12px 4px" } }, "No athletes found.") : /* @__PURE__ */ React.createElement("div", { className: "panel" }, profiles.map((p) => /* @__PURE__ */ React.createElement("div", { key: p.userId, className: "row", style: { alignItems: "center", padding: "8px 14px" } }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "feed-who", onClick: () => p.handle && onOpenProfile(p.handle), disabled: !p.handle }, /* @__PURE__ */ React.createElement("span", { className: "avatar", "aria-hidden": "true" }, initialsOf(p.displayName || p.handle)), /* @__PURE__ */ React.createElement("span", { className: "feed-who-t" }, /* @__PURE__ */ React.createElement("b", null, p.displayName), /* @__PURE__ */ React.createElement("small", null, p.handle ? `@${p.handle} · ` : "", p.workoutCount, " workout", p.workoutCount === 1 ? "" : "s"))), p.userId !== currentUserId && /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-sm " + (p.isFollowing ? "btn-ghost" : "btn-pri"), disabled: busyId === p.userId, onClick: () => toggleFollow(p) }, p.isFollowing ? "Following" : "Follow")))));
}
function AthleteProfileSheet({ handle, currentUserId, onSavePlan, onOpenProfile, onClose }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyFollow, setBusyFollow] = useState(false);
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await Feed.getProfile(handle);
      setData(res);
    } catch (e) {
      setError(e && e.message || "Could not load profile.");
    } finally {
      setLoading(false);
    }
  }, [handle]);
  useEffect(() => {
    load();
  }, [load]);
  const toggleFollow = async () => {
    if (!data || !data.profile) return;
    setBusyFollow(true);
    try {
      if (data.isFollowing) await Feed.unfollow(data.profile.userId);
      else await Feed.follow(data.profile.userId);
      setData((d) => d ? {
        ...d,
        isFollowing: !d.isFollowing,
        stats: { ...d.stats, followers: Math.max(0, (d.stats.followers || 0) + (d.isFollowing ? -1 : 1)) }
      } : d);
      Feed._emit();
    } catch {
    } finally {
      setBusyFollow(false);
    }
  };
  const prof = data && data.profile;
  const stats = data && data.stats || { workouts: 0, totalVolume: 0, followers: 0, following: 0 };
  const posts = data ? feedClean(data.posts) : [];
  return /* @__PURE__ */ React.createElement(Sheet, { title: prof ? prof.displayName : `@${handle}`, onClose }, loading ? /* @__PURE__ */ React.createElement("div", { className: "meta" }, "Loading profile…") : error ? /* @__PURE__ */ React.createElement("div", { className: "callout red", role: "alert" }, error) : prof && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "prof-head" }, /* @__PURE__ */ React.createElement("span", { className: "avatar lg", "aria-hidden": "true" }, initialsOf(prof.displayName || prof.handle)), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 18, fontWeight: 700 } }, prof.displayName), prof.handle && /* @__PURE__ */ React.createElement("div", { className: "meta" }, "@", prof.handle), prof.bio && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, marginTop: 4 } }, prof.bio)), prof.userId !== currentUserId && /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-sm " + (data.isFollowing ? "btn-ghost" : "btn-pri"), disabled: busyFollow, onClick: toggleFollow }, data.isFollowing ? "Following" : "Follow")), /* @__PURE__ */ React.createElement("div", { className: "prof-stats" }, /* @__PURE__ */ React.createElement("div", { className: "prof-stat" }, /* @__PURE__ */ React.createElement("b", null, stats.workouts), /* @__PURE__ */ React.createElement("small", null, "Workouts")), /* @__PURE__ */ React.createElement("div", { className: "prof-stat" }, /* @__PURE__ */ React.createElement("b", null, fmtVol(stats.totalVolume)), /* @__PURE__ */ React.createElement("small", null, WORKOUT_UNIT)), /* @__PURE__ */ React.createElement("div", { className: "prof-stat" }, /* @__PURE__ */ React.createElement("b", null, stats.followers), /* @__PURE__ */ React.createElement("small", null, "Followers")), /* @__PURE__ */ React.createElement("div", { className: "prof-stat" }, /* @__PURE__ */ React.createElement("b", null, stats.following), /* @__PURE__ */ React.createElement("small", null, "Following"))), /* @__PURE__ */ React.createElement("h2", null, "Recent workouts"), posts.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "meta", style: { padding: "0 16px" } }, "No visible workouts yet.") : /* @__PURE__ */ React.createElement("div", { className: "feed-list" }, posts.map((p) => /* @__PURE__ */ React.createElement(
    FeedPostCard,
    {
      key: p.id,
      post: p,
      currentUserId,
      onOpenProfile,
      onSavePlan,
      onUpdated: (up) => setData((d) => d ? { ...d, posts: d.posts.map((x) => x.id === up.id ? up : x) } : d),
      onDeleted: (id) => setData((d) => d ? { ...d, posts: d.posts.filter((x) => x.id !== id) } : d)
    }
  )))));
}
function FeedView({ currentUserId, onSavePlan }) {
  const [tab, setTab] = useState("following");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileHandle, setProfileHandle] = useState("");
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await Feed.listFeed({ tab });
      setPosts(feedClean(res && res.posts));
    } catch (e) {
      setError(e && e.message || "Could not load training feed.");
    } finally {
      setLoading(false);
    }
  }, [tab]);
  useEffect(() => {
    load();
  }, [load]);
  useEffect(() => {
    const onFeed = () => load();
    window.addEventListener("gtd:feed", onFeed);
    return () => window.removeEventListener("gtd:feed", onFeed);
  }, [load]);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "feed-bar" }, /* @__PURE__ */ React.createElement(Seg, { label: "Feed tab", value: tab, onChange: setTab, options: [["following", "Following"], ["discover", "Discover"]] }), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: () => setSearchOpen(true) }, /* @__PURE__ */ React.createElement(Ico, { n: "search", s: 16 }), "Find athletes")), error && /* @__PURE__ */ React.createElement("div", { className: "callout red", role: "alert" }, error), loading && posts.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "empty" }, /* @__PURE__ */ React.createElement(Ico, { n: "feed", s: 44 }), /* @__PURE__ */ React.createElement("b", null, "Loading feed…")) : posts.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "empty" }, /* @__PURE__ */ React.createElement(Ico, { n: "feed", s: 44 }), /* @__PURE__ */ React.createElement("b", null, tab === "following" ? "Your training feed is quiet" : "No public workouts yet"), /* @__PURE__ */ React.createElement("div", null, tab === "following" ? "Finish a workout or follow other athletes to see their sessions here." : "Public workouts from athletes will appear here."), tab === "following" && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "center", gap: 8, marginTop: 16 } }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-pri btn-sm", onClick: () => setSearchOpen(true) }, "Find athletes"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: () => setTab("discover") }, "Browse Discover"))) : /* @__PURE__ */ React.createElement("div", { className: "feed-list" }, posts.map((p) => /* @__PURE__ */ React.createElement(
    FeedPostCard,
    {
      key: p.id,
      post: p,
      currentUserId,
      onOpenProfile: (h) => setProfileHandle(h),
      onSavePlan,
      onUpdated: (up) => setPosts((list) => list.map((x) => x.id === up.id ? up : x)),
      onDeleted: (id) => setPosts((list) => list.filter((x) => x.id !== id))
    }
  ))), searchOpen && /* @__PURE__ */ React.createElement(
    AthleteSearchSheet,
    {
      currentUserId,
      onOpenProfile: (h) => {
        setSearchOpen(false);
        setProfileHandle(h);
      },
      onClose: () => setSearchOpen(false)
    }
  ), profileHandle && /* @__PURE__ */ React.createElement(
    AthleteProfileSheet,
    {
      handle: profileHandle,
      currentUserId,
      onSavePlan,
      onOpenProfile: (h) => setProfileHandle(h),
      onClose: () => setProfileHandle("")
    }
  ));
}
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
