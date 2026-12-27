const { useState, useEffect, useCallback } = React;
const APP_VERSION = "v61";
const LAUNCH = readLaunchIntent();
const EMPTY_FORM = { title: "", projectId: "", context: "@anywhere", dueDate: "", dueTime: "", startDate: "", waitingFor: "", energy: "", time: "" };
const NAV_DAY = ["today", "calendar", "workout"];
const NAV_TASKS = ["inbox", "next", "waiting", "projects"];
const NAV_MORE = ["someday", "reference", "done", "review", "chat"];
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
  undo: "M9 7 5 11l4 4M5 11h9a5 5 0 0 1 0 10h-2"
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
function App() {
  const [items, setItems] = useState(null);
  const [active, setActive] = useState(LAUNCH.view || "today");
  const [ctx, setCtx] = useState("all");
  const [capture, setCapture] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [enerF, setEnerF] = useState("all");
  const [timeF, setTimeF] = useState("all");
  const [procItem, setProcItem] = useState(null);
  const [complCand, setComplCand] = useState(null);
  const [promoteCand, setPromoteCand] = useState(null);
  const [editCand, setEditCand] = useState(null);
  const [history, setHistory] = useState([]);
  const [showData, setShowData] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [moreNav, setMoreNav] = useState(false);
  const [capOpen, setCapOpen] = useState(LAUNCH.focusCapture && isPhone());
  const [q, setQ] = useState("");
  const [inboxSkip, setInboxSkip] = useState(0);
  const [syncFailed, setSyncFailed] = useState(false);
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
      if (e.key !== LS_KEY || !e.newValue) return;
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
    const [drive, dArch] = await Promise.all([Drive.pull(), Drive.pullArchive()]);
    let merged = mergeStates(cur, drive && drive.data);
    let arch = mergeArchive(archiveRef.current, dArch && dArch.data);
    const rot = splitArchive(merged, arch);
    if (rot) {
      merged = rot.state;
      arch = rot.archive;
    }
    const final = adopt(merged);
    if (!sameState(arch, archiveRef.current) || rot) setArchive(arch);
    let failed = Drive.enabled() && !drive;
    if (Drive.enabled() && (!drive || !sameState(drive.data, final))) {
      const res = await Drive.push(final);
      if (res.merged) adopt(res.merged);
      if (!res.ok) failed = true;
    }
    const archOutdated = (rem) => !Array.isArray(rem) || rem.length !== arch.length;
    if (Drive.enabled() && arch.length && archOutdated(dArch && dArch.data)) Drive.pushArchive(arch);
    if (!failed) lastSyncRef.current = Date.now();
    setSyncFailed(failed);
    setSyncTick((t) => t + 1);
  }, [adopt]);
  const fullSyncRef = React.useRef(fullSync);
  useEffect(() => {
    fullSyncRef.current = fullSync;
  }, [fullSync]);
  useEffect(() => {
    const local = Store.loadLocal() || fresh();
    const shared = LAUNCH.capture;
    const seeded = shared ? stampChanges(local, { ...local, inbox: [mk(shared), ...local.inbox] }) : local;
    itemsRef.current = seeded;
    setItems(seeded);
    Store.saveLocal(seeded);
    archiveRef.current = Store.loadArchive();
    setArchiveState(archiveRef.current);
    fullSyncRef.current();
  }, []);
  useEffect(() => {
    const id = setInterval(async () => {
      const drive = Drive.enabled() ? await Drive.pull() : null;
      if (Drive.enabled() && !drive) setSyncFailed(true);
      if (!(drive && drive.data)) return;
      setSyncFailed(false);
      const cur = itemsRef.current || fresh();
      const final = adopt(mergeStates(cur, drive.data));
      if (!sameState(final, cur)) {
        lastSyncRef.current = Date.now();
        setSyncTick((t) => t + 1);
      }
      if (!sameState(drive.data, final)) {
        const res = await Drive.push(final);
        if (res.merged) adopt(res.merged);
      }
    }, 45e3);
    return () => clearInterval(id);
  }, [adopt]);
  const drivePush = useCallback((d) => {
    if (!Drive.enabled()) return;
    if (driveTimer.current) clearTimeout(driveTimer.current);
    driveTimer.current = setTimeout(() => {
      Drive.push(d).then((res) => {
        setSyncFailed(!res.ok);
        if (!res.ok) return;
        if (res.merged) adopt(res.merged);
        lastSyncRef.current = Date.now();
        setSyncTick((t) => t + 1);
      });
    }, 2e3);
  }, [adopt]);
  const persist = useCallback((d) => {
    Store.saveLocal(d);
    drivePush(d);
  }, [drivePush]);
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
        Pomo.alert(POMO_MSG[finished]);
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
  const agent = useAgentSession(items, archive, pomo);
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
        if (Drive.enabled()) await Drive.push(itemsRef.current);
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
  const closeTop = () => {
    if (complCand) setComplCand(null);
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
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        closeTopRef.current();
        return;
      }
      if (!((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey)) return;
      const t = e.target;
      if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
      e.preventDefault();
      undo();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo]);
  useEffect(() => {
    window.gtdBack = () => closeTopRef.current();
    if (window.GTDDesktop && window.GTDDesktop.onCapture)
      window.GTDDesktop.onCapture(() => {
        const el = document.querySelector("[data-capture]");
        if (el) el.focus();
      });
    const onView = (e) => {
      if (NAV.includes(e.detail)) {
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
  const formList = LISTS.includes(active) && active !== "done" ? active : "inbox";
  const addItem = () => {
    if (!form.title.trim() || datesClash(form.startDate, form.dueDate)) return;
    const linkable = formList === "next" || formList === "waiting";
    const linked = linkable ? linkByPrefix(form.title, items) : { title: form.title.trim(), projectId: "" };
    const picked = linkable && (items.projects || []).find((p) => String(p.id) === form.projectId);
    const item = { ...mk(linked.title), projectId: picked ? picked.id : linked.projectId, context: form.context, dueDate: form.dueDate, dueTime: form.dueDate ? form.dueTime : "", startDate: form.startDate, waitingFor: form.waitingFor, energy: formList === "next" ? form.energy : "", time: formList === "next" ? form.time : "" };
    upd({ ...items, [formList]: [item, ...items[formList]] });
    setForm({ ...EMPTY_FORM, projectId: form.projectId, context: form.context });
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
      upd({ ...items, projects: items.projects.map((p) => p.id === item.id ? { ...p, title: patch.title, note: patch.note, dueDate: patch.dueDate, dueTime: patch.dueTime, startDate: patch.startDate } : p) });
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
      time: patch.time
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
    const item = items[list].find((i) => i.id === id);
    if (!item) return;
    const pid = item.projectId || "";
    let n = { ...items, [list]: items[list].filter((i) => i.id !== id), done: [{ ...item, doneAt: ts(), doneFrom: list }, ...items.done] };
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
  React.useEffect(() => {
    if (window.GTDDesktop) window.GTDDesktop.onMode((m) => setDeskFloat(m === "float"));
  }, []);
  const showMain = () => {
    if (window.GTDDesktop) window.GTDDesktop.expand();
    window.focus();
  };
  const floatComplete = (list, it) => it.projectId ? (setComplCand({ list, item: it }), showMain()) : confirmComplete(list, it.id, "later", null);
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
  const syncLabel = !odReady ? null : !odOn ? "☁ Connect OneDrive" : syncing ? "☁ Syncing…" : typeof navigator !== "undefined" && navigator.onLine === false ? "☁ Offline" : syncFailed ? "☁ Sync failed — open Settings" : lastSyncRef.current ? `☁ Synced ${relTime(lastSyncRef.current)}` : "☁ Connected";
  const go = (l) => {
    setActive(l);
    setCtx("all");
    setShowForm(false);
    setNavOpen(false);
  };
  const badgeOf = (l) => l === "today" ? todayFocus.count : l === "inbox" ? counts.inbox : 0;
  const navMore = NAV_MORE.filter((l) => l !== "chat" || aiOn);
  const moreShown = moreNav || navMore.includes(active);
  const navRow = (l) => /* @__PURE__ */ React.createElement("button", { key: l, className: "nav-row" + (active === l ? " on" : ""), "aria-current": active === l ? "page" : void 0, onClick: () => go(l) }, /* @__PURE__ */ React.createElement(Ico, { n: l }), /* @__PURE__ */ React.createElement("span", null, META[l].label), l === "review" && reviewDue ? /* @__PURE__ */ React.createElement("em", null, "due") : badgeOf(l) > 0 && /* @__PURE__ */ React.createElement("b", { className: l === "today" && todayFocus.overdue ? "late" : "" }, badgeOf(l)));
  const inTasks = NAV_TASKS.includes(active) || navMore.includes(active);
  return /* @__PURE__ */ React.createElement("div", { className: "app-shell" }, /* @__PURE__ */ React.createElement("aside", { className: "app-sidebar" }, /* @__PURE__ */ React.createElement("div", { style: { padding: "18px 18px 10px", fontWeight: 700, fontSize: 18, letterSpacing: "-.3px" } }, "Cadence"), /* @__PURE__ */ React.createElement("div", { className: "sb-capture", style: { display: "flex", gap: 6, padding: "0 12px 12px" } }, /* @__PURE__ */ React.createElement(
    "input",
    {
      ref: captureRef,
      "data-capture": "",
      className: "in",
      value: capture,
      onChange: (e) => setCapture(e.target.value),
      onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && quickCapture(),
      placeholder: "Capture a thought…",
      "aria-label": "Capture to Inbox"
    }
  ), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost", onClick: quickCapture, "aria-label": "Add to Inbox", style: { padding: "0 11px" } }, /* @__PURE__ */ React.createElement(Ico, { n: "plus", s: 16 }))), /* @__PURE__ */ React.createElement("nav", { style: { flex: 1, padding: "0 10px" } }, NAV_DAY.map(navRow), /* @__PURE__ */ React.createElement("div", { className: "nav-head" }, "Tasks"), NAV_TASKS.map(navRow), /* @__PURE__ */ React.createElement("button", { className: "nav-head", "aria-expanded": moreShown, onClick: () => setMoreNav((m) => !m) }, "More ", /* @__PURE__ */ React.createElement(Ico, { n: moreShown ? "up" : "down", s: 14 })), moreShown && navMore.map(navRow)), /* @__PURE__ */ React.createElement("div", { style: { padding: "8px 10px 12px", borderTop: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("button", { className: "nav-row", onClick: () => setShowData(true) }, /* @__PURE__ */ React.createElement(Ico, { n: "settings" }), /* @__PURE__ */ React.createElement("span", null, "Settings")), syncLabel && /* @__PURE__ */ React.createElement("button", { className: "sync-row", onClick: () => setShowData(true) }, syncLabel), /* @__PURE__ */ React.createElement("div", { className: "sync-row" }, "Cadence ", APP_VERSION))), /* @__PURE__ */ React.createElement("div", { className: "app-main" }, /* @__PURE__ */ React.createElement("div", { className: "main-head", style: { padding: "14px 22px", background: "var(--surface)", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0, gap: 10 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, minWidth: 0 } }, /* @__PURE__ */ React.createElement("h1", null, active === "today" ? (/* @__PURE__ */ new Date(day + "T12:00")).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }).replace(",", "") : META[active].label)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, alignItems: "center" } }, history.length > 0 && /* @__PURE__ */ React.createElement("button", { onClick: undo, title: "Undo (Ctrl+Z)", "aria-label": "Undo", className: "btn btn-ghost btn-sm" }, /* @__PURE__ */ React.createElement(Ico, { n: "undo", s: 16 }), " Undo"), canStartPomo && ["inbox", "next", "review"].includes(active) && /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => startPomo({ id: null, title: active === "next" && ctx !== "all" ? `Batch ${ctx}` : META[active].label }),
      title: "Start a pomodoro on this view — clear the Inbox, run the review, or batch small actions in one context",
      "aria-label": "Start a pomodoro on this view",
      className: "btn btn-ghost btn-sm"
    },
    /* @__PURE__ */ React.createElement(Ico, { n: "timer", s: 18 })
  ), window.GTDDesktop && /* @__PURE__ */ React.createElement("button", { onClick: window.GTDDesktop.float, title: "Shrink to a floating, always-on-top window", className: "btn btn-ghost btn-sm" }, "⤢ Float"), syncFailed && odOn && /* @__PURE__ */ React.createElement("button", { onClick: () => setShowData(true), title: "The last sync with OneDrive failed. Open Settings to sign in again.", className: "btn btn-ghost btn-sm", style: { color: "var(--red)", borderColor: "var(--red)" } }, "☁ !"), formList === active && active !== "inbox" && /* @__PURE__ */ React.createElement("button", { onClick: () => setShowForm((s) => !s), className: "btn btn-ghost btn-sm" }, showForm ? "Close" : "Add"), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost btn-sm phone-only", onClick: () => setShowData(true), "aria-label": "Settings" }, /* @__PURE__ */ React.createElement(Ico, { n: "settings", s: 18 })))), inTasks && /* @__PURE__ */ React.createElement("nav", { className: "task-tabs phone-only", "aria-label": "Task lists" }, NAV_TASKS.map((l) => /* @__PURE__ */ React.createElement("button", { key: l, className: active === l ? "on" : "", "aria-current": active === l ? "page" : void 0, onClick: () => go(l) }, META[l].label, l === "inbox" && counts.inbox > 0 ? " " + counts.inbox : "")), /* @__PURE__ */ React.createElement("button", { className: navMore.includes(active) ? "on" : "", "aria-expanded": navOpen, onClick: () => setNavOpen(true) }, navMore.includes(active) ? META[active].label : "More")), renderPomoBar(false), active === "next" && /* @__PURE__ */ React.createElement("div", { className: "filter-bar", style: { padding: "6px 24px 8px", display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", flexShrink: 0 } }, ["all", ...ctxs].map((c) => /* @__PURE__ */ React.createElement("button", { key: c, onClick: () => setCtx(c), className: "chip" + (ctx === c ? " on" : "") }, c === "all" ? "All" : c)), /* @__PURE__ */ React.createElement("span", { style: { width: 1, height: 18, background: "var(--line)", margin: "0 3px" } }), /* @__PURE__ */ React.createElement(
    "select",
    {
      value: enerF,
      onChange: (e) => setEnerF(e.target.value),
      title: "Filter by energy available",
      className: "chip" + (enerF !== "all" ? " on" : ""),
      style: { padding: "0 8px" }
    },
    /* @__PURE__ */ React.createElement("option", { value: "all" }, "🔋 Any energy"),
    ENERGIES.map((e) => /* @__PURE__ */ React.createElement("option", { key: e, value: e }, "🔋 ", e))
  ), /* @__PURE__ */ React.createElement(
    "select",
    {
      value: timeF,
      onChange: (e) => setTimeF(e.target.value),
      title: "Filter by time available",
      className: "chip" + (timeF !== "all" ? " on" : ""),
      style: { padding: "0 8px" }
    },
    /* @__PURE__ */ React.createElement("option", { value: "all" }, "⏱ Any time"),
    TIMES.map((t) => /* @__PURE__ */ React.createElement("option", { key: t, value: t }, "⏱ ", t))
  )), showForm && formList === active && /* @__PURE__ */ React.createElement("div", { className: "add-form", style: { padding: "12px 22px", background: "var(--bg)", borderBottom: "1px solid var(--line)", flexShrink: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: true,
      className: "in",
      style: { flex: 1 },
      value: form.title,
      onChange: (e) => setForm({ ...form, title: e.target.value }),
      onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && addItem(),
      placeholder: placeFor(formList)
    }
  ), /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri", onClick: addItem }, "Add")), ["next", "projects", "waiting"].includes(active) && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "flex-end", marginTop: 9 } }, (active === "next" || active === "waiting") && items.projects.length > 0 && /* @__PURE__ */ React.createElement("label", { className: "fld", style: { flex: "0 1 200px", minWidth: 0 } }, /* @__PURE__ */ React.createElement("span", null, "Project"), /* @__PURE__ */ React.createElement("select", { className: "in in-sm", style: { width: "100%" }, value: form.projectId, onChange: (e) => setForm({ ...form, projectId: e.target.value }) }, /* @__PURE__ */ React.createElement("option", { value: "" }, "—"), items.projects.map((p) => /* @__PURE__ */ React.createElement("option", { key: p.id, value: p.id }, p.title)))), active === "next" && /* @__PURE__ */ React.createElement("label", { className: "fld" }, /* @__PURE__ */ React.createElement("span", null, "Context"), /* @__PURE__ */ React.createElement("select", { className: "in in-sm", value: form.context, onChange: (e) => setForm({ ...form, context: e.target.value }) }, ctxs.map((c) => /* @__PURE__ */ React.createElement("option", { key: c }, c)))), active === "waiting" && /* @__PURE__ */ React.createElement("label", { className: "fld", style: { flex: "1 1 160px" } }, /* @__PURE__ */ React.createElement("span", null, "From whom"), /* @__PURE__ */ React.createElement("input", { className: "in in-sm", value: form.waitingFor, onChange: (e) => setForm({ ...form, waitingFor: e.target.value }), placeholder: "Person / source" })), active === "next" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("label", { className: "fld" }, /* @__PURE__ */ React.createElement("span", null, "Energy"), /* @__PURE__ */ React.createElement("select", { className: "in in-sm", value: form.energy, onChange: (e) => setForm({ ...form, energy: e.target.value }) }, /* @__PURE__ */ React.createElement("option", { value: "" }, "—"), ENERGIES.map((en) => /* @__PURE__ */ React.createElement("option", { key: en, value: en }, en)))), /* @__PURE__ */ React.createElement("label", { className: "fld" }, /* @__PURE__ */ React.createElement("span", null, "Time"), /* @__PURE__ */ React.createElement("select", { className: "in in-sm", value: form.time, onChange: (e) => setForm({ ...form, time: e.target.value }) }, /* @__PURE__ */ React.createElement("option", { value: "" }, "—"), TIMES.map((t) => /* @__PURE__ */ React.createElement("option", { key: t, value: t }, t))))), /* @__PURE__ */ React.createElement("label", { className: "fld" }, /* @__PURE__ */ React.createElement("span", null, "Start"), /* @__PURE__ */ React.createElement("input", { className: "in in-sm", type: "date", value: form.startDate, onChange: (e) => setForm({ ...form, startDate: e.target.value }) })), /* @__PURE__ */ React.createElement("label", { className: "fld" }, /* @__PURE__ */ React.createElement("span", null, "Due"), /* @__PURE__ */ React.createElement("input", { className: "in in-sm", type: "date", value: form.dueDate, onChange: (e) => setForm({ ...form, dueDate: e.target.value, dueTime: e.target.value ? form.dueTime : "" }) }), /* @__PURE__ */ React.createElement(DateClash, { start: form.startDate, due: form.dueDate })), form.dueDate && /* @__PURE__ */ React.createElement("label", { className: "fld", title: "Optional — set a time only for a real appointment" }, /* @__PURE__ */ React.createElement("span", null, "Time"), /* @__PURE__ */ React.createElement("input", { className: "in in-sm", type: "time", value: form.dueTime, onChange: (e) => setForm({ ...form, dueTime: e.target.value }) })))), /* @__PURE__ */ React.createElement("div", { className: "main-body", style: { flex: 1, overflowY: "auto", padding: "16px 24px 32px" } }, /* @__PURE__ */ React.createElement("div", { className: active === "today" || active === "calendar" || active === "review" || active === "chat" ? "" : "col", style: active === "chat" ? { height: "100%" } : void 0 }, searchable && ((items[active] || []).length > 5 || q) && /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "search",
      className: "in in-sm",
      value: q,
      onChange: (e) => setQ(e.target.value),
      placeholder: "Search " + META[active].label + "…",
      "aria-label": "Search " + META[active].label,
      style: { width: "100%", marginBottom: 10 }
    }
  ), active === "today" ? /* @__PURE__ */ React.createElement(
    TodayView,
    {
      items,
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
      pnameOf,
      onComplete: (list, item) => setComplCand({ list, item }),
      onEdit: (list, item) => setEditCand({ list, item }),
      onGoto: (list) => {
        setActive(list);
        setCtx("all");
        setNavOpen(false);
      }
    }
  ) : active === "workout" ? /* @__PURE__ */ React.createElement(
    WorkoutView,
    {
      items,
      archive,
      onPlans: (p) => upd({ ...itemsRef.current, workoutPlans: p }),
      onFinish: (it) => {
        const cur = itemsRef.current;
        upd({ ...cur, done: [it, ...cur.done || []] });
      }
    }
  ) : active === "chat" ? renderChat(false) : active === "review" ? renderReview((list) => {
    setActive(list);
    setCtx("all");
    setNavOpen(false);
  }) : active === "projects" ? shown.length === 0 ? /* @__PURE__ */ React.createElement(EmptyState, { list: "projects" }) : shown.map((p) => /* @__PURE__ */ React.createElement(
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
  )) : active === "done" ? /* @__PURE__ */ React.createElement(DoneView, { items: shown, pnameOf, archiveCount: archive.length, onRestore: restore, del }) : active === "inbox" ? shown.length === 0 ? /* @__PURE__ */ React.createElement(EmptyState, { list: "inbox" }) : /* @__PURE__ */ React.createElement(
    InboxFocus,
    {
      item: shown[shown.length - 1 - inboxSkip % shown.length],
      total: shown.length,
      rest: shown.filter((_, k) => k !== shown.length - 1 - inboxSkip % shown.length),
      onProcess: () => setProcItem(shown[shown.length - 1 - inboxSkip % shown.length]),
      onSkip: shown.length > 1 ? () => setInboxSkip((s) => s + 1) : null,
      onPick: (it) => setInboxSkip(shown.length - 1 - shown.indexOf(it)),
      onEdit: () => setEditCand({ list: "inbox", item: shown[shown.length - 1 - inboxSkip % shown.length] }),
      onSort: aiOn ? () => {
        agent.send(AGENT_SORT_INBOX);
        setActive("chat");
      } : null
    }
  ) : liveShown.length === 0 && deferredShown.length === 0 ? /* @__PURE__ */ React.createElement(EmptyState, { list: active, ctx }) : /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "panel" }, liveShown.map((item) => /* @__PURE__ */ React.createElement(
    ItemCard,
    {
      key: item.id,
      item,
      list: active,
      pname: pnameOf(item),
      onComplete: () => setComplCand({ list: active, item }),
      onDelete: () => del(active, item.id),
      onProcess: null,
      onRestore: active === "done" ? () => restore(item.id) : null,
      onMove: ["next", "waiting", "someday", "projects", "reference"].includes(active) ? (to) => relocate(active, item, to) : null,
      onPromote: active === "next" ? () => setPromoteCand(item) : null,
      onEdit: ["next", "waiting", "someday", "reference"].includes(active) ? () => setEditCand({ list: active, item }) : null,
      onToggleFocus: active === "next" ? () => toggleFocus(item.id) : null,
      focused: active === "next" && item.focusDate === todayISO,
      onStartPomo: active === "next" && canStartPomo ? () => startPomo(item) : null,
      currentList: active
    }
  ))), deferredShown.length > 0 && /* @__PURE__ */ React.createElement(DeferredSection, { count: deferredShown.length }, deferredShown.map((item) => /* @__PURE__ */ React.createElement(
    ItemCard,
    {
      key: item.id,
      item,
      list: active,
      pname: pnameOf(item),
      onComplete: () => setComplCand({ list: active, item }),
      onDelete: () => del(active, item.id),
      onProcess: null,
      onRestore: null,
      onMove: (to) => relocate(active, item, to),
      onPromote: active === "next" ? () => setPromoteCand(item) : null,
      onEdit: () => setEditCand({ list: active, item }),
      onToggleFocus: null,
      focused: false,
      currentList: active
    }
  )))))), /* @__PURE__ */ React.createElement(RestBar, { onOpen: () => go("workout"), awake: active === "workout" }), /* @__PURE__ */ React.createElement("nav", { className: "tabbar phone-only", "aria-label": "Main" }, [["today", "Today"], ["tasks", "Tasks"], ["+", ""], ["calendar", "Calendar"], ["workout", "Training"]].map(([l, label]) => l === "+" ? /* @__PURE__ */ React.createElement("button", { key: l, className: "tab-add", onClick: () => setCapOpen(true), "aria-label": "Capture a thought" }, /* @__PURE__ */ React.createElement(Ico, { n: "plus", s: 24 })) : /* @__PURE__ */ React.createElement(
    "button",
    {
      key: l,
      className: (l === "tasks" ? inTasks : active === l) ? "on" : "",
      "aria-current": (l === "tasks" ? inTasks : active === l) ? "page" : void 0,
      onClick: () => go(l === "tasks" ? "next" : l)
    },
    /* @__PURE__ */ React.createElement(Ico, { n: l === "tasks" ? "next" : l, s: 22 }),
    /* @__PURE__ */ React.createElement("span", null, label),
    l === "tasks" && counts.inbox > 0 && /* @__PURE__ */ React.createElement("i", { "aria-label": counts.inbox + " in the Inbox" })
  )))), navOpen && /* @__PURE__ */ React.createElement("div", { className: "ov sheet-ov", onClick: (e) => e.target === e.currentTarget && setNavOpen(false) }, /* @__PURE__ */ React.createElement("div", { className: "sheet", role: "dialog", "aria-label": "More" }, navMore.map(navRow))), capOpen && /* @__PURE__ */ React.createElement("div", { className: "ov sheet-ov", onClick: (e) => e.target === e.currentTarget && setCapOpen(false) }, /* @__PURE__ */ React.createElement("form", { className: "sheet", role: "dialog", "aria-label": "Capture", onSubmit: (e) => {
    e.preventDefault();
    if (capture.trim()) quickCapture();
    setCapOpen(false);
  } }, /* @__PURE__ */ React.createElement("label", { style: { display: "block", fontSize: 14, fontWeight: 600, marginBottom: 8 }, htmlFor: "cap" }, "What's on your mind?"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement("input", { id: "cap", autoFocus: true, className: "in", value: capture, onChange: (e) => setCapture(e.target.value), style: { flex: 1, minWidth: 0, height: 48 } }), /* @__PURE__ */ React.createElement("button", { className: "btn btn-pri", style: { minHeight: 48 } }, "Save")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", marginTop: 8 } }, "Goes to your Inbox."))), /* @__PURE__ */ React.createElement(
    "input",
    {
      ref: fileInputRef,
      type: "file",
      accept: "application/json,.json",
      onChange: onImportFile,
      style: { display: "none" }
    }
  ), showData && /* @__PURE__ */ React.createElement(
    DataModal,
    {
      counts,
      archiveCount: archive.length,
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
        lastSynced: lastSyncRef.current,
        failed: syncFailed,
        onConnect: connectDrive,
        onDisconnect: disconnectDrive,
        onSyncNow: syncNow
      },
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
      title: "✨ Break down a project",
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
  ), updateReady && /* @__PURE__ */ React.createElement("div", { style: {
    position: "fixed",
    left: "50%",
    bottom: 18,
    transform: "translateX(-50%)",
    zIndex: 400,
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "10px 14px",
    background: "var(--ink)",
    color: "var(--bg)",
    borderRadius: 10,
    boxShadow: "0 10px 30px rgba(0,0,0,.3)",
    fontSize: 13,
    maxWidth: "92vw"
  } }, /* @__PURE__ */ React.createElement("span", null, "🔄 A new version is ready."), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => window.location.reload(),
      style: { padding: "5px 12px", background: "var(--accent)", color: "var(--on-accent)", border: "none", borderRadius: 7, cursor: "pointer", fontSize: 13, fontWeight: 700 }
    },
    "Reload"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setUpdateReady(false),
      title: "Dismiss",
      style: { background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: 16, lineHeight: 1, padding: "0 2px" }
    },
    "×"
  )));
}
function DoneView({ items, pnameOf, archiveCount, onRestore, del }) {
  const [groupBy, setGroupBy] = useState("time");
  const archiveNote = archiveCount > 0 && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", padding: "10px 2px 0" } }, "🗄 ", archiveCount, " older item", archiveCount !== 1 ? "s" : "", " in the archive (rotated out after ", ARCHIVE_DAYS, " days — included in backup files).");
  if (items.length === 0) return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(EmptyState, { list: "done" }), archiveNote);
  const groups = groupBy === "time" ? doneByTime(items) : doneByProject(items, pnameOf);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 5, marginBottom: 12 } }, [["time", "By date"], ["project", "By project"]].map(([g, lbl]) => /* @__PURE__ */ React.createElement("button", { key: g, onClick: () => setGroupBy(g), className: "chip" + (groupBy === g ? " on" : "") }, lbl))), groups.map((g) => /* @__PURE__ */ React.createElement(
    DoneGroup,
    {
      key: g.label,
      group: g,
      pnameOf,
      onRestore,
      onDelete: (id) => del("done", id)
    }
  )), archiveNote);
}
function DoneGroup({ group, pnameOf, onRestore, onDelete }) {
  const [open, setOpen] = useState(group.defaultOpen);
  return /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 8 } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setOpen((o) => !o),
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        width: "100%",
        padding: "7px 12px",
        background: "var(--bg)",
        border: "1px solid var(--line)",
        borderRadius: 8,
        cursor: "pointer",
        textAlign: "left",
        marginBottom: open ? 6 : 0
      }
    },
    /* @__PURE__ */ React.createElement("span", { style: { flex: 1, fontSize: 12, fontWeight: 700, color: "var(--muted)" } }, group.label),
    /* @__PURE__ */ React.createElement("span", { style: { fontSize: 12, color: "var(--muted)" } }, group.items.length, " item", group.items.length !== 1 ? "s" : ""),
    /* @__PURE__ */ React.createElement("span", { style: { fontSize: 11, color: "var(--muted)", display: "inline-block", transition: "transform .15s", transform: open ? "rotate(180deg)" : "none" } }, "▼")
  ), open && /* @__PURE__ */ React.createElement("div", { className: "panel" }, group.items.map((item) => /* @__PURE__ */ React.createElement(
    ItemCard,
    {
      key: item.id,
      item,
      list: "done",
      pname: pnameOf ? pnameOf(item) : null,
      onRestore: () => onRestore(item.id),
      onDelete: () => onDelete(item.id)
    }
  ))));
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
  const defineForm = /* @__PURE__ */ React.createElement("div", { style: { background: "var(--accent-soft)", border: "1px solid var(--line)", borderRadius: 8, padding: "10px 12px", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 600, color: "var(--accent)", marginBottom: 6 } }, "Next action for ", /* @__PURE__ */ React.createElement("em", null, proj.title)), /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: true,
      value: naTitle,
      onChange: (e) => setNaTitle(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter" && !e.nativeEvent.isComposing) addAction();
      },
      placeholder: "What is the very next physical action?",
      style: { width: "100%", padding: "7px 9px", border: "1px solid var(--line)", borderRadius: 7, fontSize: 13, outline: "none", marginBottom: 6 }
    }
  ), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 8 } }, /* @__PURE__ */ React.createElement(
    "select",
    {
      value: naCtx,
      onChange: (e) => setNaCtx(e.target.value),
      "aria-label": "Context",
      style: { padding: "6px 8px", border: "1px solid var(--line)", borderRadius: 7, fontSize: 12, background: "var(--surface)" }
    },
    ctxs.map((c) => /* @__PURE__ */ React.createElement("option", { key: c }, c))
  ), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "date",
      value: naDue,
      onChange: (e) => setNaDue(e.target.value),
      "aria-label": "Due date",
      style: { padding: "6px 8px", border: "1px solid var(--line)", borderRadius: 7, fontSize: 12 }
    }
  )), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6 } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: addAction,
      disabled: !naTitle.trim(),
      style: { flex: 1, padding: "7px", background: naTitle.trim() ? "var(--accent)" : "var(--line)", color: naTitle.trim() ? "var(--on-accent)" : "var(--muted)", border: "none", borderRadius: 7, cursor: naTitle.trim() ? "pointer" : "default", fontSize: 13, fontWeight: 600 }
    },
    "✓ Add action"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: resetStalled,
      style: { padding: "7px 12px", background: "transparent", border: "1px solid var(--line)", borderRadius: 7, cursor: "pointer", fontSize: 13, color: "var(--accent)" }
    },
    "Cancel"
  )));
  return /* @__PURE__ */ React.createElement("div", { style: { border: `1px solid ${stalled ? "var(--now)" : "var(--line)"}`, borderRadius: 10, overflow: "hidden", marginBottom: 8, background: "var(--surface)" } }, /* @__PURE__ */ React.createElement(
    "div",
    {
      onClick: () => setOpen((o) => !o),
      style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 14px", background: stalled ? "var(--now-soft)" : "var(--bg)", cursor: "pointer", gap: 10 }
    },
    /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 600, fontSize: 14, display: "flex", alignItems: "center", gap: 7 } }, proj.title, stalled && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 12, background: "var(--now-soft)", color: "var(--now)", padding: "1px 7px", borderRadius: 20, fontWeight: 700 } }, "⚠️ stalled"), delegated && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 12, background: "var(--accent-soft)", color: "var(--accent)", padding: "1px 7px", borderRadius: 20, fontWeight: 700 } }, "⏳ waiting")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginTop: 2 } }, actions.length, " active action", actions.length !== 1 ? "s" : "", waiting.length ? ` · ${waiting.length} waiting` : "", proj.dueDate ? ` · 📅 ${proj.dueDate}` : "")),
    onAiBreakdown && /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: (e) => {
          e.stopPropagation();
          onAiBreakdown(proj);
        },
        title: "Ask Claude for the next action",
        className: "ibtn",
        style: { fontSize: 14 }
      },
      "✨"
    ),
    onEdit && /* @__PURE__ */ React.createElement("button", { onClick: (e) => {
      e.stopPropagation();
      onEdit();
    }, title: "Edit", className: "ibtn", style: { fontSize: 14 } }, "✎"),
    /* @__PURE__ */ React.createElement("span", { style: { fontSize: 12, color: "var(--muted)", transform: open ? "rotate(180deg)" : "none", transition: "transform .15s" } }, "▼")
  ), open && /* @__PURE__ */ React.createElement("div", { style: { padding: "10px 14px", borderTop: "1px solid var(--line)" } }, stalled ? /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--now)", background: "var(--now-soft)", padding: "7px 10px", borderRadius: 7, marginBottom: 10 } }, "No active next action — how do you want to handle this project?"), stalledPhase === null && /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 8 } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setStalledPhase("define"),
      style: { padding: "9px 10px", background: "var(--accent-soft)", border: "1.5px solid var(--accent)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--accent)", textAlign: "left" }
    },
    "⚡ Define next action",
    /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--accent)", marginTop: 1 } }, "Keep it moving")
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        onStalledDecision("close", proj, null);
      },
      style: { padding: "9px 10px", background: "var(--ok-soft)", border: "1.5px solid var(--ok)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--ok)", textAlign: "left" }
    },
    "🎉 Mark complete",
    /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--ok)", marginTop: 1 } }, "Outcome achieved")
  ), onAiBreakdown && /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => onAiBreakdown(proj),
      style: { padding: "9px 10px", background: "var(--accent-soft)", border: "1.5px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--accent)", textAlign: "left" }
    },
    "✨ Ask Claude",
    /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--accent)", marginTop: 1 } }, "Name the very next action")
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setStalledPhase("waiting"),
      style: { padding: "9px 10px", background: "var(--accent-soft)", border: "1.5px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--accent)", textAlign: "left" }
    },
    "⏳ Waiting for…",
    /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--accent)", marginTop: 1 } }, "Ball is in someone else's court")
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        onStalledDecision("someday", proj, null);
      },
      style: { padding: "9px 10px", background: "var(--bg)", border: "1.5px solid var(--muted)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--muted)", textAlign: "left" }
    },
    "💤 Someday/Maybe",
    /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--muted)", marginTop: 1 } }, "Not a priority now")
  )), stalledPhase === "define" && defineForm, stalledPhase === "waiting" && /* @__PURE__ */ React.createElement("div", { style: { background: "var(--accent-soft)", border: "1px solid var(--accent-soft)", borderRadius: 8, padding: "10px 12px", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 600, color: "var(--accent)", marginBottom: 6 } }, "What are you waiting for?"), /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: true,
      value: waitTxt,
      onChange: (e) => setWaitTxt(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter" && waitTxt.trim()) {
          onStalledDecision("waiting", proj, { waitingFor: waitTxt.trim() });
          resetStalled();
        }
      },
      placeholder: "e.g. John's approval on the proposal",
      style: { width: "100%", padding: "7px 9px", border: "1px solid var(--line)", borderRadius: 7, fontSize: 13, outline: "none", marginBottom: 8 }
    }
  ), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6 } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        if (waitTxt.trim()) {
          onStalledDecision("waiting", proj, { waitingFor: waitTxt.trim() });
          resetStalled();
        }
      },
      disabled: !waitTxt.trim(),
      style: { flex: 1, padding: "7px", background: waitTxt.trim() ? "var(--accent)" : "var(--line)", color: waitTxt.trim() ? "var(--on-accent)" : "var(--muted)", border: "none", borderRadius: 7, cursor: waitTxt.trim() ? "pointer" : "default", fontSize: 13, fontWeight: 600 }
    },
    "⏳ Add to Waiting For"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: resetStalled,
      style: { padding: "7px 12px", background: "transparent", border: "1px solid var(--accent-soft)", borderRadius: 7, cursor: "pointer", fontSize: 13, color: "var(--accent)" }
    },
    "Cancel"
  )))) : /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 5 } }, actions.map((a) => /* @__PURE__ */ React.createElement("div", { key: a.id, style: { display: "flex", alignItems: "flex-start", gap: 8, padding: "7px 8px", background: "var(--bg)", borderRadius: 7, border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => onCompleteAction("next", a.id),
      style: { width: 17, height: 17, borderRadius: "50%", border: "2px solid var(--control)", background: "var(--surface)", cursor: "pointer", flexShrink: 0, marginTop: 1 },
      onMouseEnter: (e) => e.target.style.borderColor = "var(--accent)",
      onMouseLeave: (e) => e.target.style.borderColor = "var(--control)"
    }
  ), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, fontWeight: 500, wordBreak: "break-word" } }, a.title), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 5, marginTop: 3, flexWrap: "wrap" } }, a.context && a.context !== "@anywhere" && /* @__PURE__ */ React.createElement(Tag, { bg: "var(--accent-soft)", c: "var(--accent)" }, a.context), a.dueDate && /* @__PURE__ */ React.createElement(Tag, { bg: isOver(a.dueDate) ? "var(--red-soft)" : "var(--ok-soft)", c: isOver(a.dueDate) ? "var(--red)" : "var(--ok)" }, isOver(a.dueDate) ? "⚠️ " : "📅 ", dueLabel(a.dueDate, a.dueTime)))), onEditAction && /* @__PURE__ */ React.createElement("button", { onClick: () => onEditAction("next", a), title: "Edit", "aria-label": "Edit: " + a.title, className: "ibtn", style: { fontSize: 14 } }, "✎"), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => onDeleteAction("next", a.id),
      "aria-label": "Delete: " + a.title,
      style: { background: "none", border: "none", cursor: "pointer", color: "var(--control)", fontSize: 15, lineHeight: 1 },
      onMouseEnter: (e) => e.target.style.color = "var(--red)",
      onMouseLeave: (e) => e.target.style.color = "var(--control)"
    },
    "×"
  ))), waiting.map((w) => /* @__PURE__ */ React.createElement("div", { key: w.id, style: { display: "flex", alignItems: "flex-start", gap: 8, padding: "7px 8px", background: "var(--now-soft)", borderRadius: 7, border: "1px solid var(--now)" } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => onCompleteAction("waiting", w.id),
      title: "Received / resolved",
      style: { width: 17, height: 17, borderRadius: "50%", border: "2px solid var(--now)", background: "var(--surface)", cursor: "pointer", flexShrink: 0, marginTop: 1 },
      onMouseEnter: (e) => e.target.style.borderColor = "var(--now)",
      onMouseLeave: (e) => e.target.style.borderColor = "var(--now)"
    }
  ), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, fontWeight: 500, wordBreak: "break-word" } }, "⏳ ", w.title), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 5, marginTop: 3, flexWrap: "wrap" } }, w.waitingFor && /* @__PURE__ */ React.createElement(Tag, { bg: "var(--now-soft)", c: "var(--now)" }, "👤 ", w.waitingFor), w.dueDate && /* @__PURE__ */ React.createElement(Tag, { bg: isOver(w.dueDate) ? "var(--red-soft)" : "var(--ok-soft)", c: isOver(w.dueDate) ? "var(--red)" : "var(--ok)" }, isOver(w.dueDate) ? "⚠️ " : "📅 ", dueLabel(w.dueDate, w.dueTime)))), onEditAction && /* @__PURE__ */ React.createElement("button", { onClick: () => onEditAction("waiting", w), title: "Edit", "aria-label": "Edit: " + w.title, className: "ibtn", style: { fontSize: 14 } }, "✎"), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => onDeleteAction("waiting", w.id),
      "aria-label": "Delete: " + w.title,
      style: { background: "none", border: "none", cursor: "pointer", color: "var(--control)", fontSize: 15, lineHeight: 1 },
      onMouseEnter: (e) => e.target.style.color = "var(--red)",
      onMouseLeave: (e) => e.target.style.color = "var(--control)"
    },
    "×"
  ))), stalledPhase === "define" ? defineForm : /* @__PURE__ */ React.createElement("button", { onClick: () => setStalledPhase("define"), className: "btn btn-ghost btn-sm", style: { alignSelf: "flex-start" } }, "+ Next action")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, marginTop: 10 } }, !stalled && /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => onStalledDecision("close", proj, null),
      title: "The outcome is achieved: move the project to Done",
      style: { flex: 1, padding: "6px", background: "var(--ok-soft)", border: "1px solid var(--ok)", borderRadius: 7, cursor: "pointer", fontSize: 12, fontWeight: 600, color: "var(--ok)" }
    },
    "🎉 Mark complete"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        if (sure) onDelete();
        else {
          setSure(true);
          setTimeout(() => setSure(false), 4e3);
        }
      },
      style: { flex: 1, padding: "6px", background: sure ? "var(--red-soft)" : "transparent", border: `1px ${sure ? "solid" : "dashed"} var(--red)`, borderRadius: 7, cursor: "pointer", fontSize: 12, color: "var(--red)", fontWeight: sure ? 700 : 400 }
    },
    sure ? "Click again to remove it for good" : "Remove project"
  ))));
}
function DeferredSection({ count, children }) {
  const [open, setOpen] = useState(false);
  return /* @__PURE__ */ React.createElement("div", { style: { marginTop: 4, border: "1px dashed var(--control)", borderRadius: 9, background: "var(--bg)" } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setOpen((o) => !o),
      style: { width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 12px", background: "none", border: "none", cursor: "pointer", fontSize: 12, fontWeight: 700, color: "var(--muted)" }
    },
    /* @__PURE__ */ React.createElement("span", null, "⏳ Scheduled to start later · ", count),
    /* @__PURE__ */ React.createElement("span", { style: { fontSize: 11 } }, open ? "▲" : "▼")
  ), open && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6, padding: "0 10px 10px" } }, children));
}
function ItemCard({ item, list, pname, onComplete, onDelete, onProcess, onRestore, onMove, onPromote, onToggleFocus, onStartPomo, onEdit, focused, currentList }) {
  const [menuPos, setMenuPos] = useState(null);
  const moveRef = React.useRef(null);
  const btnRef = React.useRef(null);
  const menuRef = React.useRef(null);
  const showMove = !!menuPos;
  const openMenu = () => {
    const r = btnRef.current.getBoundingClientRect();
    const right = window.innerWidth - r.right;
    const below = window.innerHeight - r.bottom;
    if (below < 220) setMenuPos({ bottom: window.innerHeight - r.top + 4, right });
    else setMenuPos({ top: r.bottom + 4, right });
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
  const MOVE_TARGETS = { next: ["waiting", "someday", "reference"], waiting: ["next", "someday"], someday: ["next", "waiting", "projects"], projects: ["next", "waiting", "someday"], reference: ["next", "someday"] };
  const targets = onMove ? MOVE_TARGETS[currentList] || [] : [];
  return /* @__PURE__ */ React.createElement("div", { className: "item-card row" + (list === "done" ? " is-done" : "") }, list === "done" ? /* @__PURE__ */ React.createElement("span", { className: "tick on" }, /* @__PURE__ */ React.createElement(Ico, { n: "done", s: 18 })) : list !== "inbox" && /* @__PURE__ */ React.createElement("button", { onClick: onComplete, className: "tick", title: "Mark done", "aria-label": "Mark done: " + item.title }), /* @__PURE__ */ React.createElement("div", { className: "row-main", onClick: onEdit || void 0, style: onEdit ? { cursor: "pointer" } : void 0 }, /* @__PURE__ */ React.createElement("span", { className: "item-title" }, item.title.replace(/^🏋️\s*/, "")), item.note && /* @__PURE__ */ React.createElement("div", { className: "note" }, item.note), /* @__PURE__ */ React.createElement(ItemTags, { item, ov, wait: list === "waiting", pname: list !== "projects" ? pname : null })), /* @__PURE__ */ React.createElement("div", { className: "row-acts" }, onRestore && /* @__PURE__ */ React.createElement("button", { onClick: onRestore, className: "btn btn-ghost btn-sm" }, "Restore"), onStartPomo && /* @__PURE__ */ React.createElement("button", { onClick: onStartPomo, title: "Start a pomodoro", "aria-label": "Start a pomodoro", className: "ibtn" }, /* @__PURE__ */ React.createElement(Ico, { n: "timer" })), onToggleFocus && /* @__PURE__ */ React.createElement(StarBtn, { on: focused, title: item.title, onClick: onToggleFocus }), /* @__PURE__ */ React.createElement("div", { ref: moveRef, style: { position: "relative" } }, /* @__PURE__ */ React.createElement("button", { ref: btnRef, onClick: () => showMove ? setMenuPos(null) : openMenu(), className: "ibtn", title: "More", "aria-label": "More: " + item.title, "aria-expanded": showMove }, /* @__PURE__ */ React.createElement(Ico, { n: "more" })), showMove && ReactDOM.createPortal(
    /* @__PURE__ */ React.createElement("div", { ref: menuRef, className: "menu", style: { top: menuPos.top, bottom: menuPos.bottom, right: menuPos.right } }, onEdit && /* @__PURE__ */ React.createElement("button", { onClick: () => {
      onEdit();
      setMenuPos(null);
    } }, "Edit"), targets.map((t) => /* @__PURE__ */ React.createElement("button", { key: t, onClick: () => {
      onMove(t);
      setMenuPos(null);
    } }, "Move to ", META[t].label)), onPromote && /* @__PURE__ */ React.createElement("button", { onClick: () => {
      onPromote();
      setMenuPos(null);
    } }, "Make into project"), /* @__PURE__ */ React.createElement("button", { className: "late", onClick: () => {
      setMenuPos(null);
      onDelete();
    } }, "Delete")),
    document.body
  ))));
}
function TodayView({ items, archive, todayISO, pnameOf, reviewDue, onComplete, onToggleFocus, onStartPomo, onGoto, onEdit }) {
  const rows = todayRows(items, todayISO);
  const inbox = (items.inbox || []).length;
  return /* @__PURE__ */ React.createElement("div", { className: "home" }, /* @__PURE__ */ React.createElement("div", { className: "home-main" }, /* @__PURE__ */ React.createElement(TrainingCard, { items, archive, onOpen: () => onGoto("workout") }), /* @__PURE__ */ React.createElement(PhoneCalendarCard, null), /* @__PURE__ */ React.createElement("section", { "aria-label": "Tasks" }, /* @__PURE__ */ React.createElement("h2", null, "Tasks"), rows.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "panel" }, rows.map((i) => /* @__PURE__ */ React.createElement("div", { className: "row", key: i.id }, /* @__PURE__ */ React.createElement("button", { className: "tick", onClick: () => onComplete(i._list, { ...i }), title: "Mark done", "aria-label": "Mark done: " + i.title }), /* @__PURE__ */ React.createElement("button", { className: "row-main", onClick: () => onEdit(i._list, i), title: "Edit" }, /* @__PURE__ */ React.createElement("span", { className: "item-title" }, i.title), /* @__PURE__ */ React.createElement(ItemTags, { item: i, ov: i._kind === "overdue", wait: i._list === "waiting", pname: pnameOf(i) })), i._list === "next" && /* @__PURE__ */ React.createElement("span", { className: "row-acts" }, onStartPomo && /* @__PURE__ */ React.createElement("button", { className: "ibtn", onClick: () => onStartPomo(i), title: "Start a pomodoro", "aria-label": "Start a pomodoro: " + i.title }, /* @__PURE__ */ React.createElement(Ico, { n: "timer" })), /* @__PURE__ */ React.createElement(StarBtn, { on: i.focusDate === todayISO, title: i.title, onClick: () => onToggleFocus(i.id) }))))), /* @__PURE__ */ React.createElement("div", { className: "pick" }, rows.length === 0 && /* @__PURE__ */ React.createElement("span", null, "Nothing planned for today."), inbox > 0 && /* @__PURE__ */ React.createElement("button", { className: "link", onClick: () => onGoto("inbox") }, "Sort ", inbox, " in Inbox"), /* @__PURE__ */ React.createElement("button", { className: "link", onClick: () => onGoto("next") }, "Choose from Next")))), /* @__PURE__ */ React.createElement("div", { className: "home-side" }, /* @__PURE__ */ React.createElement(WeekCard, { items, archive, onOpen: () => onGoto("workout") }), reviewDue && /* @__PURE__ */ React.createElement("button", { className: "panel review-line", onClick: () => onGoto("review") }, /* @__PURE__ */ React.createElement(Ico, { n: "review" }), /* @__PURE__ */ React.createElement("span", null, "Weekly review is due"), /* @__PURE__ */ React.createElement("span", { className: "link" }, "Start"))));
}
const StarBtn = ({ on, title, onClick }) => /* @__PURE__ */ React.createElement("button", { className: "ibtn star" + (on ? " on" : ""), onClick, "aria-pressed": !!on, title: on ? "Remove from Today" : "Do today", "aria-label": (on ? "Remove from Today: " : "Do today: ") + title }, /* @__PURE__ */ React.createElement(Ico, { n: "star", fill: on }));
function PhoneCalendarCard() {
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
  if (!events) return /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost", style: { width: "100%", minHeight: 44, marginBottom: 14 }, onClick: () => AndroidWidget.askCalendar() }, "🗓 Show my calendar here");
  const today = events.filter((e) => e.day === 0), list = (today.length ? today : events).slice(0, 5);
  const time = (ms) => new Date(ms).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  return /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, today.length || !list.length ? "Coming up" : "Tomorrow"), /* @__PURE__ */ React.createElement("div", { className: "panel", style: { padding: "8px 14px" } }, !list.length && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, color: "var(--muted)" } }, "Nothing else on your calendar."), list.map((e, k) => {
    const on = !e.allDay && e.begin <= Date.now();
    return /* @__PURE__ */ React.createElement("div", { key: k, style: { display: "flex", gap: 10, padding: "5px 0", fontSize: 14, fontWeight: on ? 600 : 400 } }, /* @__PURE__ */ React.createElement("span", { style: { width: 100, whiteSpace: "nowrap", flexShrink: 0, color: on ? "var(--accent)" : "var(--muted)", fontVariantNumeric: "tabular-nums" } }, e.allDay ? "All day" : time(e.begin) + "–" + time(e.end)), /* @__PURE__ */ React.createElement("span", { style: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, e.title || "(No title)"));
  }), (today.length ? today : events).length > 5 && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", marginTop: 2 } }, "+", (today.length ? today : events).length - 5, " more")));
}
function DateClash({ start, due }) {
  return datesClash(start, due) ? /* @__PURE__ */ React.createElement("div", { role: "alert", style: { fontSize: 12, color: "var(--red)", marginTop: 3 } }, "Due is before the start date.") : null;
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
  const look = { work: ["var(--red-soft)", "var(--red)", "🍅"], rest: ["var(--ok-soft)", "var(--ok)", "☕"], break: ["var(--ok-soft)", "var(--ok)", "☕"], idle: ["var(--bg)", "var(--muted)", "🍅"] }[pomo.phase];
  const stopped = pomo.phase === "idle" || pomo.phase === "rest";
  const clockSize = stopped ? "min(13vw,30vh)" : "min(28vw,50vh)";
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      role: "timer",
      ref: box,
      tabIndex: big ? -1 : void 0,
      onKeyDown: (e) => {
        if (big && e.key === "Escape") setBig(false);
      },
      style: big ? { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, padding: 12, position: "fixed", inset: 0, zIndex: 150, outline: "none", background: look[0], color: look[1] } : { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 10px", padding: compact ? "4px 8px" : "8px 14px", background: look[0], color: look[1], borderBottom: "1px solid var(--line)", flexShrink: 0 }
    },
    /* @__PURE__ */ React.createElement("span", { style: { fontSize: big ? clockSize : compact ? 13 : 15, lineHeight: big ? 1 : void 0, fontWeight: 700, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" } }, !big && look[2] + " ", pomo.phase === "idle" ? "Break over" : pomo.phase === "rest" ? "Session done" : pomoClock(pomo.endsAt - Date.now())),
    /* @__PURE__ */ React.createElement("span", { style: big ? { maxWidth: "100%", fontSize: "max(14px,min(4vw,6vh))", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } : { flex: "1 1 90px", minWidth: 0, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, big && look[2] + " ", pomo.phase === "break" ? "Break — step away" : pomo.title),
    /* @__PURE__ */ React.createElement("div", { style: big ? { display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 10 } : { display: "contents" } }, pomo.done > 0 && /* @__PURE__ */ React.createElement("span", { title: "Sessions finished in this run", style: { fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" } }, "× ", pomo.done), pomo.phase === "work" && pomo.marks > 0 && /* @__PURE__ */ React.createElement("span", { title: "Thoughts captured during this session", style: { fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" } }, "’ ", pomo.marks), notif !== "granted" && /* @__PURE__ */ React.createElement(
      "button",
      {
        disabled: notif === "denied",
        onClick: () => {
          window.focus();
          Pomo.arm();
        },
        className: "btn btn-ghost btn-sm",
        title: notif === "denied" ? "Blocked: allow notifications for this site in the browser's settings" : "Get a notification when the timer ends. The prompt appears in the main window."
      },
      "🔕 ",
      notif === "denied" ? "Blocked" : "Turn on"
    ), pomo.phase === "rest" && [pomoBreakMs(pomo.done, config, Date.now()), ...[(config || POMO_DEFAULTS).short, (config || POMO_DEFAULTS).long].map((m) => m * 6e4).filter((ms) => ms !== pomoBreakMs(pomo.done, config, Date.now()))].map((ms, k) => /* @__PURE__ */ React.createElement("button", { key: ms, onClick: () => onBreak(ms), className: "btn btn-sm " + (k ? "btn-ghost" : "btn-pri"), title: k ? "Take this break instead of the suggested one" : void 0 }, k ? ms / 6e4 + " min" : "☕ Start " + ms / 6e4 + " min break")), (pomo.phase === "break" || pomo.phase === "rest") && /* @__PURE__ */ React.createElement("button", { onClick: onSkip, className: "btn btn-ghost btn-sm" }, "Skip"), pomo.phase === "idle" && /* @__PURE__ */ React.createElement("button", { onClick: onNext, className: "btn btn-pri btn-sm" }, "▶ Next"), /* @__PURE__ */ React.createElement("button", { onClick: () => setBig((b) => !b), title: big ? "Back to the small timer (Esc)" : "Enlarge the clock", "aria-label": big ? "Back to the small timer" : "Enlarge the clock", className: "ibtn", style: { fontSize: big ? 22 : 16, color: look[1], opacity: 0.7, padding: "0 4px" } }, big ? "⤡" : "⛶"), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: stop,
        title: "Stop (an unfinished session isn't counted)",
        "aria-label": "Stop timer",
        className: sure ? "btn btn-sm" : "ibtn",
        style: sure ? { background: "var(--red)", color: "var(--on-accent)", borderColor: "var(--red)" } : { fontSize: big ? 22 : 16, color: look[1], opacity: 0.7, padding: "0 4px" }
      },
      sure ? "Stop?" : "×"
    )),
    onCapture && pomo.phase === "work" && (!compact || big) && /* @__PURE__ */ React.createElement(
      "input",
      {
        value: thought,
        onChange: (e) => setThought(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && fire(),
        placeholder: compact ? "A thought? Enter sends it to the Inbox" : "Something on your mind? Enter sends it to the Inbox — keep going.",
        "aria-label": "Capture to Inbox",
        className: "in in-sm",
        style: big ? { width: "min(560px,100%)" } : { flex: "1 1 100%", minWidth: 0 }
      }
    )
  );
}
function ItemTags({ item, ov, wait, pname }) {
  const age = wait ? waitDays(item, Date.now()) : 0, n = pomoTotal(item);
  const bits = [
    item.dueDate && /* @__PURE__ */ React.createElement("span", { key: "d", className: ov ? "late" : "" }, ov ? "Overdue, " : "Due ", dayText(item.dueDate), item.dueTime ? " " + item.dueTime : ""),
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
function PomoTag({ item }) {
  const n = pomoTotal(item);
  if (!n) return null;
  const big = !item.doneAt && n >= POMO_SPLIT;
  return /* @__PURE__ */ React.createElement(Tag, { bg: big ? "var(--now-soft)" : "var(--red-soft)", c: big ? "var(--now)" : "var(--red)" }, "🍅 ", n, big ? " · break it down?" : "");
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
  const iconBtn = { background: "none", border: "none", cursor: "pointer", lineHeight: 1, padding: 0, flexShrink: 0, fontFamily: "inherit" };
  const special = renderView(tab, setTab);
  const card = tab === "inbox" && rows.length ? rows[rows.length - 1] : null;
  const listed = card ? rows.slice(0, -1) : rows;
  const waitingInbox = (tab === "today" || tab === "next") && (items.inbox || []).length;
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", height: "100vh", fontFamily: "inherit" } }, /* @__PURE__ */ React.createElement("nav", { style: { display: "flex", alignItems: "center", padding: "3px 4px", background: "var(--rail)", flexShrink: 0 } }, NAV.filter((v) => v !== "workout" && (v !== "chat" || Ai.enabled())).map((v) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: v,
      onClick: () => setTab(v),
      title: META[v].label,
      "aria-label": META[v].label,
      style: { ...iconBtn, flex: "1 1 0", minWidth: 0, padding: "3px 0", fontSize: 15, borderRadius: 5, position: "relative", background: tab === v ? "var(--accent-soft)" : "none" }
    },
    META[v].icon,
    count(v) > 0 && /* @__PURE__ */ React.createElement("span", { style: { position: "absolute", top: -1, right: 0, fontSize: 9.5, lineHeight: "12px", minWidth: 12, textAlign: "center", fontWeight: 700, color: "var(--on-accent)", background: v === "inbox" ? "var(--red)" : "var(--accent)", borderRadius: 8, padding: "0 3px" } }, count(v))
  )), canUndo && /* @__PURE__ */ React.createElement("button", { onClick: onUndo, title: "Undo", "aria-label": "Undo", style: { ...iconBtn, color: "var(--ink)", fontSize: 13, padding: "0 5px" } }, "↩"), /* @__PURE__ */ React.createElement("button", { onClick: onClose, title: "Back to the main window", "aria-label": "Back to the main window", style: { ...iconBtn, color: "var(--muted)", fontSize: 14, padding: "0 4px" } }, "⛶")), pomoBar, updateReady && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, padding: "3px 8px", background: "var(--accent)", color: "var(--accent-soft)", fontSize: 11, flexShrink: 0 } }, /* @__PURE__ */ React.createElement("span", { style: { flex: 1, minWidth: 0 } }, "🔄 A new version is ready."), /* @__PURE__ */ React.createElement("button", { onClick: onReload, style: { padding: "2px 8px", background: "var(--accent)", color: "var(--on-accent)", border: "none", borderRadius: 5, cursor: "pointer", fontSize: 11, fontWeight: 700 } }, "Refresh")), tab !== "chat" && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 4, padding: "4px 6px", background: "var(--surface)", borderBottom: "1px solid var(--line)", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: true,
      "data-capture": "",
      value: text,
      onChange: (e) => setText(e.target.value),
      onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && fire(),
      placeholder: "Capture a thought…",
      "aria-label": "Capture to Inbox",
      className: "in in-sm",
      style: { flex: 1, minWidth: 0, padding: "5px 9px", height: 28 }
    }
  ), onStartPomo && /* @__PURE__ */ React.createElement("button", { onClick: () => onStartPomo({ id: null, title: META[tab].label }), title: "Start a pomodoro on " + META[tab].label, "aria-label": "Start a pomodoro on " + META[tab].label, style: { ...iconBtn, fontSize: 16, padding: "0 3px" } }, "🍅")), special ? /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minHeight: 0, overflowY: "auto", padding: 6, background: "var(--surface)" } }, special) : /* @__PURE__ */ React.createElement("div", { style: { flex: 1, overflowY: "auto", background: "var(--surface)" } }, card && /* @__PURE__ */ React.createElement(FloatProcess, { key: card.id, item: card, total: rows.length, inbox, onSorted: () => setTab("chat") }), !card && rows.length === 0 && (waitingInbox ? /* @__PURE__ */ React.createElement("button", { onClick: () => setTab("inbox"), style: { ...iconBtn, display: "block", width: "100%", color: "var(--accent)", fontSize: 12, fontWeight: 600, padding: "16px 8px" } }, "📥 ", (items.inbox || []).length, " in the Inbox — turn them into next actions →") : /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", color: "var(--muted)", fontSize: 11, padding: "16px 8px" } }, META[tab].icon, " Nothing here.")), listed.map((i) => {
    const foc = i._list === "next" && i.focusDate === todayISO;
    const late = i.dueDate && i.dueDate < todayISO && i._list !== "done";
    const pname = pnameOf(i);
    return /* @__PURE__ */ React.createElement("div", { key: i.id, style: { display: "flex", alignItems: "center", gap: 6, padding: "4px 8px", borderBottom: "1px solid var(--bg)", fontSize: 12 } }, (i._list === "next" || i._list === "waiting") && /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => onComplete(i._list, i),
        title: "Mark done",
        "aria-label": "Mark done: " + i.title,
        className: "tick tick-s",
        style: { ...iconBtn, width: 16, height: 16, borderRadius: "50%", border: "2px solid var(--control)", background: "var(--surface)" }
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => onOpen(i._list),
        title: (pname ? pname + " · " : "") + i.title + " (open in the main window)",
        style: { ...iconBtn, flex: 1, minWidth: 0, fontSize: 12, textAlign: "left", color: late ? "var(--red)" : "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }
      },
      i.title
    ), i.dueDate && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 10.5, color: late ? "var(--red)" : "var(--muted)", flexShrink: 0 } }, dueLabel(i.dueDate, i.dueTime)), pomoTotal(i) > 0 && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 10.5, color: "var(--red)", flexShrink: 0 } }, "🍅", pomoTotal(i)), i._list === "next" && onStartPomo && /* @__PURE__ */ React.createElement("button", { onClick: () => onStartPomo(i), title: "Start a pomodoro", "aria-label": "Start a pomodoro: " + i.title, style: { ...iconBtn, fontSize: 14, padding: "0 2px" } }, "🍅"), i._list === "next" && /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => onToggleFocus(i.id),
        title: foc ? "Unfocus" : "Focus for today",
        "aria-label": (foc ? "Unfocus: " : "Focus for today: ") + i.title,
        style: { ...iconBtn, color: foc ? "var(--now)" : "var(--muted)", fontSize: 15, padding: "0 2px" }
      },
      foc ? "★" : "☆"
    ));
  })));
}
function FloatProcess({ item, total, inbox, onSorted }) {
  const [title, setTitle] = useState(item.title);
  const t = title.trim();
  const small = { padding: "3px 6px", fontSize: 10.5, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 5, cursor: "pointer", color: "var(--accent)", whiteSpace: "nowrap" };
  return /* @__PURE__ */ React.createElement("div", { style: { padding: "5px 6px", background: "var(--accent-soft)", borderBottom: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "var(--accent)", marginBottom: 3 } }, total, " to process · what's the next physical action?"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 4, marginBottom: 4 } }, /* @__PURE__ */ React.createElement(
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
  ), /* @__PURE__ */ React.createElement("button", { onClick: () => inbox.next(item, t), disabled: !t, title: "Make it a next action (Enter)", "aria-label": "Make it a next action", className: "btn btn-pri btn-sm" }, "⚡"), inbox.start && /* @__PURE__ */ React.createElement("button", { onClick: () => inbox.start(item, t), disabled: !t, title: "Make it a next action and start a pomodoro on it", "aria-label": "Make it a next action and start a pomodoro", className: "btn btn-ghost btn-sm" }, "🍅")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 3 } }, /* @__PURE__ */ React.createElement("button", { onClick: () => inbox.to(item, "done", { doneAt: ts() }), title: "Took under two minutes: already done", style: small }, "✓ Done"), /* @__PURE__ */ React.createElement("button", { onClick: () => inbox.to(item, "someday", {}), style: small }, "🌟 Someday"), /* @__PURE__ */ React.createElement("button", { onClick: () => inbox.to(item, "reference", {}), style: small }, "📁 Reference"), /* @__PURE__ */ React.createElement("button", { onClick: () => inbox.trash(item), title: "Trash", "aria-label": "Trash", style: small }, /* @__PURE__ */ React.createElement("span", { style: { filter: "grayscale(1) brightness(.55)" } }, "🗑")), /* @__PURE__ */ React.createElement("button", { onClick: () => inbox.more(item), title: "Project, waiting for, dates (opens the main window)", style: small }, "⋯ More"), inbox.sort && /* @__PURE__ */ React.createElement("button", { onClick: () => {
    inbox.sort();
    onSorted();
  }, title: "The Agent proposes for the whole inbox; nothing changes until you approve", style: small }, "✨ All")));
}
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function CalendarView({ compact, items, pnameOf, onComplete, onGoto, onEdit }) {
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  const todayISO = isoDate(today);
  const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState(todayISO);
  const byDate = {};
  DATED.forEach((l) => (items[l] || []).forEach((i) => {
    if (i.dueDate) (byDate[i.dueDate] = byDate[i.dueDate] || []).push({ ...i, _list: l, _kind: "due" });
    if (i.startDate) (byDate[i.startDate] = byDate[i.startDate] || []).push({ ...i, _list: l, _kind: "start" });
  }));
  const sortKey = (x) => x._kind === "start" ? "25:00" : x.dueTime || "24:00";
  Object.values(byDate).forEach((arr) => arr.sort((a, b) => sortKey(a).localeCompare(sortKey(b))));
  const y = cursor.getFullYear(), mo = cursor.getMonth();
  const startDow = (new Date(y, mo, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(y, mo + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < startDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(y, mo, d));
  while (cells.length % 7 !== 0) cells.push(null);
  const monthLabel = cursor.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const stepMonth = (n) => setCursor(new Date(y, mo + n, 1));
  const goToday = () => {
    setCursor(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelected(todayISO);
  };
  const selItems = byDate[selected] || [];
  const navBtn = { width: 30, height: 30, borderRadius: 8, border: "1px solid var(--line)", background: "var(--surface)", cursor: "pointer", color: "var(--muted)", fontSize: 14, lineHeight: 1 };
  const dot = { next: "var(--accent)", waiting: "var(--now)", projects: "var(--accent)", someday: "var(--muted)" };
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("button", { onClick: () => stepMonth(-1), style: navBtn, title: "Previous month" }, "‹"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 15, fontWeight: 700, minWidth: 148, textAlign: "center" } }, monthLabel), /* @__PURE__ */ React.createElement("button", { onClick: () => stepMonth(1), style: navBtn, title: "Next month" }, "›")), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: goToday,
      style: { padding: "6px 12px", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--muted)" }
    },
    "Today"
  )), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(7,minmax(0,1fr))", gap: compact ? 2 : 4, marginBottom: 4 } }, WEEKDAYS.map((w) => /* @__PURE__ */ React.createElement("div", { key: w, style: { fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".5px", textAlign: "center", padding: "2px 0" } }, w))), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(7,minmax(0,1fr))", gap: compact ? 2 : 4 } }, cells.map((d, idx) => {
    if (!d) return /* @__PURE__ */ React.createElement("div", { key: idx, style: { minHeight: compact ? 30 : 74, background: "var(--bg)", borderRadius: 8 } });
    const iso = isoDate(d);
    const dayList = byDate[iso] || [];
    const isToday = iso === todayISO;
    const isSel = iso === selected;
    const overdue = iso < todayISO;
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        key: idx,
        onClick: () => setSelected(iso),
        style: {
          minHeight: compact ? 30 : 74,
          textAlign: "left",
          padding: compact ? "1px" : "5px 6px",
          borderRadius: compact ? 6 : 8,
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          gap: 3,
          background: isSel ? "var(--accent-soft)" : "var(--surface)",
          border: `1px solid ${isSel ? "var(--accent)" : "var(--line)"}`,
          outline: "none"
        }
      },
      /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "center" } }, /* @__PURE__ */ React.createElement("span", { style: {
        fontSize: 12,
        fontWeight: 700,
        width: 20,
        height: 20,
        lineHeight: "20px",
        textAlign: "center",
        borderRadius: "50%",
        background: isToday ? "var(--accent)" : "transparent",
        color: isToday ? "var(--on-accent)" : "var(--muted)"
      } }, d.getDate())),
      /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: compact ? "row" : "column", justifyContent: compact ? "center" : "flex-start", gap: 2, overflow: "hidden" } }, dayList.slice(0, 3).map((i) => {
        const isStart = i._kind === "start";
        const od = overdue && !isStart;
        return /* @__PURE__ */ React.createElement(
          "div",
          {
            key: i.id + i._kind,
            title: (isStart ? "Starts: " : "") + i.title,
            style: {
              display: "flex",
              alignItems: "center",
              gap: 3,
              fontSize: 11,
              lineHeight: 1.2,
              color: od ? "var(--red)" : "var(--ink)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }
          },
          /* @__PURE__ */ React.createElement("span", { style: {
            width: 5,
            height: 5,
            borderRadius: "50%",
            flexShrink: 0,
            boxSizing: "border-box",
            background: isStart ? "transparent" : od ? "var(--red)" : dot[i._list] || "var(--muted)",
            border: isStart ? "1.5px solid var(--accent)" : "none"
          } }),
          !compact && /* @__PURE__ */ React.createElement("span", { style: { overflow: "hidden", textOverflow: "ellipsis" } }, !isStart && i.dueTime ? /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 700 } }, i.dueTime, " ") : null, i._list === "next" ? i.title.replace(/^\[[^\]]+\]\s*/, "") : i.title)
        );
      }), !compact && dayList.length > 3 && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "var(--muted)", fontWeight: 600 } }, "+", dayList.length - 3, " more"))
    );
  })), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 16, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 10, padding: "14px 16px" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: selItems.length ? 10 : 0 } }, (/* @__PURE__ */ new Date(selected + "T00:00")).toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long", year: "numeric" }), selected === todayISO && /* @__PURE__ */ React.createElement("span", { style: { marginLeft: 8, fontSize: 12, color: "var(--accent)", fontWeight: 700 } }, "TODAY")), selItems.length === 0 ? /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", fontStyle: "italic" } }, "Nothing scheduled.") : /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, selItems.map((i) => {
    const isStart = i._kind === "start";
    const ov = selected < todayISO && !isStart;
    const pname = pnameOf(i);
    const title = i.title;
    return /* @__PURE__ */ React.createElement(
      "div",
      {
        key: i.id + i._kind,
        style: { display: "flex", alignItems: "flex-start", gap: 10, padding: "11px 14px", border: `1px solid ${ov ? "var(--red)" : "var(--line)"}`, borderRadius: 9, background: ov ? "var(--surface)" : "var(--surface)" }
      },
      i._list !== "projects" ? /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => onComplete(i._list, { ...i }),
          title: "Mark done",
          style: { width: 18, height: 18, borderRadius: "50%", border: "2px solid var(--control)", background: "var(--surface)", cursor: "pointer", flexShrink: 0, marginTop: 1 },
          onMouseEnter: (e) => e.target.style.borderColor = "var(--accent)",
          onMouseLeave: (e) => e.target.style.borderColor = "var(--control)"
        }
      ) : /* @__PURE__ */ React.createElement("span", { style: { fontSize: 14, flexShrink: 0, marginTop: 1 } }, "📋"),
      /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, pname && /* @__PURE__ */ React.createElement("div", { className: "item-proj", style: { fontSize: 12, color: "var(--accent)", fontWeight: 600, marginBottom: 2 } }, pname), /* @__PURE__ */ React.createElement("div", { className: "item-title", style: { fontSize: 14, fontWeight: 500, wordBreak: "break-word" } }, title), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 5, marginTop: 4, flexWrap: "wrap", alignItems: "center" } }, /* @__PURE__ */ React.createElement(Tag, { bg: "var(--accent-soft)", c: "var(--accent)" }, META[i._list].label), i.context && i.context !== "@anywhere" && /* @__PURE__ */ React.createElement(Tag, { bg: "var(--accent-soft)", c: "var(--accent)" }, i.context), i.waitingFor && /* @__PURE__ */ React.createElement(Tag, { bg: "var(--now-soft)", c: "var(--now)" }, "👤 ", i.waitingFor), isStart && /* @__PURE__ */ React.createElement(Tag, { bg: "var(--accent-soft)", c: "var(--accent)" }, "🕒 starts"), !isStart && i.dueTime && /* @__PURE__ */ React.createElement(Tag, { bg: "var(--ok-soft)", c: "var(--ok)" }, "⏰ ", fmtTime(i.dueTime)), ov && /* @__PURE__ */ React.createElement(Tag, { bg: "var(--red-soft)", c: "var(--red)" }, "⚠️ overdue"))),
      onEdit && i._list !== "reference" && /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => onEdit(i._list, i),
          title: "Edit",
          style: { background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: 14, lineHeight: 1, padding: "0 2px", flexShrink: 0 },
          onMouseEnter: (e) => e.currentTarget.style.color = "var(--accent)",
          onMouseLeave: (e) => e.currentTarget.style.color = "var(--muted)"
        },
        "✎"
      ),
      /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => onGoto(i._list),
          title: "Open " + META[i._list].label,
          style: { background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: 14, lineHeight: 1, padding: "0 2px", flexShrink: 0 },
          onMouseEnter: (e) => e.currentTarget.style.color = "var(--accent)",
          onMouseLeave: (e) => e.currentTarget.style.color = "var(--muted)"
        },
        "↗"
      )
    );
  }))));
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
    { name: "1 · Get clear", key: "clear", color: "var(--accent)", steps: [
      { k: "collect", label: "Collect loose papers & materials", hint: "Round up stray notes, receipts, cards — drop them in your Inbox." },
      { k: "inbox", label: "Sort your Inbox to zero", hint: "Decide what each item is and where it belongs — don't put anything back.", goto: "inbox", count: inbox, danger: inbox > 0, note: inbox === 0 ? "empty ✓" : null },
      { k: "mind", label: "Empty your head", hint: "Capture any uncaptured commitments, ideas, or open loops." }
    ] },
    { name: "2 · Get current", key: "current", color: "var(--accent)", steps: [
      { k: "next", label: "Review Next", hint: "Tick off completed ones; is each still the real next step?", goto: "next", count: nextC },
      { k: "cal", label: "Review Calendar — past & upcoming", hint: "Check last week for loose ends, the week ahead for commitments.", goto: "calendar", count: overdue + upcoming, danger: overdue > 0, note: overdue > 0 ? `${overdue} overdue` : null },
      { k: "waiting", label: "Review Waiting", hint: "Anyone to follow up on or nudge?", goto: "waiting", count: waiting.length, note: staleWait > 0 ? `${staleWait} over a week old` : null },
      { k: "projects", label: "Review Projects", hint: "Every active project needs a defined next action.", goto: "projects", count: projects.length, danger: stalled.length > 0, note: stalled.length > 0 ? `${stalled.length} stalled` : null },
      { k: "someday", label: "Review Someday", hint: "Anything ready to activate? Anything to let go?", goto: "someday", count: someC }
    ] },
    { name: "3 · Get creative", key: "creative", color: "var(--ok)", steps: [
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
  const lastTxt = reviewedAt ? daysSinceReview === 0 ? "Last reviewed today 🎉" : `Last reviewed ${daysSinceReview} day${daysSinceReview === 1 ? "" : "s"} ago` : "You haven't run a Weekly Review yet";
  return /* @__PURE__ */ React.createElement("div", { style: { maxWidth: 1180, margin: "0 auto" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: 6, marginBottom: 4 } }, /* @__PURE__ */ React.createElement("span", null), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: daysSinceReview >= 7 || daysSinceReview === null ? "var(--now)" : "var(--muted)" } }, lastTxt)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--muted)" } }, "The habit that keeps your system trustworthy. Walk each step, then mark it complete.", pomoWeek > 0 && ` 🍅 ${pomoWeek} focused sessions in the last 7 days.`), onSetReviewDay && /* @__PURE__ */ React.createElement("label", { style: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--muted)", whiteSpace: "nowrap" } }, "Review day", /* @__PURE__ */ React.createElement(
    "select",
    {
      className: "in in-sm",
      value: reviewDay,
      onChange: (e) => onSetReviewDay(Number(e.target.value)),
      title: "The reminder appears from this day each week until you complete the review"
    },
    WD.map((d, i) => /* @__PURE__ */ React.createElement("option", { key: i, value: i }, d))
  ))), ai && (ai.active ? /* @__PURE__ */ React.createElement(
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
  ) : /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => ai.onRun(facts),
      disabled: !ai.online,
      title: ai.online ? "" : "Offline — Claude needs a connection",
      style: {
        width: "100%",
        padding: "10px 12px",
        marginBottom: 14,
        textAlign: "left",
        background: ai.online ? "var(--accent-soft)" : "var(--bg)",
        border: `1.5px solid ${ai.online ? "var(--line)" : "var(--line)"}`,
        borderRadius: 9,
        cursor: ai.online ? "pointer" : "default",
        fontSize: 13,
        fontWeight: 600,
        color: ai.online ? "var(--accent)" : "var(--muted)"
      }
    },
    "✨ Coach me through this review",
    /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: ai.online ? "var(--accent)" : "var(--control)", marginTop: 2 } }, "Reads your lists and says what actually needs attention — nothing changes without your OK")
  )), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { flex: 1, height: 8, background: "var(--line)", borderRadius: 20, overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { style: { width: `${pct}%`, height: "100%", background: pct === 100 ? "var(--ok)" : "var(--accent)", transition: "width .2s" } })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--muted)", minWidth: 78, textAlign: "right" } }, completed, "/", allSteps.length, " steps")), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 14, alignItems: "start", marginBottom: 18 } }, phases.map((ph) => /* @__PURE__ */ React.createElement("div", { key: ph.name, style: { border: "1px solid var(--line)", borderRadius: 12, background: "var(--bg)", padding: 14, display: "flex", flexDirection: "column", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: ph.color, textTransform: "uppercase", letterSpacing: ".8px", borderBottom: "1px solid var(--line)", paddingBottom: 7 } }, ph.name), obsFor(ph.key).map((o, k) => /* @__PURE__ */ React.createElement("div", { key: "obs" + k, style: {
    fontSize: 12,
    color: "var(--accent)",
    background: "var(--accent-soft)",
    border: "1px solid var(--line)",
    borderRadius: 8,
    padding: "8px 10px",
    lineHeight: 1.5
  } }, "✨ ", o.text)), ph.steps.map((s) => {
    const on = !!done[s.k];
    return /* @__PURE__ */ React.createElement(
      "div",
      {
        key: s.k,
        style: { display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 12px", border: `1px solid ${on ? "var(--ok)" : "var(--line)"}`, borderRadius: 9, background: on ? "var(--ok-soft)" : "var(--surface)" }
      },
      /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => toggle(s.k),
          title: on ? "Mark not done" : "Mark done",
          style: { width: 18, height: 18, borderRadius: "50%", border: `2px solid ${on ? "var(--ok)" : "var(--control)"}`, background: on ? "var(--ok)" : "var(--surface)", color: "var(--on-accent)", cursor: "pointer", flexShrink: 0, marginTop: 1, fontSize: 12, lineHeight: 1, padding: 0 }
        },
        on ? "✓" : ""
      ),
      /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 500, textDecoration: on ? "line-through" : "none", color: on ? "var(--muted)" : "var(--ink)" } }, s.label), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", marginTop: 2, lineHeight: 1.45 } }, s.hint), (s.count !== void 0 || s.note) && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 5, marginTop: 5, flexWrap: "wrap", alignItems: "center" } }, s.count !== void 0 && /* @__PURE__ */ React.createElement(Tag, { bg: "var(--accent-soft)", c: "var(--accent)" }, s.count, " item", s.count === 1 ? "" : "s"), s.note && /* @__PURE__ */ React.createElement(Tag, { bg: s.danger ? "var(--red-soft)" : "var(--ok-soft)", c: s.danger ? "var(--red)" : "var(--ok)" }, s.note)), s.goto && /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => onGoto(s.goto),
          title: "Open " + (META[s.goto]?.label || s.goto),
          className: "btn btn-ghost btn-sm",
          style: { marginTop: 7, whiteSpace: "nowrap" }
        },
        "Open →"
      ))
    );
  })))), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: finish,
      style: { width: "100%", padding: "12px", background: pct === 100 ? "var(--ok)" : "var(--accent)", color: "var(--on-accent)", border: "none", borderRadius: 9, cursor: "pointer", fontSize: 14, fontWeight: 700, marginTop: 4 }
    },
    pct === 100 ? "✓ Complete Weekly Review" : "Mark Weekly Review complete"
  ), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", textAlign: "center", marginTop: 8 } }, "Completing resets the 7-day clock and clears the “due” reminder."));
}
function CompleteModal({ item, list, pname, ctxs, onConfirm, onClose }) {
  const [phase, setPhase] = useState(pname ? "decide" : "simple");
  const [nextTitle, setNextTitle] = useState("");
  const [nextCtx, setNextCtx] = useState(item.context || "@anywhere");
  const [nextDue, setNextDue] = useState("");
  const [waitingFor, setWaitingFor] = useState("");
  const overlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 };
  const box = { background: "var(--surface)", borderRadius: 14, padding: 22, width: 420, maxWidth: "92vw", maxHeight: "92vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,.2)" };
  if (phase === "simple") return /* @__PURE__ */ React.createElement("div", { style: overlay, onMouseDown: (e) => e.target === e.currentTarget && onClose() }, /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 5 } }, "Mark as done?"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", marginBottom: 16, fontStyle: "italic" } }, '"', item.title, '"'), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => onConfirm("later", null),
      style: { flex: 1, padding: "9px", background: "var(--ok)", color: "var(--on-accent)", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 600 }
    },
    "✓ Done"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: onClose,
      style: { flex: 1, padding: "9px", background: "transparent", border: "1px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 14, color: "var(--muted)" }
    },
    "Cancel"
  ))));
  if (phase === "decide") return /* @__PURE__ */ React.createElement("div", { style: overlay, onMouseDown: (e) => e.target === e.currentTarget && onClose() }, /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 4 } }, "Action complete ✓"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", marginBottom: 12, fontStyle: "italic" } }, '"', item.title, '"'), /* @__PURE__ */ React.createElement("div", { style: { background: "var(--accent-soft)", border: "1px solid var(--line)", borderRadius: 8, padding: "8px 12px", marginBottom: 14, fontSize: 13, color: "var(--accent)" } }, "📋 ", /* @__PURE__ */ React.createElement("strong", null, pname), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 3, fontSize: 12, color: "var(--accent)", fontStyle: "italic" } }, "GTD: every project must always have a defined next action.")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 8 } }, "What's next for this project?"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 7 } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setPhase("define"),
      style: { padding: "11px 13px", background: "var(--accent-soft)", border: "1.5px solid var(--accent)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--accent)", textAlign: "left" }
    },
    "⚡ Define the next action now",
    /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--accent)", marginTop: 2 } }, "Recommended — keeps the project moving")
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => onConfirm("close", null),
      style: { padding: "11px 13px", background: "var(--ok-soft)", border: "1.5px solid var(--ok)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--ok)", textAlign: "left" }
    },
    "🎉 Project is complete — close it",
    /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--ok)", marginTop: 2 } }, "The outcome has been fully achieved")
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setPhase("waiting"),
      style: { padding: "11px 13px", background: "var(--accent-soft)", border: "1.5px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--accent)", textAlign: "left" }
    },
    "⏳ Waiting for someone/something",
    /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--accent)", marginTop: 2 } }, "The ball is in someone else's court")
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => onConfirm("someday", null),
      style: { padding: "11px 13px", background: "var(--bg)", border: "1.5px solid var(--muted)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--muted)", textAlign: "left" }
    },
    "💤 Move to Someday/Maybe",
    /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--muted)", marginTop: 2 } }, "Not a current priority — its other next actions are parked with it")
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => onConfirm("later", null),
      style: { padding: "11px 13px", background: "var(--now-soft)", border: "1.5px solid var(--now)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--now)", textAlign: "left" }
    },
    "🔄 Decide at next Weekly Review",
    /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--now)", marginTop: 2 } }, "⚠️ Project will appear as stalled until then")
  )), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: onClose,
      style: { marginTop: 10, width: "100%", padding: "8px", background: "transparent", border: "1px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 13, color: "var(--muted)" }
    },
    "Cancel"
  )));
  if (phase === "define") return /* @__PURE__ */ React.createElement("div", { style: overlay, onMouseDown: (e) => e.target === e.currentTarget && onClose() }, /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setPhase("decide"),
      style: { background: "none", border: "none", cursor: "pointer", color: "var(--accent)", fontSize: 13, marginBottom: 12, padding: 0 }
    },
    "← Back"
  ), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 3 } }, "Next action for: ", /* @__PURE__ */ React.createElement("span", { style: { color: "var(--accent)" } }, pname)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 12 } }, "What is the very next ", /* @__PURE__ */ React.createElement("em", null, "physical, visible"), " action?"), /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: true,
      value: nextTitle,
      onChange: (e) => setNextTitle(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter" && nextTitle.trim()) onConfirm("next", { ...mk(nextTitle.trim()), projectId: item.projectId, context: nextCtx, dueDate: nextDue });
      },
      placeholder: "e.g. Gọi điện cho anh Sơn về tiến độ",
      style: { width: "100%", padding: "8px 10px", border: "1px solid var(--control)", borderRadius: 8, fontSize: 14, outline: "none", marginBottom: 8 }
    }
  ), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 4 } }, "Context"), /* @__PURE__ */ React.createElement(
    "select",
    {
      value: nextCtx,
      onChange: (e) => setNextCtx(e.target.value),
      style: { width: "100%", padding: "7px 9px", border: "1px solid var(--control)", borderRadius: 7, fontSize: 13, background: "var(--surface)" }
    },
    ctxs.map((c) => /* @__PURE__ */ React.createElement("option", { key: c }, c))
  )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 4 } }, "Due date"), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "date",
      value: nextDue,
      onChange: (e) => setNextDue(e.target.value),
      style: { width: "100%", padding: "7px 9px", border: "1px solid var(--control)", borderRadius: 7, fontSize: 13 }
    }
  ))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        if (nextTitle.trim()) onConfirm("next", { ...mk(nextTitle.trim()), projectId: item.projectId, context: nextCtx, dueDate: nextDue });
      },
      disabled: !nextTitle.trim(),
      style: { flex: 1, padding: "9px", background: nextTitle.trim() ? "var(--accent)" : "var(--line)", color: nextTitle.trim() ? "var(--on-accent)" : "var(--muted)", border: "none", borderRadius: 8, cursor: nextTitle.trim() ? "pointer" : "default", fontSize: 14, fontWeight: 600 }
    },
    "✓ Done & add next action"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: onClose,
      style: { flex: 1, padding: "9px", background: "transparent", border: "1px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 14, color: "var(--muted)" }
    },
    "Cancel"
  ))));
  if (phase === "waiting") return /* @__PURE__ */ React.createElement("div", { style: overlay, onMouseDown: (e) => e.target === e.currentTarget && onClose() }, /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setPhase("decide"),
      style: { background: "none", border: "none", cursor: "pointer", color: "var(--accent)", fontSize: 13, marginBottom: 12, padding: 0 }
    },
    "← Back"
  ), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 3 } }, "Waiting for: ", /* @__PURE__ */ React.createElement("span", { style: { color: "var(--accent)" } }, pname)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 12 } }, "What or who are you waiting for before this project can move forward?"), /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: true,
      value: waitingFor,
      onChange: (e) => setWaitingFor(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter" && waitingFor.trim()) onConfirm("waiting", { waitingFor: waitingFor.trim() });
      },
      placeholder: "e.g. John's approval on the proposal",
      style: { width: "100%", padding: "8px 10px", border: "1px solid var(--control)", borderRadius: 8, fontSize: 14, outline: "none", marginBottom: 14 }
    }
  ), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        if (waitingFor.trim()) onConfirm("waiting", { waitingFor: waitingFor.trim() });
      },
      disabled: !waitingFor.trim(),
      style: { flex: 1, padding: "9px", background: waitingFor.trim() ? "var(--accent)" : "var(--line)", color: waitingFor.trim() ? "var(--on-accent)" : "var(--muted)", border: "none", borderRadius: 8, cursor: waitingFor.trim() ? "pointer" : "default", fontSize: 14, fontWeight: 600 }
    },
    "⏳ Add to Waiting For"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: onClose,
      style: { flex: 1, padding: "9px", background: "transparent", border: "1px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 14, color: "var(--muted)" }
    },
    "Cancel"
  ))));
  return null;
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
  const box = { border: "1px solid var(--line)", background: "var(--accent-soft)", borderRadius: 9, padding: "11px 13px", marginBottom: 10 };
  if (busy) return /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--accent)", fontWeight: 600 } }, "✨ Asking Claude… ", secs > 2 ? `${secs}s` : ""), secs > 20 && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--accent)", marginTop: 4, lineHeight: 1.5 } }, "Longer than usual. It gives up at 60s — check DevTools → Network → “messages” if this repeats."), onCancel && /* @__PURE__ */ React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm", style: { marginTop: 8 } }, "Cancel"));
  if (error) return /* @__PURE__ */ React.createElement("div", { style: { ...box, borderColor: "var(--red)", background: "var(--red-soft)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--red)", lineHeight: 1.5 } }, error), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, marginTop: 8 } }, onRetry && /* @__PURE__ */ React.createElement("button", { onClick: onRetry, className: "btn btn-pri btn-sm" }, "Try again"), onCancel && /* @__PURE__ */ React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm" }, "Dismiss")));
  if (!rows.length && !(notes || []).length) return null;
  return /* @__PURE__ */ React.createElement("div", { style: box }, (notes || []).map((n, k) => /* @__PURE__ */ React.createElement("div", { key: k, style: { fontSize: 13, color: "var(--accent)", lineHeight: 1.5, marginBottom: 6 } }, n)), rows.map((r) => {
    const op = (ops || [])[r.i] || {};
    return /* @__PURE__ */ React.createElement("label", { key: r.i, style: {
      display: "flex",
      gap: 8,
      alignItems: "flex-start",
      padding: "5px 0",
      cursor: r.ok ? "pointer" : "default",
      opacity: r.ok ? 1 : 0.5
    } }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "checkbox",
        disabled: !r.ok,
        checked: r.ok && !off[r.i],
        onChange: () => setOff((o) => ({ ...o, [r.i]: !o[r.i] })),
        style: { marginTop: 2 }
      }
    ), /* @__PURE__ */ React.createElement("span", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("span", { style: { fontSize: 13, color: "var(--ink)" } }, r.effect || op.op), !r.ok && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 12, color: "var(--red)", marginLeft: 6 } }, "— skipped: ", AI_REASON[r.reason] || r.reason), op.why && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginTop: 1 } }, op.why), r.ok && r.clamped && r.clamped.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--now)", marginTop: 1 } }, "ignored: ", r.clamped.join(", "))));
  }), rows.length ? /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, marginTop: 9 } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => onApply(chosen),
      disabled: !chosen.length,
      style: {
        flex: 1,
        padding: "8px",
        border: "none",
        borderRadius: 7,
        fontSize: 13,
        fontWeight: 600,
        background: chosen.length ? "var(--accent)" : "var(--line)",
        color: chosen.length ? "var(--on-accent)" : "var(--muted)",
        cursor: chosen.length ? "pointer" : "default"
      }
    },
    applyLabel || "Apply",
    " ",
    chosen.length ? `${chosen.length} of ${rows.length}` : ""
  ), onCancel && /* @__PURE__ */ React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm" }, "Discard")) : /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, marginTop: 4 } }, onRetry && /* @__PURE__ */ React.createElement("button", { onClick: onRetry, className: "btn btn-ghost btn-sm" }, "Ask again"), onCancel && /* @__PURE__ */ React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm" }, "Dismiss")));
}
function AiModal({ title, subtitle, ai }) {
  const overlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 };
  const box = { background: "var(--surface)", borderRadius: 14, padding: 22, width: 460, maxWidth: "92vw", maxHeight: "92vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,.2)" };
  return /* @__PURE__ */ React.createElement("div", { style: overlay, onMouseDown: (e) => e.target === e.currentTarget && ai.onClose() }, /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 4 } }, title), subtitle && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", marginBottom: 12, fontStyle: "italic" } }, '"', subtitle, '"'), /* @__PURE__ */ React.createElement(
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
  ), /* @__PURE__ */ React.createElement("button", { onClick: ai.onClose, className: "btn btn-ghost btn-sm", style: { width: "100%" } }, "Close")));
}
function useAgentSession(items, archive, pomo) {
  const [msgs, setMsgs] = useState(() => {
    try {
      const m = JSON.parse(localStorage.getItem(AGENT_LS));
      return Array.isArray(m) ? m : [];
    } catch {
      return [];
    }
  });
  const [step, setStep] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [cost, setCost] = useState(0);
  const [proposal, setProposal] = useState(null);
  const [attached, setAttached] = useState([]);
  const abort = React.useRef(null);
  useEffect(() => {
    try {
      localStorage.setItem(AGENT_LS, JSON.stringify(msgs.slice(-AGENT_KEEP)));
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
      style: { width: "auto", maxWidth: "100%", fontSize: compact ? 11 : 12, padding: compact ? "1px 2px" : void 0 }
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
  const bubble = (role, text, k) => /* @__PURE__ */ React.createElement("div", { key: k, style: { display: "flex", justifyContent: role === "user" ? "flex-end" : "flex-start", marginBottom: compact ? 5 : 8 } }, /* @__PURE__ */ React.createElement("div", { style: {
    maxWidth: compact ? "92%" : "82%",
    padding: compact ? "5px 8px" : "9px 12px",
    borderRadius: compact ? 9 : 12,
    fontSize: compact ? 12 : 13,
    lineHeight: 1.5,
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    background: role === "user" ? "var(--accent)" : "var(--surface)",
    color: role === "user" ? "var(--on-accent)" : "var(--ink)",
    border: role === "user" ? "none" : "1px solid var(--line)"
  } }, text));
  return /* @__PURE__ */ React.createElement("div", { style: { maxWidth: 760, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", height: "100%" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6, flexWrap: "wrap", marginBottom: compact ? 4 : 10 } }, !compact && /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0, fontSize: 13, color: "var(--muted)" } }, "It reads your whole system and proposes changes. Nothing changes until you approve."), /* @__PURE__ */ React.createElement(ModelSelect, { compact, value: model, onChange: onModel }), canAttach && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("input", { ref: filePick, type: "file", multiple: true, onChange: onPick, style: { display: "none" } }), /* @__PURE__ */ React.createElement("input", { ref: dirPick, type: "file", webkitdirectory: "", onChange: onPick, style: { display: "none" } }), /* @__PURE__ */ React.createElement("button", { onClick: () => filePick.current.click(), className: "btn btn-ghost btn-sm", title: "Let the agent read files" }, "📎 Files"), /* @__PURE__ */ React.createElement("button", { onClick: () => dirPick.current.click(), className: "btn btn-ghost btn-sm", title: "Let the agent read a folder. Hidden files are left out." }, "📁 Folder")), /* @__PURE__ */ React.createElement("button", { onClick: () => setCtxText(ctxText === null ? items.agentContext || "" : null), className: "btn btn-ghost btn-sm", title: "What it knows", "aria-label": "What it knows" }, compact ? "🧠" : "🧠 What it knows"), started && /* @__PURE__ */ React.createElement("button", { onClick: agent.clear, disabled: busy, className: "btn btn-ghost btn-sm" }, "New chat")), ctxText !== null && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 10 } }, /* @__PURE__ */ React.createElement(
    "textarea",
    {
      value: ctxText,
      onChange: (e) => setCtxText(e.target.value),
      rows: compact ? 3 : 5,
      className: "in in-sm",
      style: { width: "100%", resize: "vertical", fontFamily: "inherit" },
      placeholder: "Who you are, what matters now, how you want it to help. Follows you to all your devices.",
      "aria-label": "What the agent knows about you"
    }
  ), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, marginTop: 6 } }, /* @__PURE__ */ React.createElement("button", { onClick: () => {
    onSaveContext(ctxText);
    setCtxText(null);
  }, className: "btn btn-pri btn-sm" }, "Save"), /* @__PURE__ */ React.createElement("button", { onClick: () => setCtxText(null), className: "btn btn-ghost btn-sm" }, "Cancel"))), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minHeight: 0, overflowY: "auto", marginBottom: compact ? 5 : 12, display: "flex", flexDirection: "column", justifyContent: started ? "flex-start" : "flex-end" } }, !started && /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", fontSize: compact ? 14 : 22, fontWeight: 700, color: "var(--ink)" } }, "What should we look at?"), msgs.map((m, k) => bubble(m.role, m.content, k)), busy && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 8 } }, step ? `reading: ${step}…` : "thinking…"), error && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--red)", padding: "8px 0" } }, error), proposal && /* @__PURE__ */ React.createElement(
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
  ), /* @__PURE__ */ React.createElement("div", { ref: foot })), agent.attached.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0, marginBottom: 6, fontSize: compact ? 10 : 11, color: "var(--muted)" } }, /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, "📎 ", agent.attached.length, " file", agent.attached.length === 1 ? "" : "s", ", ", attachSize(agent.attached.reduce((n, e) => n + e.size, 0)), ". The names and whatever it reads go to Anthropic."), /* @__PURE__ */ React.createElement("button", { onClick: agent.detach, disabled: busy, className: "btn btn-ghost btn-sm" }, "Remove")), /* @__PURE__ */ React.createElement("div", { className: "agent-box", style: {
    display: "flex",
    alignItems: "flex-end",
    gap: 8,
    flexShrink: 0,
    background: "var(--surface)",
    border: "1px solid var(--control)",
    borderRadius: compact ? 10 : 16,
    padding: compact ? "4px 4px 4px 9px" : "12px 12px 12px 16px",
    boxShadow: compact ? "none" : "0 4px 16px rgba(15,23,42,.08)"
  } }, /* @__PURE__ */ React.createElement(
    "textarea",
    {
      ref: input,
      autoFocus: !window.matchMedia("(pointer:coarse)").matches,
      rows: compact ? 1 : 2,
      value: draft,
      placeholder: canAttach ? "Ask, or tell it what to do… (paste a screenshot to show it)" : "Ask, or tell it what to do…",
      "aria-label": "Message to the agent",
      style: { flex: 1, minWidth: 0, border: "none", outline: "none", resize: "none", background: "transparent", color: "var(--ink)", fontFamily: "inherit", fontSize: compact ? 12.5 : 15, lineHeight: 1.45, padding: compact ? "3px 0" : 0 },
      onChange: (e) => setDraft(e.target.value),
      onPaste,
      onKeyDown: (e) => {
        if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
          e.preventDefault();
          submit();
        }
      }
    }
  ), busy ? /* @__PURE__ */ React.createElement("button", { onClick: agent.stop, className: "btn btn-ghost btn-sm" }, "Stop") : /* @__PURE__ */ React.createElement("button", { onClick: submit, disabled: !draft.trim(), className: "btn btn-pri btn-sm" }, "Send")), !started && /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minHeight: 0, overflow: "hidden", paddingTop: 12, textAlign: "center", fontSize: 13, color: "var(--muted)", lineHeight: 1.7 } }, !compact && /* @__PURE__ */ React.createElement(React.Fragment, null, "Try: “what should I do in the next hour?” · “turn my inbox into next actions” · “which projects haven't moved?” · “how many pomodoros did I spend on the report?”")), cost > 0 && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginTop: compact ? 2 : 6, textAlign: "right" } }, "≈ $", cost.toFixed(3), " this session"));
}
function PromoteModal({ item, onConfirm, onClose }) {
  const actionText = item.title;
  const [outcome, setOutcome] = useState("");
  const can = outcome.trim();
  const confirm = () => {
    if (can) onConfirm(outcome.trim());
  };
  return /* @__PURE__ */ React.createElement("div", { className: "ov", onMouseDown: (e) => e.target === e.currentTarget && onClose() }, /* @__PURE__ */ React.createElement("div", { className: "mbox" }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 3 } }, "Make into a project"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 14 } }, "GTD: a project is a multi-step outcome. This action stays on as its first next action."), /* @__PURE__ */ React.createElement("div", { style: { background: "var(--accent-soft)", border: "1px solid var(--line)", borderRadius: 8, padding: "8px 12px", marginBottom: 14, fontSize: 13, color: "var(--accent)" } }, "⚡ ", /* @__PURE__ */ React.createElement("strong", null, actionText)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 6 } }, 'Project outcome — what does "done" look like?'), /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: true,
      className: "in",
      style: { marginBottom: 14 },
      value: outcome,
      onChange: (e) => setOutcome(e.target.value),
      onKeyDown: (e) => e.key === "Enter" && can && confirm(),
      placeholder: "e.g. Bathroom leak fully fixed"
    }
  ), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement("button", { onClick: confirm, disabled: !can, className: "btn btn-pri", style: { flex: 1 } }, "📋 Create project"), /* @__PURE__ */ React.createElement("button", { onClick: onClose, className: "btn btn-ghost", style: { flex: 1 } }, "Cancel"))));
}
function EditModal({ item, list, ctxs, projects, onConfirm, onClose }) {
  const [title, setTitle] = useState(item.title);
  const [projectId, setProjectId] = useState(item.projectId || "");
  const [context, setContext] = useState(item.context || "@anywhere");
  const [dueDate, setDueDate] = useState(item.dueDate || "");
  const [dueTime, setDueTime] = useState(item.dueTime || "");
  const [startDate, setStartDate] = useState(item.startDate || "");
  const [waitingFor, setWaitingFor] = useState(item.waitingFor || "");
  const [energy, setEnergy] = useState(item.energy || "");
  const [time, setTime] = useState(item.time || "");
  const [note, setNote] = useState(item.note || "");
  const can = title.trim() && !datesClash(startDate, dueDate);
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
    if (can) onConfirm({ title: title.trim(), note: note.trim(), projectId: resolvePid(), context, dueDate, dueTime: dueDate ? dueTime : "", startDate, waitingFor: waitingFor.trim(), energy, time });
  };
  const lbl = { marginBottom: 6 };
  return /* @__PURE__ */ React.createElement("div", { className: "ov", onMouseDown: (e) => e.target === e.currentTarget && onClose() }, /* @__PURE__ */ React.createElement("div", { className: "mbox" }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 14 } }, "Edit ", META[list]?.label || "item"), /* @__PURE__ */ React.createElement("div", { className: "slabel", style: lbl }, list === "projects" ? "Project outcome" : "Title"), /* @__PURE__ */ React.createElement(
    "input",
    {
      autoFocus: true,
      className: "in",
      style: { marginBottom: 14 },
      value: title,
      onChange: (e) => setTitle(e.target.value),
      onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && can && confirm()
    }
  ), /* @__PURE__ */ React.createElement("div", { className: "slabel", style: lbl }, "Note ", /* @__PURE__ */ React.createElement("span", { style: { textTransform: "none", fontWeight: 400, color: "var(--muted)" } }, "· details, links, what was agreed")), /* @__PURE__ */ React.createElement("textarea", { className: "in", rows: list === "reference" ? 6 : 2, style: { marginBottom: 14, resize: "vertical", fontFamily: "inherit" }, value: note, onChange: (e) => setNote(e.target.value) }), showProj && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "slabel", style: lbl }, "Project"), /* @__PURE__ */ React.createElement("select", { className: "in", style: { marginBottom: 14 }, value: projectId, onChange: (e) => setProjectId(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "" }, "— none —"), (projects || []).map((p) => /* @__PURE__ */ React.createElement("option", { key: p.id, value: p.id }, p.title)), projectId && !(projects || []).some((p) => String(p.id) === String(projectId)) && /* @__PURE__ */ React.createElement("option", { value: projectId }, "📋 (current link)"))), showCtx && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "slabel", style: lbl }, "Context"), /* @__PURE__ */ React.createElement("select", { className: "in", style: { marginBottom: 14 }, value: context, onChange: (e) => setContext(e.target.value) }, ctxs.map((c) => /* @__PURE__ */ React.createElement("option", { key: c }, c))), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "slabel", style: lbl }, "Energy"), /* @__PURE__ */ React.createElement("select", { className: "in", value: energy, onChange: (e) => setEnergy(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "" }, "—"), ENERGIES.map((en) => /* @__PURE__ */ React.createElement("option", { key: en, value: en }, "🔋 ", en)))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "slabel", style: lbl }, "Time needed"), /* @__PURE__ */ React.createElement("select", { className: "in", value: time, onChange: (e) => setTime(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "" }, "—"), TIMES.map((t) => /* @__PURE__ */ React.createElement("option", { key: t, value: t }, "⏱ ", t)))))), showWait && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "slabel", style: lbl }, "Waiting for whom?"), /* @__PURE__ */ React.createElement("input", { className: "in", style: { marginBottom: 14 }, value: waitingFor, onChange: (e) => setWaitingFor(e.target.value) })), showDue && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "slabel", style: lbl }, "Start date (defer until)"), /* @__PURE__ */ React.createElement("input", { className: "in", style: { marginBottom: 14 }, type: "date", value: startDate, onChange: (e) => setStartDate(e.target.value) }), /* @__PURE__ */ React.createElement("div", { className: "slabel", style: lbl }, "Due date"), /* @__PURE__ */ React.createElement("input", { className: "in", style: { marginBottom: dueDate ? 8 : 14 }, type: "date", value: dueDate, onChange: (e) => {
    setDueDate(e.target.value);
    if (!e.target.value) setDueTime("");
  } }), /* @__PURE__ */ React.createElement(DateClash, { start: startDate, due: dueDate }), dueDate && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "slabel", style: lbl }, "Due time ", /* @__PURE__ */ React.createElement("span", { style: { textTransform: "none", fontWeight: 400, color: "var(--control)" } }, "· optional, for appointments")), /* @__PURE__ */ React.createElement("input", { className: "in", style: { marginBottom: 14 }, type: "time", value: dueTime, onChange: (e) => setDueTime(e.target.value) }))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement("button", { onClick: confirm, disabled: !can, className: "btn btn-pri", style: { flex: 1 } }, "Save"), /* @__PURE__ */ React.createElement("button", { onClick: onClose, className: "btn btn-ghost", style: { flex: 1 } }, "Cancel"))));
}
function InboxFocus({ item, total, rest, onProcess, onSkip, onPick, onEdit, onSort }) {
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", padding: "8px 0 24px" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 28 } }, total, " item", total !== 1 ? "s" : "", " to sort"), /* @__PURE__ */ React.createElement("div", { style: { background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 14, padding: "28px", width: "100%", maxWidth: 520, boxShadow: "0 4px 24px rgba(0,0,0,.07)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px" } }, "Up next · captured ", fmtDate(item.created)), onEdit && /* @__PURE__ */ React.createElement("button", { onClick: onEdit, title: "Fix the wording", "aria-label": "Edit this item", className: "ibtn", style: { fontSize: 14 } }, "✎")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 17, fontWeight: 600, color: "var(--ink)", lineHeight: 1.45, marginBottom: 24, wordBreak: "break-word" } }, item.title), /* @__PURE__ */ React.createElement("button", { onClick: onProcess, className: "btn btn-pri", style: { width: "100%", padding: "13px", fontSize: 14, borderRadius: 9, fontWeight: 700 } }, "Sort this"), onSkip && /* @__PURE__ */ React.createElement("button", { onClick: onSkip, className: "btn btn-ghost", style: { width: "100%", marginTop: 8 }, title: "It stays in the Inbox; the next one comes up" }, "Not now — show the next one"), onSort && /* @__PURE__ */ React.createElement("button", { onClick: onSort, className: "btn btn-ghost", style: { width: "100%", marginTop: 8 } }, "✨ Have the Agent propose for the whole inbox")), rest && rest.length > 0 && /* @__PURE__ */ React.createElement("details", { style: { width: "100%", maxWidth: 520, marginTop: 14 } }, /* @__PURE__ */ React.createElement("summary", { style: { fontSize: 12, fontWeight: 600, color: "var(--muted)", cursor: "pointer", padding: "4px 2px" } }, "Also in the Inbox · ", rest.length), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginTop: 6 } }, rest.slice().reverse().map((i) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: i.id,
      onClick: () => onPick(i),
      title: "Bring this one up",
      style: { textAlign: "left", padding: "7px 10px", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 7, cursor: "pointer", fontSize: 13, color: "var(--ink)", wordBreak: "break-word" }
    },
    i.title
  )))));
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
  const overlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 };
  const box = { background: "var(--surface)", borderRadius: 14, padding: 22, width: 420, maxWidth: "92vw", maxHeight: "92vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,.2)" };
  const Opt = ({ bg, border, color, onClick, children }) => /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick,
      className: "opt",
      style: { padding: "9px 12px", background: bg, border: `1px solid ${border}`, borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 500, textAlign: "left", color, width: "100%" }
    },
    children
  );
  const Divider = ({ label }) => /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, margin: "12px 0 8px" } }, /* @__PURE__ */ React.createElement("div", { style: { flex: 1, height: 1, background: "var(--line)" } }), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px" } }, label), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, height: 1, background: "var(--line)" } }));
  const tabBtn = (label, active, onClick) => /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick,
      style: {
        flex: 1,
        padding: "8px",
        fontSize: 13,
        fontWeight: 600,
        border: `1.5px solid ${active ? "var(--accent)" : "var(--line)"}`,
        borderRadius: 7,
        cursor: "pointer",
        background: active ? "var(--accent)" : "var(--surface)",
        color: active ? "var(--on-accent)" : "var(--muted)"
      }
    },
    label
  );
  if (phase === "doit") {
    const mins = Math.floor(secsLeft / 60);
    const secs = secsLeft % 60;
    const timeStr = `${mins}:${secs.toString().padStart(2, "0")}`;
    const over = secsLeft === 0;
    return /* @__PURE__ */ React.createElement("div", { style: overlay }, /* @__PURE__ */ React.createElement("div", { style: { ...box, textAlign: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--ok)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 12 } }, "Do it now"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 16, fontWeight: 600, color: "var(--ink)", lineHeight: 1.4, marginBottom: 20 } }, item.title), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 52, fontWeight: 800, letterSpacing: "-2px", color: over ? "var(--red)" : secsLeft <= 30 ? "var(--now)" : "var(--ok)", marginBottom: 6, fontVariantNumeric: "tabular-nums" } }, timeStr), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 24 } }, over ? "Time's up — did you finish?" : "2-minute timer running…"), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => onMove("done", { doneAt: ts() }),
        style: { width: "100%", padding: "13px", background: "var(--ok)", color: "var(--on-accent)", border: "none", borderRadius: 9, cursor: "pointer", fontSize: 14, fontWeight: 700, marginBottom: 8 }
      },
      "✓ Done — back to inbox"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => setPhase("main"),
        style: { width: "100%", padding: "9px", background: "transparent", border: "1px solid var(--line)", borderRadius: 9, cursor: "pointer", fontSize: 13, color: "var(--muted)" }
      },
      "Takes longer — defer it instead"
    )));
  }
  if (phase === "next") {
    const can = naTitle.trim() && !datesClash(naStart, naDue);
    const proj = (projects || []).find((p) => String(p.id) === naProj);
    const confirm = () => {
      if (can) onMove("next", { title: naTitle.trim(), projectId: proj ? proj.id : "", context: naCtx, energy: naEnergy, time: naTime, dueDate: naDue, dueTime: naDue ? naDueTime : "", startDate: naStart });
    };
    return /* @__PURE__ */ React.createElement("div", { style: overlay, onMouseDown: (e) => e.target === e.currentTarget && onClose() }, /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => setPhase("main"),
        style: { background: "none", border: "none", cursor: "pointer", color: "var(--accent)", fontSize: 13, marginBottom: 12, padding: 0 }
      },
      "← Back"
    ), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 3 } }, "Define the next action"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 10 } }, "GTD: the inbox note is just a reminder — name the concrete, physical action you'll actually do."), /* @__PURE__ */ React.createElement("div", { style: { background: "var(--accent-soft)", border: "1px solid var(--line)", borderRadius: 8, padding: "8px 12px", marginBottom: 14, fontSize: 13, color: "var(--accent)" } }, "💭 ", /* @__PURE__ */ React.createElement("strong", null, kept)), /* @__PURE__ */ React.createElement(
      "input",
      {
        autoFocus: true,
        value: naTitle,
        onChange: (e) => setNaTitle(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && !e.nativeEvent.isComposing && can && confirm(),
        placeholder: "What is the very next physical action?",
        "aria-label": "Next action",
        className: "in",
        style: { marginBottom: 8 }
      }
    ), (projects || []).length > 0 && /* @__PURE__ */ React.createElement("select", { value: naProj, onChange: (e) => setNaProj(e.target.value), "aria-label": "Project", className: "in in-sm", style: { marginBottom: 8 } }, /* @__PURE__ */ React.createElement("option", { value: "" }, "📋 No project"), projects.map((p) => /* @__PURE__ */ React.createElement("option", { key: p.id, value: p.id }, p.title))), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 7, marginBottom: 8 } }, /* @__PURE__ */ React.createElement("select", { value: naCtx, onChange: (e) => setNaCtx(e.target.value), "aria-label": "Context", className: "in in-sm" }, ctxs.map((c) => /* @__PURE__ */ React.createElement("option", { key: c }, c))), /* @__PURE__ */ React.createElement("select", { value: naEnergy, onChange: (e) => setNaEnergy(e.target.value), "aria-label": "Energy needed", className: "in in-sm" }, /* @__PURE__ */ React.createElement("option", { value: "" }, "🔋 —"), ENERGIES.map((en) => /* @__PURE__ */ React.createElement("option", { key: en, value: en }, "🔋 ", en))), /* @__PURE__ */ React.createElement("select", { value: naTime, onChange: (e) => setNaTime(e.target.value), "aria-label": "Time needed", className: "in in-sm" }, /* @__PURE__ */ React.createElement("option", { value: "" }, "⏱ —"), TIMES.map((t) => /* @__PURE__ */ React.createElement("option", { key: t, value: t }, "⏱ ", t)))), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginBottom: 14 } }, /* @__PURE__ */ React.createElement("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontSize: 12, color: "var(--muted)", fontWeight: 600 } }, "Start (defer until)", /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "date",
        value: naStart,
        onChange: (e) => setNaStart(e.target.value),
        className: "in in-sm"
      }
    )), /* @__PURE__ */ React.createElement("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontSize: 12, color: "var(--muted)", fontWeight: 600 } }, "Due", /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "date",
        value: naDue,
        onChange: (e) => {
          setNaDue(e.target.value);
          if (!e.target.value) setNaDueTime("");
        },
        className: "in in-sm"
      }
    ), /* @__PURE__ */ React.createElement(DateClash, { start: naStart, due: naDue })), naDue && /* @__PURE__ */ React.createElement("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontSize: 12, color: "var(--muted)", fontWeight: 600, gridColumn: "1 / -1" }, title: "Optional — set a time only for a real appointment" }, "Due time (optional)", /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "time",
        value: naDueTime,
        onChange: (e) => setNaDueTime(e.target.value),
        className: "in in-sm"
      }
    ))), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: confirm,
        disabled: !can,
        style: {
          width: "100%",
          padding: "10px",
          background: can ? "var(--accent)" : "var(--line)",
          color: can ? "var(--on-accent)" : "var(--muted)",
          border: "none",
          borderRadius: 8,
          cursor: can ? "pointer" : "default",
          fontSize: 14,
          fontWeight: 600
        }
      },
      "✓ Add to Next Actions"
    )));
  }
  if (phase === "project") {
    const canConfirm = firstType === "next" ? naTitle.trim() && !datesClash(naStart, naDue) : waitTxt.trim();
    const confirm = () => {
      const first = firstType === "next" ? { type: "next", title: naTitle.trim(), context: naCtx, dueDate: naDue, dueTime: naDue ? naDueTime : "", startDate: naStart } : { type: "waiting", waitingFor: waitTxt.trim() };
      onMoveAsProject({ title: kept, dueDate: due }, first);
    };
    return /* @__PURE__ */ React.createElement("div", { style: overlay, onMouseDown: (e) => e.target === e.currentTarget && onClose() }, /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => setPhase("main"),
        style: { background: "none", border: "none", cursor: "pointer", color: "var(--accent)", fontSize: 13, marginBottom: 12, padding: 0 }
      },
      "← Back"
    ), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 3 } }, "New project"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 10 } }, "GTD: name the outcome, then give it a first next action or a waiting-for."), /* @__PURE__ */ React.createElement("label", { className: "fld", style: { marginBottom: 12 } }, /* @__PURE__ */ React.createElement("span", null, "Outcome — what does done look like?"), /* @__PURE__ */ React.createElement("input", { className: "in", value: title, onChange: (e) => setTitle(e.target.value) })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, marginBottom: 14 } }, tabBtn("⚡ Next Action", firstType === "next", () => setFirstType("next")), tabBtn("⏳ Waiting For", firstType === "waiting", () => setFirstType("waiting"))), firstType === "next" ? /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
      "input",
      {
        autoFocus: true,
        value: naTitle,
        onChange: (e) => setNaTitle(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && canConfirm && confirm(),
        placeholder: "What is the very next physical action?",
        style: { width: "100%", padding: "8px 10px", border: "1px solid var(--control)", borderRadius: 8, fontSize: 14, outline: "none", marginBottom: 8 }
      }
    ), /* @__PURE__ */ React.createElement(
      "select",
      {
        value: naCtx,
        onChange: (e) => setNaCtx(e.target.value),
        style: { width: "100%", padding: "7px 9px", border: "1px solid var(--control)", borderRadius: 7, fontSize: 13, background: "var(--surface)", marginBottom: 8 }
      },
      ctxs.map((c) => /* @__PURE__ */ React.createElement("option", { key: c }, c))
    ), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginBottom: 14 } }, /* @__PURE__ */ React.createElement("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontSize: 12, color: "var(--muted)", fontWeight: 600 } }, "Start (defer until)", /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "date",
        value: naStart,
        onChange: (e) => setNaStart(e.target.value),
        className: "in in-sm"
      }
    )), /* @__PURE__ */ React.createElement("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontSize: 12, color: "var(--muted)", fontWeight: 600 } }, "Due", /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "date",
        value: naDue,
        onChange: (e) => {
          setNaDue(e.target.value);
          if (!e.target.value) setNaDueTime("");
        },
        className: "in in-sm"
      }
    ), /* @__PURE__ */ React.createElement(DateClash, { start: naStart, due: naDue })), naDue && /* @__PURE__ */ React.createElement("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontSize: 12, color: "var(--muted)", fontWeight: 600, gridColumn: "1 / -1" }, title: "Optional — set a time only for a real appointment" }, "Due time (optional)", /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "time",
        value: naDueTime,
        onChange: (e) => setNaDueTime(e.target.value),
        className: "in in-sm"
      }
    )))) : /* @__PURE__ */ React.createElement(
      "input",
      {
        autoFocus: true,
        value: waitTxt,
        onChange: (e) => setWaitTxt(e.target.value),
        onKeyDown: (e) => e.key === "Enter" && canConfirm && confirm(),
        placeholder: "Waiting for whom / what?",
        style: { width: "100%", padding: "8px 10px", border: "1px solid var(--control)", borderRadius: 8, fontSize: 14, outline: "none", marginBottom: 14 }
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: confirm,
        disabled: !canConfirm,
        style: {
          width: "100%",
          padding: "10px",
          background: canConfirm ? "var(--accent)" : "var(--line)",
          color: canConfirm ? "var(--on-accent)" : "var(--muted)",
          border: "none",
          borderRadius: 8,
          cursor: canConfirm ? "pointer" : "default",
          fontSize: 14,
          fontWeight: 600
        }
      },
      "✓ Create project + add ",
      firstType === "next" ? "next action" : "waiting for"
    )));
  }
  return /* @__PURE__ */ React.createElement("div", { style: overlay, onMouseDown: (e) => e.target === e.currentTarget && onClose() }, /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 4 } }, "Clarify this item"), /* @__PURE__ */ React.createElement(
    "input",
    {
      className: "in",
      value: title,
      onChange: (e) => setTitle(e.target.value),
      "aria-label": "Wording",
      title: "Reword it here if the capture was rough",
      style: { marginBottom: 10 }
    }
  ), ai && (ai.active ? /* @__PURE__ */ React.createElement(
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
  ) : /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: ai.onRun,
      disabled: !ai.online,
      title: ai.online ? "" : "Offline — Claude needs a connection",
      style: {
        width: "100%",
        padding: "9px 12px",
        background: ai.online ? "var(--accent-soft)" : "var(--bg)",
        border: `1.5px solid ${ai.online ? "var(--line)" : "var(--line)"}`,
        borderRadius: 8,
        cursor: ai.online ? "pointer" : "default",
        fontSize: 13,
        fontWeight: 600,
        color: ai.online ? "var(--accent)" : "var(--muted)",
        textAlign: "left",
        marginBottom: 4
      }
    },
    "✨ Ask Claude to clarify this",
    /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: ai.online ? "var(--accent)" : "var(--control)", marginTop: 2 } }, "Suggests where it belongs — you approve before anything changes")
  )), /* @__PURE__ */ React.createElement(Divider, { label: "Actionable" }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setPhase("doit"),
      style: { padding: "9px 12px", background: "var(--ok-soft)", border: "1.5px solid var(--ok)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, textAlign: "left", color: "var(--ok)", width: "100%" }
    },
    "✅ Do it now — under 2 minutes",
    /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--ok)", marginTop: 2 } }, "Starts a 2-min timer — mark done when finished")
  ), /* @__PURE__ */ React.createElement(Opt, { bg: "var(--accent-soft)", border: "var(--line)", color: "var(--accent)", onClick: () => {
    setNaTitle(kept);
    setNaCtx("@anywhere");
    setNaDue("");
    setNaDueTime("");
    setNaStart("");
    setPhase("next");
  } }, "⚡ Next Action — you do it"), /* @__PURE__ */ React.createElement(Opt, { bg: "var(--accent-soft)", border: "var(--line)", color: "var(--accent)", onClick: () => {
    setNaTitle("");
    setNaCtx("@anywhere");
    setNaDue("");
    setNaDueTime("");
    setNaStart("");
    setPhase("project");
  } }, "📋 Project — multiple steps needed"), /* @__PURE__ */ React.createElement("div", { style: { border: "1px solid var(--now)", borderRadius: 8, padding: 8, background: "var(--now-soft)", display: "flex", flexDirection: "column", gap: 6 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 7 } }, /* @__PURE__ */ React.createElement("label", { className: "fld" }, /* @__PURE__ */ React.createElement("span", null, "From whom"), /* @__PURE__ */ React.createElement("input", { className: "in in-sm", value: from, onChange: (e) => setFrom(e.target.value), placeholder: "Person / source" })), /* @__PURE__ */ React.createElement("label", { className: "fld" }, /* @__PURE__ */ React.createElement("span", null, "Follow up by"), /* @__PURE__ */ React.createElement("input", { className: "in in-sm", type: "date", value: due, onChange: (e) => setDue(e.target.value) }))), /* @__PURE__ */ React.createElement(Opt, { bg: "var(--now-soft)", border: "var(--now)", color: "var(--now)", onClick: () => onMove("waiting", { title: kept, waitingFor: from.trim(), dueDate: due }) }, "⏳ Waiting For — someone else does it"))), /* @__PURE__ */ React.createElement(Divider, { label: "Not actionable" }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, /* @__PURE__ */ React.createElement(Opt, { bg: "var(--ok-soft)", border: "var(--ok)", color: "var(--ok)", onClick: () => onMove("someday", { title: kept }) }, "🌟 Someday/Maybe — revisit when the time is right"), /* @__PURE__ */ React.createElement(Opt, { bg: "var(--accent-soft)", border: "var(--line)", color: "var(--accent)", onClick: () => onMove("reference", { title: kept }) }, "📁 Reference — keep for future lookup"), /* @__PURE__ */ React.createElement(Opt, { bg: "var(--bg)", border: "var(--line)", color: "var(--muted)", onClick: onTrash }, "🗑️ Trash — not needed")), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10, fontSize: 12, color: "var(--muted)", textAlign: "center", fontStyle: "italic" } }, "Click outside or press Esc to come back to this item later.")));
}
function PomoSettings({ config, onChange }) {
  const [draft, setDraft] = useState({});
  const fields = [["work", "Pomodoro", "min"], ["short", "Short break", "min"], ["long", "Long break", "min"], ["every", "Long break every", "sessions"]];
  const save = (k) => {
    if (draft[k] == null) return;
    if (draft[k] !== "") onChange(pomoSettings({ ...config, [k]: draft[k] }));
    setDraft((d) => ({ ...d, [k]: null }));
  };
  return /* @__PURE__ */ React.createElement("div", { style: { border: "1px solid var(--line)", borderRadius: 8, padding: "11px 13px", marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 10 } }, fields.map(([k, label, unit]) => /* @__PURE__ */ React.createElement("label", { key: k, style: { fontSize: 12, color: "var(--muted)", fontWeight: 600 } }, label, /* @__PURE__ */ React.createElement("span", { style: { display: "flex", alignItems: "center", gap: 5, marginTop: 3, fontWeight: 400 } }, /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "number",
      min: POMO_LIMITS[k][0],
      max: POMO_LIMITS[k][1],
      className: "in in-sm",
      style: { width: 64 },
      value: draft[k] != null ? draft[k] : config[k],
      onChange: (e) => setDraft({ ...draft, [k]: e.target.value }),
      onBlur: () => save(k),
      onKeyDown: (e) => {
        if (e.key === "Enter") e.target.blur();
      }
    }
  ), unit)))), /* @__PURE__ */ React.createElement("label", { style: { display: "flex", alignItems: "center", gap: 6, marginTop: 10, fontSize: 13, color: "var(--muted)" } }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: !!config.atWork, onChange: (e) => onChange(pomoSettings({ ...config, atWork: e.target.checked })) }), "No long break in office hours (Mon–Fri 8:00–11:30, 13:00–17:00)"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginTop: 6 } }, "Syncs to your other devices. A session already running keeps its length."));
}
function DataModal({ counts, archiveCount, pomoConfig, onPomoConfig, contexts, onAddContext, onDelContext, onExport, onImport, cloud, ai, onClose }) {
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
  const overlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 };
  const box = { background: "var(--surface)", borderRadius: 14, padding: 22, width: 420, maxWidth: "92vw", maxHeight: "92vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,.2)" };
  const card = (bg, border, color) => ({ padding: "11px 13px", background: bg, border: `1.5px solid ${border}`, borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color, textAlign: "left", width: "100%" });
  const head = { fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 8 };
  const c = cloud || {};
  return /* @__PURE__ */ React.createElement("div", { style: overlay, onMouseDown: (e) => e.target === e.currentTarget && onClose() }, /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 4 } }, "⚙ Settings"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", marginBottom: 14, lineHeight: 1.5 } }, "Keep devices in sync via your own OneDrive, or move data manually with a file.", /* @__PURE__ */ React.createElement("strong", null, " ", total), " item", total !== 1 ? "s" : "", " on this device", archiveCount ? ` (+ ${archiveCount} archived)` : "", "."), /* @__PURE__ */ React.createElement("div", { style: head }, "Cloud sync — OneDrive"), !c.configured ? /* @__PURE__ */ React.createElement("div", { style: { padding: "11px 13px", background: "var(--now-soft)", border: "1px solid var(--now)", borderRadius: 8, fontSize: 12, color: "var(--now)", lineHeight: 1.5, marginBottom: 16 } }, "Not set up yet. Register a free Azure app, paste its ", /* @__PURE__ */ React.createElement("strong", null, "client ID"), " into", /* @__PURE__ */ React.createElement("code", { style: { background: "var(--now-soft)", padding: "0 4px", borderRadius: 3, margin: "0 2px" } }, "MS_CLIENT_ID"), "in ", /* @__PURE__ */ React.createElement("code", { style: { background: "var(--now-soft)", padding: "0 4px", borderRadius: 3 } }, "index.html"), ", then reload. See the README → “Cloud sync via OneDrive”.") : !c.account ? /* @__PURE__ */ React.createElement("button", { onClick: c.onConnect, style: { ...card("var(--accent-soft)", "var(--accent)", "var(--accent)"), marginBottom: 16 } }, "☁ Connect OneDrive", /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--accent)", marginTop: 2 } }, "Sign in with your Microsoft account — syncs every device, no server")) : /* @__PURE__ */ React.createElement("div", { style: { border: "1px solid var(--line)", borderRadius: 8, padding: "11px 13px", marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, fontWeight: 600, color: "var(--ink)", marginBottom: 2 } }, "☁ Connected"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 2, wordBreak: "break-all" } }, c.account.username || "OneDrive"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 10 } }, c.syncing ? "Syncing…" : c.failed ? /* @__PURE__ */ React.createElement("span", { style: { color: "var(--red)", fontWeight: 600 } }, "The last sync failed", c.lastSynced ? ` — last good one ${relTime(c.lastSynced)}` : "", ". If Sync now fails too, sign in again.") : c.lastSynced ? `Last synced ${relTime(c.lastSynced)}` : "Not synced yet"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 7, flexWrap: "wrap" } }, c.failed && !c.syncing && /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: c.onConnect,
      style: { flex: 1, padding: "7px", background: "var(--surface)", border: "1px solid var(--red)", borderRadius: 7, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--red)" }
    },
    "Sign in again"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: c.onSyncNow,
      disabled: c.syncing,
      style: { flex: 1, padding: "7px", background: c.syncing ? "var(--line)" : "var(--accent)", color: c.syncing ? "var(--muted)" : "var(--on-accent)", border: "none", borderRadius: 7, cursor: c.syncing ? "default" : "pointer", fontSize: 13, fontWeight: 600 }
    },
    c.syncing ? "Syncing…" : "↻ Sync now"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: c.onDisconnect,
      style: { padding: "7px 12px", background: "transparent", border: "1px solid var(--line)", borderRadius: 7, cursor: "pointer", fontSize: 13, color: "var(--muted)" }
    },
    "Disconnect"
  ))), /* @__PURE__ */ React.createElement("div", { style: head }, "Claude — AI assistant"), !a.hasKey ? /* @__PURE__ */ React.createElement("div", { style: { border: "1px solid var(--line)", borderRadius: 8, padding: "11px 13px", marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", lineHeight: 1.5, marginBottom: 8 } }, "Paste an Anthropic API key to turn on Clarify, project breakdowns, the Weekly Review coach and the Agent. Leave it blank and the app behaves exactly as before."), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6 } }, /* @__PURE__ */ React.createElement(
    "input",
    {
      className: "in in-sm",
      style: { flex: 1 },
      type: "password",
      value: key,
      autoComplete: "off",
      spellCheck: false,
      placeholder: "sk-ant-…",
      onChange: (e) => setKey(e.target.value),
      onKeyDown: (e) => e.key === "Enter" && saveKey()
    }
  ), /* @__PURE__ */ React.createElement("button", { onClick: saveKey, className: "btn btn-pri btn-sm" }, "Save")), keyWarn && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--now)", marginTop: 6 } }, keyWarn), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginTop: 6 } }, "Get one at console.anthropic.com. Each device needs its own — the key is never synced.")) : /* @__PURE__ */ React.createElement("div", { style: { border: "1px solid var(--line)", borderRadius: 8, padding: "11px 13px", marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, fontWeight: 600, color: "var(--ink)", marginBottom: 2 } }, "✨ Key saved"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 2, wordBreak: "break-all" } }, a.masked), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: "var(--muted)", marginBottom: 10 } }, /* @__PURE__ */ React.createElement(ModelSelect, { value: a.model, onChange: a.onModel }), !a.online && "offline"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 7 } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: a.onTest,
      disabled: a.test === "…",
      style: { flex: 1, padding: "7px", background: a.test === "…" ? "var(--line)" : "var(--accent)", color: a.test === "…" ? "var(--muted)" : "var(--on-accent)", border: "none", borderRadius: 7, cursor: a.test === "…" ? "default" : "pointer", fontSize: 13, fontWeight: 600 }
    },
    a.test === "…" ? "Testing…" : "↻ Test key"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: a.onClear,
      style: { padding: "7px 12px", background: "transparent", border: "1px solid var(--line)", borderRadius: 7, cursor: "pointer", fontSize: 13, color: "var(--muted)" }
    },
    "Remove"
  )), a.test && a.test !== "…" && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, marginTop: 8, color: a.test.ok ? "var(--ok)" : "var(--red)" } }, a.test.ok ? "✓ The key works." : a.test.msg)), /* @__PURE__ */ React.createElement("div", { style: { padding: "11px 13px", background: "var(--now-soft)", border: "1px solid var(--now)", borderRadius: 8, fontSize: 12, color: "var(--now)", lineHeight: 1.5, marginBottom: 16 } }, "The key is stored unencrypted in this device's browser storage. It is never synced to OneDrive and never written into a backup file — but any script running on this page could read it. Use a key with a ", /* @__PURE__ */ React.createElement("strong", null, "spend limit"), " set in the Anthropic Console, and revoke it if you lose the device."), /* @__PURE__ */ React.createElement("div", { style: head }, "Pomodoro"), /* @__PURE__ */ React.createElement(PomoSettings, { config: pomoConfig, onChange: onPomoConfig }), /* @__PURE__ */ React.createElement("div", { style: head }, "Contexts"), /* @__PURE__ */ React.createElement("div", { style: { border: "1px solid var(--line)", borderRadius: 8, padding: "11px 13px", marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 8 } }, (contexts || []).map((c2) => /* @__PURE__ */ React.createElement("span", { key: c2, className: "chip", style: { display: "inline-flex", alignItems: "center", gap: 5, cursor: "default" } }, c2, c2 !== "@anywhere" && /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => onDelContext(c2),
      title: `Remove ${c2}`,
      style: { background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: 13, lineHeight: 1, padding: 0 }
    },
    "×"
  )))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6 } }, /* @__PURE__ */ React.createElement(
    "input",
    {
      className: "in in-sm",
      style: { flex: 1 },
      value: newCtx,
      placeholder: "@new-context",
      onChange: (e) => setNewCtx(e.target.value),
      onKeyDown: (e) => e.key === "Enter" && fireAddCtx()
    }
  ), /* @__PURE__ */ React.createElement("button", { onClick: fireAddCtx, className: "btn btn-pri btn-sm" }, "Add")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginTop: 6 } }, "Contexts live in your data and sync everywhere. Removing one doesn't touch existing items.")), window.AndroidWidget ? /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", lineHeight: 1.5, border: "1px solid var(--line)", borderRadius: 8, padding: "10px 12px" } }, /* @__PURE__ */ React.createElement("strong", null, "Backup files"), " can't be saved or opened inside the Android app. Use the desktop app or a browser; OneDrive already holds this phone's data.") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: head }, "Export"), /* @__PURE__ */ React.createElement("button", { onClick: onExport, style: { ...card("var(--accent-soft)", "var(--accent)", "var(--accent)"), marginBottom: 16 } }, "💾 Save backup file", /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--accent)", marginTop: 2 } }, "Downloads gtd-backup-….json (uses the share sheet on phones)")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 8 } }, "Import from a backup file"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 7 } }, /* @__PURE__ */ React.createElement("button", { onClick: () => onImport("merge"), style: card("var(--ok-soft)", "var(--ok)", "var(--ok)") }, "➕ Merge — keep both", /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--ok)", marginTop: 2 } }, "Adds the file's items to this device (same items aren't duplicated)")), /* @__PURE__ */ React.createElement("button", { onClick: () => onImport("replace"), style: card("var(--red-soft)", "var(--red)", "var(--red)") }, "♻️ Replace — overwrite this device", /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--red)", marginTop: 2 } }, "Discards what's here and loads the file exactly")))), /* @__PURE__ */ React.createElement(ApkLink, null), /* @__PURE__ */ React.createElement(UpdateCheck, null), /* @__PURE__ */ React.createElement("button", { onClick: onClose, className: "btn btn-ghost btn-sm", style: { marginTop: 14, width: "100%" } }, "Close")));
}
function ApkLink() {
  const [there, setThere] = useState(false);
  useEffect(() => {
    if (window.AndroidWidget || !/Android/i.test(navigator.userAgent)) return;
    fetch("cadence.apk", { method: "HEAD", cache: "no-store" }).then((r) => setThere(r.ok)).catch(() => {
    });
  }, []);
  if (!there) return null;
  return /* @__PURE__ */ React.createElement("div", { style: { border: "1px solid var(--line)", borderRadius: 8, padding: "11px 13px", marginTop: 16 } }, /* @__PURE__ */ React.createElement("a", { className: "btn btn-pri", href: "cadence.apk", download: true, style: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: 46, textDecoration: "none" } }, "Download the Android app"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginTop: 8, lineHeight: 1.5 } }, "Adds the home-screen widget and alarms that ring with the screen off. Android will ask you to allow installs from this browser. The app starts empty: connect the same OneDrive there to bring your data over."));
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
  return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, marginTop: 16, fontSize: 12, color: "var(--muted)" } }, /* @__PURE__ */ React.createElement("span", null, "Cadence ", APP_VERSION), /* @__PURE__ */ React.createElement("button", { onClick: check, disabled: msg === "Checking…", className: "btn btn-ghost btn-sm" }, "Check for updates"), /* @__PURE__ */ React.createElement("span", { role: "status" }, msg));
}
const Tag = ({ bg, c, children }) => /* @__PURE__ */ React.createElement("span", { className: "tag", style: { background: bg, color: c, fontSize: 12, padding: "2px 8px", borderRadius: 20, fontWeight: 500 } }, children);
function EmptyState({ list, ctx }) {
  const m = {
    inbox: ["🎉", "Inbox Zero!", "Everything's captured and clarified. Mind like water."],
    next: ["⚡", "Clear horizons.", "No next actions — process your inbox."],
    projects: ["📋", "No projects yet.", "Add outcomes needing more than one step."],
    waiting: ["⏳", "Nothing waiting.", "Track items you've delegated to others."],
    someday: ["🌟", "Dream big.", "Capture ideas to revisit someday."],
    reference: ["📁", "No reference material.", "Store non-actionable items you want to keep."],
    done: ["🎉", "Nothing completed yet.", "Mark items done and they'll appear here."]
  };
  const [icon, title, sub] = m[list] || ["✨", "Empty", ""];
  return /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", padding: "52px 20px", color: "var(--muted)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 38, marginBottom: 10 } }, icon), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 600, color: "var(--muted)" } }, title), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, marginTop: 4 } }, list === "next" && ctx !== "all" ? `No actions in ${ctx}.` : sub));
}
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
