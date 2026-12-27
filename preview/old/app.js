// The UI. Compiled to app.js by esbuild: see the build line in CLAUDE.md.
const { useState, useEffect, useCallback } = React;
// Stamped at deploy, together with CACHE in sw.js. Shown in the
// sidebar footer so you can tell at a glance which build a device is running.
const APP_VERSION = "dev";
// ── App ───────────────────────────────────────────────────────
// Read once at load, before the first render: the parse strips the query string,
// so calling it from a component (which React may render twice) would lose it.
const LAUNCH = readLaunchIntent();
const EMPTY_FORM = { title: "", projectId: "", context: "@anywhere", dueDate: "", dueTime: "", startDate: "", waitingFor: "", energy: "", time: "" };
// How the views are grouped for getting around: the day first, then the task lists.
// NAV in core.js keeps every id, for the float and for launch links.
const NAV_DAY = ["today", "calendar", "workout"];
const NAV_TASKS = ["inbox", "next", "waiting", "projects"];
const NAV_MORE = ["someday", "reference", "done", "review", "chat"];
const isPhone = () => window.matchMedia("(max-width: 760px), (max-height: 460px) and (max-width: 960px)").matches;
// Line icons, drawn here so they take the theme's colour and need no download.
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
    plus: "M12 5v14M5 12h14", up: "M6 15l6-6 6 6", down: "M6 9l6 6 6-6", x: "M6 6l12 12M18 6 6 18",
    timer: "M12 6a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15M12 10v4M9.5 3h5",
    star: "M12 4l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z",
    more: "M5 12h.01M12 12h.01M19 12h.01", undo: "M9 7 5 11l4 4M5 11h9a5 5 0 0 1 0 10h-2",
};
const Ico = ({ n, s = 20, fill }) => (React.createElement("svg", { className: "ico", width: s, height: s, viewBox: "0 0 24 24", "aria-hidden": "true", fill: fill ? "currentColor" : "none", stroke: "currentColor", strokeWidth: n === "more" ? 3 : 1.8, strokeLinecap: "round", strokeLinejoin: "round" },
    React.createElement("path", { d: ICONS[n] || "" })));
// "Fri 25 Dec", or the word where one says it better
const dayText = d => {
    const n = Math.round((new Date(d + "T12:00") - new Date(isoDate(new Date()) + "T12:00")) / 86400000);
    return n === 0 ? "today" : n === 1 ? "tomorrow" : n === -1 ? "yesterday"
        : new Date(d + "T12:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", ...(Math.abs(n) > 300 ? { year: "numeric" } : {}) }).replace(",", "");
};
function App() {
    const [items, setItems] = useState(null);
    const [active, setActive] = useState(LAUNCH.view || "today"); // "chat" needs a key — see the guard below
    const [ctx, setCtx] = useState("all");
    const [capture, setCapture] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState(EMPTY_FORM);
    const [enerF, setEnerF] = useState("all"); // Next Actions engage filters
    const [timeF, setTimeF] = useState("all");
    const [procItem, setProcItem] = useState(null);
    const [complCand, setComplCand] = useState(null);
    const [promoteCand, setPromoteCand] = useState(null); // next action → project
    const [editCand, setEditCand] = useState(null); // {list, item} being edited
    const [history, setHistory] = useState([]);
    const [showData, setShowData] = useState(false);
    const [navOpen, setNavOpen] = useState(false); // the phone's "More" sheet
    const [moreNav, setMoreNav] = useState(false); // the sidebar's "More" group
    const [capOpen, setCapOpen] = useState(LAUNCH.focusCapture && isPhone()); // the phone's capture sheet
    const [q, setQ] = useState(""); // text filter over the list on screen
    const [inboxSkip, setInboxSkip] = useState(0); // inbox items passed over for now
    const [syncFailed, setSyncFailed] = useState(false);
    const [day, setDay] = useState(() => isoDate(new Date())); // state, so a window left open rolls over at midnight
    const [updateReady, setUpdateReady] = useState(false); // new build deployed → offer reload
    const fileInputRef = React.useRef(null);
    const importMode = React.useRef("merge");
    // OneDrive cloud sync (optional)
    const [odAccount, setOdAccount] = useState(() => Drive.account());
    const [syncing, setSyncing] = useState(false);
    // Claude: the key lives in localStorage, not in state, so a save/clear has to
    // nudge React by hand for the AI affordances to appear or vanish without a reload.
    const [aiKeyTick, setAiKeyTick] = useState(0);
    const [aiModel, setAiModel] = useState(() => Ai.model());
    const [aiTest, setAiTest] = useState(null); // null | "…" | {ok} | {ok:false,msg}
    const [syncTick, setSyncTick] = useState(0); // bump to re-render the "last synced" label
    const [archive, setArchiveState] = useState([]); // rotated-out old Done items (separate store)
    const itemsRef = React.useRef(null);
    const archiveRef = React.useRef([]);
    const lastSyncRef = React.useRef(0);
    const driveTimer = React.useRef(null);
    const setArchive = a => { archiveRef.current = a; setArchiveState(a); Store.saveArchive(a); };
    // keep a ref of the latest items for async sync callbacks (avoids stale closures)
    useEffect(() => { itemsRef.current = items; }, [items]);
    // mirror a compact Today snapshot out to the Android home-screen widget on every
    // change (no-op in a normal browser). Self-contained so it can sit above the
    // `if (!items)` early return, where the App's own pnameOf isn't in scope yet.
    useEffect(() => {
        if (!items || !WidgetBridge.available())
            return;
        const pm = projIndex(items);
        WidgetBridge.publish(items, isoDate(new Date()), i => (i && i.projectId && pm.get(i.projectId)) || null);
    }, [items]);
    // the workout feed: a few seconds after Done changes, and once per launch. A failure waits for the next change.
    useEffect(() => {
        if (!items || LAUNCH.headless || !Feed.available())
            return;
        const send = () => Feed.push(itemsRef.current).catch(() => { });
        const id = setTimeout(send, 2000);
        window.addEventListener("online", send);
        window.addEventListener("gtd:feed", send);
        return () => { clearTimeout(id); window.removeEventListener("online", send); window.removeEventListener("gtd:feed", send); };
    }, [items && items.done]);
    // a freshly deployed build took control (see the SW registration script) → prompt to reload
    useEffect(() => {
        const h = () => setUpdateReady(true);
        window.addEventListener("gtd:update-ready", h);
        return () => window.removeEventListener("gtd:update-ready", h);
    }, []);
    // process any pending MSAL redirect response once on load (no-op for popup flow).
    // If we returned from a loginRedirect fallback, finish the connection here.
    useEffect(() => {
        const m = Drive.init();
        if (!m)
            return;
        m.handleRedirectPromise().then(res => {
            if (res && res.account) {
                m.setActiveAccount(res.account);
                try {
                    localStorage.setItem(OD_FLAG, "1");
                }
                catch { }
                setOdAccount(Drive.account());
                syncNow();
            }
        }).catch(() => { });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // mount-only; syncNow is stable (useCallback) and only read inside .then after mount
    // ── adopt a merged state if it differs from what's on screen. The merge is
    //    re-run against the CURRENT items so edits made while a sync was in
    //    flight are never clobbered (merging is idempotent). ──
    const adopt = useCallback(merged => {
        const cur = itemsRef.current || fresh();
        const final = mergeStates(cur, merged);
        if (!sameState(final, cur)) {
            setItems(final);
            setHistory([]); // an older snapshot would undo this incoming change on every device
        }
        Store.saveLocal(final);
        return final;
    }, []);
    // Another tab wrote: take its changes so this tab's next save can't overwrite them.
    // Not saved back: the tabs' list orders can differ, and each save fires the other's event.
    useEffect(() => {
        const onStorage = e => {
            if (e.key !== LS_KEY || !e.newValue)
                return;
            let theirs = null;
            try {
                theirs = migrate(JSON.parse(e.newValue));
            }
            catch { }
            if (!theirs)
                return;
            const cur = itemsRef.current || fresh(), final = mergeStates(cur, theirs);
            if (sameState(final, cur))
                return;
            itemsRef.current = final;
            setItems(final);
            setHistory([]);
        };
        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, []);
    // ── full reconcile with OneDrive: pull → item-level merge → adopt → push back if it differs.
    //    Also rotates old Done items into the archive store and syncs it. ──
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
        if (!sameState(arch, archiveRef.current) || rot)
            setArchive(arch);
        let failed = Drive.enabled() && !drive;
        if (Drive.enabled() && (!drive || !sameState(drive.data, final))) {
            const res = await Drive.push(final);
            if (res.merged)
                adopt(res.merged);
            if (!res.ok)
                failed = true;
        }
        const archOutdated = rem => !Array.isArray(rem) || rem.length !== arch.length;
        if (Drive.enabled() && arch.length && archOutdated(dArch && dArch.data))
            Drive.pushArchive(arch);
        if (!failed)
            lastSyncRef.current = Date.now(); // "synced" is only said when it happened
        setSyncFailed(failed);
        setSyncTick(t => t + 1);
    }, [adopt]);
    const fullSyncRef = React.useRef(fullSync);
    useEffect(() => { fullSyncRef.current = fullSync; }, [fullSync]);
    // ── offline-first load: show local immediately (migrated to schema v2),
    //    then run a full reconcile against OneDrive. ──
    useEffect(() => {
        const local = Store.loadLocal() || fresh();
        const shared = LAUNCH.capture; // PWA "share to GTD" → straight into the Inbox
        const seeded = shared ? stampChanges(local, { ...local, inbox: [mk(shared), ...local.inbox] }) : local;
        itemsRef.current = seeded;
        setItems(seeded);
        Store.saveLocal(seeded);
        archiveRef.current = Store.loadArchive();
        setArchiveState(archiveRef.current);
        fullSyncRef.current();
    }, []);
    // ── poll OneDrive for other devices' changes (Graph has no push).
    //    Cheap merge — adopts/pushes only on change. ──
    useEffect(() => {
        const id = setInterval(async () => {
            const drive = Drive.enabled() ? await Drive.pull() : null;
            if (Drive.enabled() && !drive)
                setSyncFailed(true);
            if (!(drive && drive.data))
                return;
            setSyncFailed(false);
            const cur = itemsRef.current || fresh();
            const final = adopt(mergeStates(cur, drive.data));
            if (!sameState(final, cur)) {
                lastSyncRef.current = Date.now();
                setSyncTick(t => t + 1);
            }
            if (!sameState(drive.data, final)) {
                const res = await Drive.push(final);
                if (res.merged)
                    adopt(res.merged);
            }
        }, 45000);
        return () => clearInterval(id);
    }, [adopt]);
    // debounced push to OneDrive so rapid edits don't spam Graph
    const drivePush = useCallback(d => {
        if (!Drive.enabled())
            return;
        if (driveTimer.current)
            clearTimeout(driveTimer.current);
        driveTimer.current = setTimeout(() => {
            Drive.push(d).then(res => {
                setSyncFailed(!res.ok);
                if (!res.ok)
                    return;
                if (res.merged)
                    adopt(res.merged);
                lastSyncRef.current = Date.now();
                setSyncTick(t => t + 1);
            });
        }, 2000);
    }, [adopt]);
    const persist = useCallback(d => {
        Store.saveLocal(d);
        drivePush(d);
    }, [drivePush]);
    // ── manual "Sync now" — the same full reconcile the app runs at load ──
    const syncNow = useCallback(async () => {
        setSyncing(true);
        try {
            await fullSync();
        }
        finally {
            setSyncing(false);
        }
    }, [fullSync]);
    const connectDrive = useCallback(async () => {
        if (typeof msal === "undefined") { // MSAL CDN didn't load — don't fail silently
            alert("The Microsoft sign-in library couldn't load (network or content blocker). Check your connection and reload, then try again.");
            return;
        }
        // Android wrapper: a WebView has no popup surface, so skip loginPopup entirely
        // and use the full-page redirect (the effect above finishes it on the way back).
        if (WidgetBridge.available()) {
            try {
                Drive.init();
                Drive._msal.loginRedirect({ scopes: MS_SCOPES });
                return;
            }
            catch { }
        }
        try {
            const a = await Drive.connect();
            setOdAccount(a);
            if (a)
                await syncNow();
            else
                alert("Sign-in didn't complete — the popup may have been blocked. Allow popups for this site and try again.");
        }
        catch (err) {
            const code = err && (err.errorCode || err.name) || "";
            if (/popup/i.test(code) || /popup/i.test(err && err.message || "")) {
                try {
                    Drive.init();
                    Drive._msal.loginRedirect({ scopes: MS_SCOPES });
                    return;
                } // fall back to full-page redirect
                catch { }
            }
            alert("Could not connect to OneDrive: " + (err && err.message ? err.message : "check your client ID / app registration / redirect URI."));
        }
    }, [syncNow]);
    const disconnectDrive = useCallback(async () => {
        await Drive.disconnect();
        setOdAccount(null);
        setSyncTick(t => t + 1);
    }, []);
    // ── Claude ──
    // No key ⇒ every AI affordance is ABSENT (a configuration state, identical to
    // before the feature existed). Key set but offline ⇒ rendered and disabled
    // (a transient state). The two are deliberately not the same.
    const aiOn = React.useMemo(() => Ai.enabled(), [aiKeyTick]);
    const aiOnline = Ai.online();
    const saveAiKey = useCallback(k => { Ai.setKey(k); setAiTest(null); setAiKeyTick(t => t + 1); }, []);
    const pickModel = useCallback(id => { Ai.setModel(id); setAiModel(id); }, []);
    const testAiKey = useCallback(async () => {
        setAiTest("…");
        const r = await Ai.ping();
        setAiTest(r.ok ? { ok: true } : { ok: false, msg: r.msg });
    }, []);
    // Every mutation flows through here: stampChanges gives each touched item a
    // fresh per-item _updatedAt (the merge clock) — call sites never stamp.
    const upd = useCallback(d => {
        const stamped = stampChanges(items, d);
        setHistory(h => [...h.slice(-19), items]);
        setItems(stamped);
        persist(stamped);
    }, [items, persist]);
    // Polls localStorage rather than React state so two tabs share one timer: whichever
    // tab sees the expiry saves first and the other reads the advanced phase, so a
    // session is credited once.
    const [pomo, setPomo] = useState(() => Pomo.load());
    const loaded = !!items;
    useEffect(() => {
        if (!loaded || LAUNCH.headless)
            return;
        const baseTitle = document.title;
        let badge = null; // not "": a reload has to clear what the shell still shows
        const tick = () => {
            const cur = Pomo.load(), now = Date.now();
            const { timer, credited, finished } = pomoTick(cur, now);
            if (timer !== cur)
                Pomo.save(timer);
            if (credited) {
                // the day it ended, not the day the page woke up to notice
                const live = itemsRef.current, next = pomoCredit(live, timer.itemId, isoDate(cur.endsAt));
                if (next !== live) {
                    itemsRef.current = next;
                    setItems(next);
                    setHistory([]);
                    persist(next);
                }
            }
            // a page waking long after the fact stays quiet: the moment to act has passed
            if (finished && now - cur.endsAt < 120000) {
                Pomo.alert(POMO_MSG[finished]);
                if (window.GTDDesktop && window.GTDDesktop.flash)
                    window.GTDDesktop.flash(); // sound may be off at the office
            }
            setPomo(p => sameState(p, timer) ? p : timer);
            setDay(d => { const t = isoDate(now); return d === t ? d : t; });
            // a finished session or break waits for the owner, so the taskbar has to keep saying so
            document.title = timer && timer.endsAt ? `${pomoClock(timer.endsAt - now)} ${timer.phase === "work" ? "🍅" : "☕"} ${baseTitle}`
                : timer && timer.phase === "rest" ? `☕ Session done · ${baseTitle}`
                    : timer && timer.phase === "idle" ? `🍅 Break over · ${baseTitle}` : baseTitle;
            // minutes, then seconds through the last one, so the number is always seen to move
            const ms = timer && timer.endsAt ? timer.endsAt - now : 0, last = ms <= 60000;
            const left = ms && timer.span ? Math.ceil(100 * ms / timer.span) / 100 : 0;
            const b = [ms ? String(Math.ceil(ms / (last ? 1000 : 60000))) : "", timer && timer.phase === "work" ? POMO_RED : POMO_GREEN, last, left];
            if (b.join() !== badge) {
                badge = b.join();
                Pomo.badge(...b);
            }
        };
        tick();
        const id = setInterval(tick, 1000);
        return () => { clearInterval(id); document.title = baseTitle; Pomo.badge(""); };
    }, [loaded, persist]);
    const savePomo = t => { Pomo.save(t); setPomo(t); };
    const startPomo = item => { Pomo.arm(); savePomo(pomoStart(Pomo.load(), item, Date.now(), itemsRef.current.pomoConfig)); };
    // A session is indivisible, so while one runs nothing offers to start another.
    const canStartPomo = !pomo || pomo.phase !== "work";
    // A thought that arrives mid-session goes to the Inbox and the session carries on;
    // the mark keeps visible how often the mind tried to leave.
    const captureThought = t => {
        upd({ ...items, inbox: [mk(t), ...items.inbox] });
        const cur = Pomo.load();
        if (cur && cur.phase === "work")
            savePomo({ ...cur, marks: (cur.marks || 0) + 1 });
    };
    const agent = useAgentSession(items, archive, pomo);
    const renderPomoBar = compact => (React.createElement(PomoBar, { pomo: pomo, compact: compact, onStop: () => savePomo(null), onCapture: captureThought, onBreak: ms => savePomo(pomoBreakStart(pomo, Date.now(), itemsRef.current.pomoConfig, ms)), config: items && items.pomoConfig, onSkip: () => savePomo({ ...pomo, phase: "idle", endsAt: 0 }), onNext: () => startPomo({ id: pomo.itemId, title: pomo.title }) }));
    // One job at a time: {kind, target, busy, error, data, refs}. Clarify, breakdown
    // and the review coach all run through here so there is one place that reads the
    // live state, one abort, and one error surface.
    const [aiJob, setAiJob] = useState(null);
    // The coach's reading has its own slot: it stays through applying its ops and through
    // a Clarify or breakdown run elsewhere, until the review is finished or run again.
    const [reviewJob, setReviewJob] = useState(null);
    useEffect(() => { if (active === "chat" && !Ai.enabled())
        setActive("today"); }, [active, aiKeyTick]);
    const aiAbort = React.useRef({});
    const runAi = useCallback(async (kind, target) => {
        const slot = kind === "review" ? "review" : "job", setJob = kind === "review" ? setReviewJob : setAiJob;
        if (aiAbort.current[slot])
            aiAbort.current[slot].abort();
        const ctrl = new AbortController();
        aiAbort.current[slot] = ctrl;
        setJob({ kind, target, busy: true, error: "", data: null, refs: {} });
        const cur = itemsRef.current || fresh(), day = isoDate(new Date());
        const r = kind === "clarify" ? await AiTasks.clarify(cur, target, day, { ref: "c1", signal: ctrl.signal })
            : kind === "breakdown" ? await AiTasks.breakdown(cur, target, day, { signal: ctrl.signal })
                : await AiTasks.review(cur, target, day, { signal: ctrl.signal });
        if (ctrl.signal.aborted)
            return;
        setJob(j => j && j.kind === kind
            ? { ...j, busy: false, error: r.ok ? "" : r.msg, data: r.ok ? r.data : null, refs: r.refs || {} }
            : j);
    }, []);
    const closeAi = useCallback(kind => {
        const slot = kind === "review" ? "review" : "job";
        if (aiAbort.current[slot]) {
            aiAbort.current[slot].abort();
            aiAbort.current[slot] = null;
        }
        (kind === "review" ? setReviewJob : setAiJob)(null);
    }, []);
    // Closing the process dialog also drops its Clarify answer, or it would greet the next item.
    const closeProc = () => { setProcItem(null); closeAi(); };
    // Read itemsRef, NOT the `items` closure: an AI panel can sit open across a 45s
    // sync poll, and applying against a dead snapshot would clobber what just merged
    // in. Same reason drainWidgetOps does it. Re-running applyAiOps here also means
    // an op whose target vanished in the meantime comes back honestly skipped.
    const applyAi = useCallback((ops, refs) => {
        const cur = itemsRef.current || fresh();
        const res = applyAiOps(cur, ops, { refs: refs || {}, todayISO: isoDate(new Date()) });
        if (res.state !== cur)
            upd(res.state); // ONE stamped transition — Ctrl+Z undoes it all
        return res;
    }, [upd]);
    // The preview IS the applier, run against live state — same function, same result.
    const previewOf = job => {
        if (!job || !job.data)
            return null;
        const ops = job.data.ops || [];
        return { ops, results: applyAiOps(items, ops, { refs: job.refs, todayISO: isoDate(new Date()) }).results };
    };
    const aiPreview = React.useMemo(() => previewOf(aiJob), [aiJob, items]);
    const reviewPreview = React.useMemo(() => previewOf(reviewJob), [reviewJob, items]);
    // One bundle shape for all three mutating surfaces, so they render identically.
    const aiPanel = kind => {
        if (!aiOn)
            return null;
        const job = kind === "review" ? reviewJob : aiJob && aiJob.kind === kind ? aiJob : null;
        const pv = kind === "review" ? reviewPreview : aiPreview;
        const d = job && job.data;
        // The coach's ops go once dealt with; what it observed stays on the page.
        const settle = () => kind === "review" && d && (d.ops || []).length
            ? setReviewJob(j => j && j.data ? { ...j, data: { ...j.data, ops: [] } } : j) : closeAi(kind);
        const notes = !d ? []
            : kind === "clarify" ? [d.reasoning].filter(Boolean)
                : kind === "breakdown" ? [d.outcome && ("Outcome: " + d.outcome), d.nextAction && ("Next action: " + d.nextAction)].filter(Boolean)
                    : [d.headline].filter(Boolean);
        return {
            online: aiOnline, active: !!job, busy: !!(job && job.busy), error: job ? job.error : "",
            data: d || null, notes,
            ops: pv ? pv.ops : [],
            results: pv ? pv.results : [],
            onApply: chosen => {
                const ops = (pv ? pv.ops : []).filter((_, i) => chosen.indexOf(i) >= 0);
                applyAi(ops, job ? job.refs : {});
                settle();
            },
            onClose: settle,
        };
    };
    // ── Android widget → app: apply whatever the home screen queued ──────────
    // The whole batch goes in as ONE state transition: calling confirmComplete /
    // toggleFocus per op would race on their stale `items` closure. Stamps and sets
    // itemsRef synchronously (not via the [items] effect) because the headless run
    // below immediately hands the result to fullSync/Drive.push.
    const drainWidgetOps = useCallback(() => {
        const ops = WidgetBridge.drain();
        if (!ops.length)
            return null;
        const cur = itemsRef.current || fresh();
        const n = applyWidgetOps(cur, ops, ts(), isoDate(new Date()));
        if (n === cur)
            return null;
        const stamped = stampChanges(cur, n);
        itemsRef.current = stamped;
        setHistory(h => [...h.slice(-19), cur]); // Ctrl+Z still undoes a widget action
        setItems(stamped);
        persist(stamped);
        return stamped;
    }, [persist]);
    // drain on load and whenever we come back to the foreground (the usual case:
    // you ticked something on the home screen, then opened the app)
    useEffect(() => {
        if (!WidgetBridge.available())
            return;
        drainWidgetOps();
        const onVis = () => { if (document.visibilityState === "visible")
            drainWidgetOps(); };
        document.addEventListener("visibilitychange", onVis);
        return () => document.removeEventListener("visibilitychange", onVis);
    }, [drainWidgetOps]);
    // Offscreen sync run: HeadlessSyncWorker loads us with ?headless=1 right after a
    // widget action. Apply the queue, reconcile, force the OneDrive push past the 2s
    // debounce (the WebView is destroyed the moment we report ready), then release it.
    const headlessRef = React.useRef(false);
    useEffect(() => {
        if (!LAUNCH.headless || !items || headlessRef.current || !WidgetBridge.available())
            return;
        headlessRef.current = true;
        (async () => {
            try {
                drainWidgetOps();
                await fullSyncRef.current();
                if (Drive.enabled())
                    await Drive.push(itemsRef.current);
            }
            catch { }
            WidgetBridge.ready();
        })();
    }, [items, drainWidgetOps]);
    const undo = useCallback(() => {
        if (history.length === 0)
            return;
        // stampChanges re-stamps everything the undo restores, so the revert also
        // wins the merge against remotes (including un-deleting past a tombstone).
        const prev = stampChanges(items, history[history.length - 1]);
        setHistory(h => h.slice(0, -1));
        setItems(prev);
        persist(prev);
    }, [history, items, persist]);
    // What Escape and the phone's Back button dismiss, innermost first. False = nothing was open.
    const closeTop = () => {
        if (complCand)
            setComplCand(null);
        else if (promoteCand)
            setPromoteCand(null);
        else if (editCand)
            setEditCand(null);
        else if (procItem)
            closeProc();
        else if (aiJob)
            closeAi();
        else if (showData)
            setShowData(false);
        else if (capOpen)
            setCapOpen(false);
        else if (navOpen)
            setNavOpen(false);
        else if (showForm)
            setShowForm(false);
        else
            return false;
        return true;
    };
    const closeTopRef = React.useRef(closeTop);
    closeTopRef.current = closeTop;
    useEffect(() => {
        const onKey = e => {
            if (e.key === "Escape") {
                closeTopRef.current();
                return;
            }
            if (!((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey))
                return;
            // in a text field Ctrl+Z belongs to the typing, not to the lists behind it
            const t = e.target;
            if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable))
                return;
            e.preventDefault();
            undo();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [undo]);
    // The Android wrapper asks the page first on Back, and switches view without reloading it.
    useEffect(() => {
        window.gtdBack = () => closeTopRef.current();
        // the desktop shell's global shortcut: the window is already in front, the cursor goes to the capture box
        if (window.GTDDesktop && window.GTDDesktop.onCapture)
            window.GTDDesktop.onCapture(() => { const el = document.querySelector("[data-capture]"); if (el)
                el.focus(); });
        const onView = e => { if (NAV.includes(e.detail)) {
            setActive(e.detail);
            setCtx("all");
            setNavOpen(false);
        } };
        window.addEventListener("gtd:view", onView);
        return () => window.removeEventListener("gtd:view", onView);
    }, []);
    // ── data export / import ──
    const triggerImport = mode => { importMode.current = mode; if (fileInputRef.current)
        fileInputRef.current.click(); };
    const onImportFile = e => {
        const f = e.target.files && e.target.files[0];
        e.target.value = ""; // allow picking the same file again
        if (!f)
            return;
        const reader = new FileReader();
        reader.onload = () => {
            let parsed;
            try {
                parsed = JSON.parse(reader.result);
            }
            catch {
                alert("Could not read that file — is it a valid GTD backup (.json)?");
                return;
            }
            if (!looksLikeState(parsed)) {
                alert("That doesn't look like a GTD backup file.");
                return;
            }
            const mig = migrate(parsed); // old v1 backups are upgraded transparently
            // Replace = restore: tombstone everything NOT in the backup, so synced
            // devices converge to the backup instead of merging old items back in.
            const next = importMode.current === "replace" ? (() => {
                const keep = new Set();
                LISTS.forEach(l => (mig[l] || []).forEach(i => keep.add(i.id)));
                const tombs = { ...mig.tombstones };
                LISTS.forEach(l => (items[l] || []).forEach(i => { if (!keep.has(i.id))
                    tombs[i.id] = Date.now(); }));
                return { ...mig, tombstones: tombs };
            })() : mergeStates(items, mig);
            if (Array.isArray(parsed.archive) && parsed.archive.length) {
                setArchive(importMode.current === "replace" ? parsed.archive : mergeArchive(archiveRef.current, parsed.archive));
            }
            else if (importMode.current === "replace") {
                setArchive([]);
            }
            upd(next);
            setShowData(false);
            alert(importMode.current === "replace" ? "Data replaced from backup." : "Backup merged in.");
        };
        reader.readAsText(f);
    };
    // ── actions ──
    const quickCapture = () => {
        if (!capture.trim())
            return;
        captureThought(capture);
        setCapture("");
    };
    // Views that aren't a list (Today, Calendar, the review) capture into the Inbox.
    const formList = LISTS.includes(active) && active !== "done" ? active : "inbox";
    const addItem = () => {
        if (!form.title.trim() || datesClash(form.startDate, form.dueDate))
            return;
        const linkable = formList === "next" || formList === "waiting";
        // "[Project] action" typed into Next/Waiting links to that project by id; the picker wins
        const linked = linkable ? linkByPrefix(form.title, items) : { title: form.title.trim(), projectId: "" };
        const picked = linkable && (items.projects || []).find(p => String(p.id) === form.projectId);
        const item = { ...mk(linked.title), projectId: picked ? picked.id : linked.projectId, context: form.context, dueDate: form.dueDate, dueTime: form.dueDate ? form.dueTime : "", startDate: form.startDate, waitingFor: form.waitingFor, energy: formList === "next" ? form.energy : "", time: formList === "next" ? form.time : "" };
        upd({ ...items, [formList]: [item, ...items[formList]] });
        setForm({ ...EMPTY_FORM, projectId: form.projectId, context: form.context }); // stays open: a run of actions for one project is the usual case
    };
    const move = (from, id, to, patch = {}) => {
        const item = items[from].find(i => i.id === id);
        if (!item)
            return;
        const moved = relist({ ...item, ...(to === "done" ? { doneFrom: from } : {}), ...patch }, from, to, isoDate(new Date()));
        upd({ ...items, [from]: items[from].filter(i => i.id !== id), [to]: [moved, ...items[to]] });
        if (procItem)
            closeProc();
    };
    // The move menu. A wait with nobody named opens the editor, since "who" is the point of the list.
    const relocate = (from, item, to) => {
        const moved = relist(item, from, to, isoDate(new Date()));
        upd({ ...items, [from]: items[from].filter(i => i.id !== item.id), [to]: [moved, ...(items[to] || [])] });
        if (to === "waiting" && !moved.waitingFor)
            setEditCand({ list: "waiting", item: moved });
    };
    const restore = id => {
        const it = (items.done || []).find(i => i.id === id);
        if (it)
            move("done", id, restoreList(items, it), { doneAt: undefined, doneFrom: undefined });
    };
    // Permanent delete — tombstoned so the deletion propagates through merge
    // instead of the item resurrecting from another device. (Ctrl+Z still
    // undoes it: the restore is re-stamped newer than the tombstone.)
    const del = (list, id) => upd({ ...items, [list]: items[list].filter(i => i.id !== id),
        tombstones: { ...items.tombstones, [id]: Date.now() } });
    // Edit an item's own fields in place. Project↔action links are by id since
    // schema v2, so renaming a project needs no cascade — links can't go stale.
    const applyEdit = (list, item, patch) => {
        if (list === "projects") {
            upd({ ...items, projects: items.projects.map(p => p.id === item.id
                    ? { ...p, title: patch.title, note: patch.note, dueDate: patch.dueDate, dueTime: patch.dueTime, startDate: patch.startDate } : p) });
            return;
        }
        // base the merge on the STORED item (not the passed one) — Today/Calendar pass a
        // view object carrying _list/_kind that must not leak into persisted state.
        upd({ ...items, [list]: items[list].map(i => i.id === item.id
                ? { ...i, title: patch.title, note: patch.note, projectId: patch.projectId !== undefined ? patch.projectId : i.projectId,
                    context: patch.context, dueDate: patch.dueDate, dueTime: patch.dueTime, startDate: patch.startDate,
                    waitingFor: patch.waitingFor, energy: patch.energy, time: patch.time }
                : i) });
    };
    // Star/un-star a Next Action as today's focus (ephemeral, dated — see TodayView).
    const toggleFocus = id => {
        const t = isoDate(new Date());
        upd({ ...items, next: items.next.map(i => i.id === id ? { ...i, focusDate: i.focusDate === t ? "" : t } : i) });
    };
    const handleStalledDecision = (decision, proj, extra) => {
        let n = { ...items };
        if (decision === "next" && extra) {
            const a = { ...mk(extra.title), projectId: proj.id, context: extra.context, dueDate: extra.dueDate };
            n = { ...n, next: [a, ...n.next] };
        }
        if (decision === "waiting" && extra) {
            // GTD: a delegated step IS the project's next move — the project stays
            // active (and no longer counts as stalled) with a linked Waiting For.
            const w = { ...mk(extra.waitingFor), waitingFor: extra.waitingFor, projectId: proj.id };
            n = { ...n, waiting: [w, ...n.waiting] };
        }
        if (decision === "someday")
            n = { ...n, projects: n.projects.filter(p => p.id !== proj.id), someday: [proj, ...n.someday] };
        if (decision === "close")
            n = { ...n, projects: n.projects.filter(p => p.id !== proj.id), done: [{ ...proj, doneAt: ts(), doneFrom: "projects" }, ...n.done] };
        upd(n);
    };
    const confirmComplete = (list, id, decision, nextAct) => {
        const item = items[list].find(i => i.id === id);
        if (!item)
            return;
        const pid = item.projectId || "";
        let n = { ...items, [list]: items[list].filter(i => i.id !== id), done: [{ ...item, doneAt: ts(), doneFrom: list }, ...items.done] };
        if (decision === "next" && nextAct)
            n = { ...n, next: [nextAct, ...n.next] };
        if (decision === "close" && pid) {
            const p = n.projects.find(p => p.id === pid);
            if (p)
                n = { ...n, projects: n.projects.filter(x => x.id !== pid), done: [{ ...p, doneAt: ts(), doneFrom: "projects" }, ...n.done] };
        }
        if (decision === "waiting" && nextAct && pid) {
            const waitItem = { ...mk(nextAct.waitingFor), waitingFor: nextAct.waitingFor, projectId: pid };
            n = { ...n, waiting: [waitItem, ...n.waiting] };
        }
        if (decision === "someday" && pid) {
            const p = n.projects.find(p => p.id === pid);
            if (p)
                n = { ...n, projects: n.projects.filter(x => x.id !== pid), someday: [p, ...n.someday] };
            // its remaining next actions are parked with it, still linked, so nothing thought through is lost
            n = { ...n, next: n.next.filter(a => a.projectId !== pid), someday: [...n.someday, ...n.next.filter(a => a.projectId === pid)] };
        }
        upd(n);
        setComplCand(null);
    };
    const renderChat = compact => (React.createElement(ChatView, { compact: compact, agent: agent, model: aiModel, onModel: pickModel, items: items, todayISO: isoDate(new Date()), onApply: applyAi, onSaveContext: text => upd({ ...itemsRef.current, agentContext: text }) }));
    const renderReview = onGoto => {
        const at = items._reviewedAt || 0;
        return (React.createElement(WeeklyReview, { items: items, todayISO: isoDate(new Date()), reviewedAt: at, daysSinceReview: at ? Math.floor((Date.now() - at) / 86400000) : null, reviewDay: items._reviewDay == null ? 6 : items._reviewDay, onSetReviewDay: d => upd({ ...items, _reviewDay: d }), onComplete: () => { upd({ ...items, _reviewedAt: Date.now() }); closeAi("review"); }, onGoto: onGoto, ai: aiOn ? { ...aiPanel("review"), onRun: facts => runAi("review", facts) } : null }));
    };
    // In the desktop app the window itself becomes the float, and its main process tracks which it is.
    const [deskFloat, setDeskFloat] = useState(false);
    React.useEffect(() => { if (window.GTDDesktop)
        window.GTDDesktop.onMode(m => setDeskFloat(m === "float")); }, []);
    const showMain = () => { if (window.GTDDesktop)
        window.GTDDesktop.expand(); window.focus(); };
    // An action of a project still needs its "what's next?", which only the main layout can ask.
    const floatComplete = (list, it) => it.projectId ? (setComplCand({ list, item: it }), showMain()) : confirmComplete(list, it.id, "later", null);
    const renderFloat = () => {
        const today = day;
        const pm = projIndex(items);
        return (React.createElement(FloatToday, { items: items, todayISO: today, pnameOf: i => (i && i.projectId && pm.get(i.projectId)) || null, onComplete: floatComplete, onToggleFocus: toggleFocus, canUndo: history.length > 0, onUndo: undo, onOpen: v => { setActive(v); setCtx("all"); setShowForm(false); showMain(); }, onCapture: captureThought, onStartPomo: canStartPomo ? startPomo : null, pomoBar: renderPomoBar(true), updateReady: updateReady, onReload: () => window.location.reload(), inbox: {
                next: (it, title) => move("inbox", it.id, "next", { title, context: "@anywhere" }),
                start: canStartPomo ? (it, title) => { move("inbox", it.id, "next", { title, context: "@anywhere" }); startPomo({ id: it.id, title }); } : null,
                to: (it, list, patch) => move("inbox", it.id, list, patch),
                trash: it => del("inbox", it.id),
                more: it => { setProcItem(it); showMain(); },
                sort: aiOn ? () => agent.send(AGENT_SORT_INBOX) : null,
            }, renderView: (v, onGoto) => v === "chat" ? renderChat(true)
                : v === "review" ? renderReview(onGoto)
                    : v === "calendar" ? (React.createElement(CalendarView, { compact: true, items: items, pnameOf: i => (i && i.projectId && pm.get(i.projectId)) || null, onComplete: floatComplete, onEdit: (list, item) => { setEditCand({ list, item }); showMain(); }, onGoto: onGoto })) : null, onClose: showMain }));
    };
    // `?capture=1` — home-screen "quick capture" shortcut lands with the box focused
    const captureRef = React.useRef(null);
    React.useEffect(() => {
        if (!LAUNCH.focusCapture)
            return;
        const t = setTimeout(() => { try {
            captureRef.current && captureRef.current.focus();
        }
        catch (e) { } }, 60);
        return () => clearTimeout(t);
    }, []);
    if (!items)
        return (React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", color: "var(--muted)", fontSize: 14 } }, "Loading\u2026"));
    if (deskFloat)
        return renderFloat();
    const searchable = ["next", "waiting", "projects", "someday", "reference", "done"].includes(active);
    const raw = (items[active] || []).filter(i => !searchable || matchesText(i, q));
    const shown = active === "next"
        ? raw.filter(i => (ctx === "all" || i.context === ctx) && fitsLevel(ENERGIES, i.energy, enerF) && fitsLevel(TIMES, i.time, timeF))
        : raw;
    const counts = Object.fromEntries(LISTS.map(l => [l, (items[l] || []).length]));
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayDone = (items.done || []).filter(i => new Date(i.doneAt || i.created) >= todayStart).length;
    const plannedCount = DATED.reduce((n, l) => n + (items[l] || []).filter(i => i.dueDate).length, 0);
    const todayISO = day;
    // GTD tickler: in the act-now lists, hide actions whose start date is still in the
    // future — they live in a collapsed "Scheduled to start later" section and resurface
    // automatically on their start day.
    const canDefer = active === "next" || active === "waiting";
    const liveShown = canDefer ? engageSort(shown.filter(i => !isDeferred(i, todayISO)), todayISO) : shown;
    const deferredShown = canDefer
        ? shown.filter(i => isDeferred(i, todayISO)).sort((a, b) => a.startDate.localeCompare(b.startDate))
        : [];
    // sidebar badge — same derivation as the Today view, so the two always agree
    const todayList = todayRows(items, todayISO);
    const todayFocus = { count: todayList.length, overdue: todayList.some(r => r._kind === "overdue") };
    // Project link helpers (id-based since schema v2)
    const pmap = projIndex(items); // id → project title
    const pnameOf = i => (i && i.projectId && pmap.get(i.projectId)) || null; // for chips/grouping
    const ctxs = (items.contexts && items.contexts.length) ? items.contexts : CONTEXTS;
    const projActions = {}; // projectId → linked next actions
    const projWaiting = {}; // projectId → linked waiting-for items
    (items.next || []).forEach(a => { if (a.projectId)
        (projActions[a.projectId] = projActions[a.projectId] || []).push(a); });
    (items.waiting || []).forEach(a => { if (a.projectId)
        (projWaiting[a.projectId] = projWaiting[a.projectId] || []).push(a); });
    // Weekly Review cadence (GTD's keystone Reflect habit). _reviewedAt is a synced
    // state timestamp; _reviewDay is the chosen review weekday (0=Sun … 6=Sat, default
    // Saturday). It's only flagged "due" from that weekday onward each week (not a rolling
    // 7-day timer) until done — so the nudge lands on your review day, then clears.
    const reviewedAt = items._reviewedAt || 0;
    const reviewDay = items._reviewDay == null ? 6 : items._reviewDay;
    const daysSinceReview = reviewedAt ? Math.floor((Date.now() - reviewedAt) / 86400000) : null;
    const reviewWindowStart = (() => {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        d.setDate(d.getDate() - ((d.getDay() - reviewDay + 7) % 7)); // most recent reviewDay (today if it is one)
        return d.getTime();
    })();
    const reviewDue = reviewedAt < reviewWindowStart; // not reviewed since this week's review day
    // cloud sync status (syncTick forces this to re-evaluate after each sync)
    void syncTick;
    const odReady = Drive.available();
    const odOn = odReady && Drive.enabled() && !!odAccount;
    const syncLabel = !odReady ? null
        : !odOn ? "☁ Connect OneDrive"
            : syncing ? "☁ Syncing…"
                : (typeof navigator !== "undefined" && navigator.onLine === false) ? "☁ Offline"
                    : syncFailed ? "☁ Sync failed — open Settings"
                        : lastSyncRef.current ? `☁ Synced ${relTime(lastSyncRef.current)}` : "☁ Connected";
    const go = l => { setActive(l); setCtx("all"); setShowForm(false); setNavOpen(false); };
    const badgeOf = l => l === "today" ? todayFocus.count : l === "inbox" ? counts.inbox : 0;
    const navMore = NAV_MORE.filter(l => l !== "chat" || aiOn);
    const moreShown = moreNav || navMore.includes(active);
    const navRow = l => (React.createElement("button", { key: l, className: "nav-row" + (active === l ? " on" : ""), "aria-current": active === l ? "page" : undefined, onClick: () => go(l) },
        React.createElement(Ico, { n: l }),
        React.createElement("span", null, META[l].label),
        l === "review" && reviewDue ? React.createElement("em", null, "due") : badgeOf(l) > 0 && React.createElement("b", { className: l === "today" && todayFocus.overdue ? "late" : "" }, badgeOf(l))));
    const inTasks = NAV_TASKS.includes(active) || navMore.includes(active);
    return (React.createElement("div", { className: "app-shell" },
        React.createElement("aside", { className: "app-sidebar" },
            React.createElement("div", { style: { padding: "18px 18px 10px", fontWeight: 700, fontSize: 18, letterSpacing: "-.3px" } }, "Cadence"),
            React.createElement("div", { className: "sb-capture", style: { display: "flex", gap: 6, padding: "0 12px 12px" } },
                React.createElement("input", { ref: captureRef, "data-capture": "", className: "in", value: capture, onChange: e => setCapture(e.target.value), onKeyDown: e => e.key === "Enter" && !e.nativeEvent.isComposing && quickCapture(), placeholder: "Capture a thought\u2026", "aria-label": "Capture to Inbox" }),
                React.createElement("button", { className: "btn btn-ghost", onClick: quickCapture, "aria-label": "Add to Inbox", style: { padding: "0 11px" } },
                    React.createElement(Ico, { n: "plus", s: 16 }))),
            React.createElement("nav", { style: { flex: 1, padding: "0 10px" } },
                NAV_DAY.map(navRow),
                React.createElement("div", { className: "nav-head" }, "Tasks"),
                NAV_TASKS.map(navRow),
                React.createElement("button", { className: "nav-head", "aria-expanded": moreShown, onClick: () => setMoreNav(m => !m) },
                    "More ",
                    React.createElement(Ico, { n: moreShown ? "up" : "down", s: 14 })),
                moreShown && navMore.map(navRow)),
            React.createElement("div", { style: { padding: "8px 10px 12px", borderTop: "1px solid var(--line)" } },
                React.createElement("button", { className: "nav-row", onClick: () => setShowData(true) },
                    React.createElement(Ico, { n: "settings" }),
                    React.createElement("span", null, "Settings")),
                syncLabel && React.createElement("button", { className: "sync-row", onClick: () => setShowData(true) }, syncLabel),
                React.createElement("div", { className: "sync-row" },
                    "Cadence ",
                    APP_VERSION))),
        React.createElement("div", { className: "app-main" },
            React.createElement("div", { className: "main-head", style: { padding: "14px 22px", background: "var(--surface)", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0, gap: 10 } },
                React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, minWidth: 0 } },
                    React.createElement("h1", null, active === "today" ? new Date(day + "T12:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }).replace(",", "") : META[active].label)),
                React.createElement("div", { style: { display: "flex", gap: 6, alignItems: "center" } },
                    history.length > 0 && (React.createElement("button", { onClick: undo, title: "Undo (Ctrl+Z)", "aria-label": "Undo", className: "btn btn-ghost btn-sm" },
                        React.createElement(Ico, { n: "undo", s: 16 }),
                        " Undo")),
                    canStartPomo && ["inbox", "next", "review"].includes(active) && (React.createElement("button", { onClick: () => startPomo({ id: null, title: active === "next" && ctx !== "all" ? `Batch ${ctx}` : META[active].label }), title: "Start a pomodoro on this view \u2014 clear the Inbox, run the review, or batch small actions in one context", "aria-label": "Start a pomodoro on this view", className: "btn btn-ghost btn-sm" },
                        React.createElement(Ico, { n: "timer", s: 18 }))),
                    window.GTDDesktop && (React.createElement("button", { onClick: window.GTDDesktop.float, title: "Shrink to a floating, always-on-top window", className: "btn btn-ghost btn-sm" }, "\u2922 Float")),
                    syncFailed && odOn && (React.createElement("button", { onClick: () => setShowData(true), title: "The last sync with OneDrive failed. Open Settings to sign in again.", className: "btn btn-ghost btn-sm", style: { color: "var(--red)", borderColor: "var(--red)" } }, "\u2601 !")),
                    formList === active && active !== "inbox" && (React.createElement("button", { onClick: () => setShowForm(s => !s), className: "btn btn-ghost btn-sm" }, showForm ? "Close" : "Add")),
                    React.createElement("button", { className: "btn btn-ghost btn-sm phone-only", onClick: () => setShowData(true), "aria-label": "Settings" },
                        React.createElement(Ico, { n: "settings", s: 18 })))),
            inTasks && (React.createElement("nav", { className: "task-tabs phone-only", "aria-label": "Task lists" },
                NAV_TASKS.map(l => React.createElement("button", { key: l, className: active === l ? "on" : "", "aria-current": active === l ? "page" : undefined, onClick: () => go(l) },
                    META[l].label,
                    l === "inbox" && counts.inbox > 0 ? " " + counts.inbox : "")),
                React.createElement("button", { className: navMore.includes(active) ? "on" : "", "aria-expanded": navOpen, onClick: () => setNavOpen(true) }, navMore.includes(active) ? META[active].label : "More"))),
            renderPomoBar(false),
            active === "next" && (React.createElement("div", { className: "filter-bar", style: { padding: "6px 24px 8px", display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", flexShrink: 0 } },
                ["all", ...ctxs].map(c => (React.createElement("button", { key: c, onClick: () => setCtx(c), className: "chip" + (ctx === c ? " on" : "") }, c === "all" ? "All" : c))),
                React.createElement("span", { style: { width: 1, height: 18, background: "var(--line)", margin: "0 3px" } }),
                React.createElement("select", { value: enerF, onChange: e => setEnerF(e.target.value), title: "Filter by energy available", className: "chip" + (enerF !== "all" ? " on" : ""), style: { padding: "0 8px" } },
                    React.createElement("option", { value: "all" }, "\uD83D\uDD0B Any energy"),
                    ENERGIES.map(e => React.createElement("option", { key: e, value: e },
                        "\uD83D\uDD0B ",
                        e))),
                React.createElement("select", { value: timeF, onChange: e => setTimeF(e.target.value), title: "Filter by time available", className: "chip" + (timeF !== "all" ? " on" : ""), style: { padding: "0 8px" } },
                    React.createElement("option", { value: "all" }, "\u23F1 Any time"),
                    TIMES.map(t => React.createElement("option", { key: t, value: t },
                        "\u23F1 ",
                        t))))),
            showForm && formList === active && (React.createElement("div", { className: "add-form", style: { padding: "12px 22px", background: "var(--bg)", borderBottom: "1px solid var(--line)", flexShrink: 0 } },
                React.createElement("div", { style: { display: "flex", gap: 8 } },
                    React.createElement("input", { autoFocus: true, className: "in", style: { flex: 1 }, value: form.title, onChange: e => setForm({ ...form, title: e.target.value }), onKeyDown: e => e.key === "Enter" && !e.nativeEvent.isComposing && addItem(), placeholder: placeFor(formList) }),
                    React.createElement("button", { className: "btn btn-pri", onClick: addItem }, "Add")),
                ["next", "projects", "waiting"].includes(active) && (React.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "flex-end", marginTop: 9 } },
                    (active === "next" || active === "waiting") && items.projects.length > 0 && (React.createElement("label", { className: "fld", style: { flex: "0 1 200px", minWidth: 0 } },
                        React.createElement("span", null, "Project"),
                        React.createElement("select", { className: "in in-sm", style: { width: "100%" }, value: form.projectId, onChange: e => setForm({ ...form, projectId: e.target.value }) },
                            React.createElement("option", { value: "" }, "\u2014"),
                            items.projects.map(p => React.createElement("option", { key: p.id, value: p.id }, p.title))))),
                    active === "next" && (React.createElement("label", { className: "fld" },
                        React.createElement("span", null, "Context"),
                        React.createElement("select", { className: "in in-sm", value: form.context, onChange: e => setForm({ ...form, context: e.target.value }) }, ctxs.map(c => React.createElement("option", { key: c }, c))))),
                    active === "waiting" && (React.createElement("label", { className: "fld", style: { flex: "1 1 160px" } },
                        React.createElement("span", null, "From whom"),
                        React.createElement("input", { className: "in in-sm", value: form.waitingFor, onChange: e => setForm({ ...form, waitingFor: e.target.value }), placeholder: "Person / source" }))),
                    active === "next" && (React.createElement(React.Fragment, null,
                        React.createElement("label", { className: "fld" },
                            React.createElement("span", null, "Energy"),
                            React.createElement("select", { className: "in in-sm", value: form.energy, onChange: e => setForm({ ...form, energy: e.target.value }) },
                                React.createElement("option", { value: "" }, "\u2014"),
                                ENERGIES.map(en => React.createElement("option", { key: en, value: en }, en)))),
                        React.createElement("label", { className: "fld" },
                            React.createElement("span", null, "Time"),
                            React.createElement("select", { className: "in in-sm", value: form.time, onChange: e => setForm({ ...form, time: e.target.value }) },
                                React.createElement("option", { value: "" }, "\u2014"),
                                TIMES.map(t => React.createElement("option", { key: t, value: t }, t)))))),
                    React.createElement("label", { className: "fld" },
                        React.createElement("span", null, "Start"),
                        React.createElement("input", { className: "in in-sm", type: "date", value: form.startDate, onChange: e => setForm({ ...form, startDate: e.target.value }) })),
                    React.createElement("label", { className: "fld" },
                        React.createElement("span", null, "Due"),
                        React.createElement("input", { className: "in in-sm", type: "date", value: form.dueDate, onChange: e => setForm({ ...form, dueDate: e.target.value, dueTime: e.target.value ? form.dueTime : "" }) }),
                        React.createElement(DateClash, { start: form.startDate, due: form.dueDate })),
                    form.dueDate && (React.createElement("label", { className: "fld", title: "Optional \u2014 set a time only for a real appointment" },
                        React.createElement("span", null, "Time"),
                        React.createElement("input", { className: "in in-sm", type: "time", value: form.dueTime, onChange: e => setForm({ ...form, dueTime: e.target.value }) }))))))),
            React.createElement("div", { className: "main-body", style: { flex: 1, overflowY: "auto", padding: "16px 24px 32px" } },
                React.createElement("div", { className: active === "today" || active === "calendar" || active === "review" || active === "chat" ? "" : "col", style: active === "chat" ? { height: "100%" } : undefined },
                    searchable && ((items[active] || []).length > 5 || q) && (React.createElement("input", { type: "search", className: "in in-sm", value: q, onChange: e => setQ(e.target.value), placeholder: "Search " + META[active].label + "…", "aria-label": "Search " + META[active].label, style: { width: "100%", marginBottom: 10 } })),
                    active === "today" ? (React.createElement(TodayView, { items: items, archive: archive, todayISO: todayISO, pnameOf: pnameOf, reviewDue: reviewDue, onComplete: (list, item) => setComplCand({ list, item }), onToggleFocus: toggleFocus, onStartPomo: canStartPomo ? startPomo : null, onEdit: (list, item) => setEditCand({ list, item }), onGoto: go })) : active === "calendar" ? (React.createElement(CalendarView, { items: items, pnameOf: pnameOf, onComplete: (list, item) => setComplCand({ list, item }), onEdit: (list, item) => setEditCand({ list, item }), onGoto: list => { setActive(list); setCtx("all"); setNavOpen(false); } })) : active === "workout" ? (React.createElement(WorkoutView, { items: items, archive: archive, onPlans: p => upd({ ...itemsRef.current, workoutPlans: p }), onFinish: it => { const cur = itemsRef.current; upd({ ...cur, done: [it, ...(cur.done || [])] }); } })) : active === "chat" ? (renderChat(false)) : active === "review" ? (renderReview(list => { setActive(list); setCtx("all"); setNavOpen(false); })) : active === "projects" ? (shown.length === 0
                        ? React.createElement(EmptyState, { list: "projects" })
                        : shown.map(p => (React.createElement(ProjCard, { key: p.id, proj: p, actions: projActions[p.id] || [], waiting: projWaiting[p.id] || [], ctxs: ctxs, onDelete: () => del("projects", p.id), onEdit: () => setEditCand({ list: "projects", item: p }), onEditAction: (l, a) => setEditCand({ list: l, item: a }), onCompleteAction: (l, id) => setComplCand({ list: l, item: (items[l] || []).find(i => i.id === id) }), onDeleteAction: (l, id) => del(l, id), onStalledDecision: handleStalledDecision, onAiBreakdown: aiOn ? (pr => runAi("breakdown", pr)) : null })))) : active === "done" ? (React.createElement(DoneView, { items: shown, pnameOf: pnameOf, archiveCount: archive.length, onRestore: restore, del: del })) : active === "inbox" ? (shown.length === 0
                        ? React.createElement(EmptyState, { list: "inbox" })
                        : React.createElement(InboxFocus, { item: shown[shown.length - 1 - inboxSkip % shown.length], total: shown.length, rest: shown.filter((_, k) => k !== shown.length - 1 - inboxSkip % shown.length), onProcess: () => setProcItem(shown[shown.length - 1 - inboxSkip % shown.length]), onSkip: shown.length > 1 ? () => setInboxSkip(s => s + 1) : null, onPick: it => setInboxSkip(shown.length - 1 - shown.indexOf(it)), onEdit: () => setEditCand({ list: "inbox", item: shown[shown.length - 1 - inboxSkip % shown.length] }), onSort: aiOn ? () => { agent.send(AGENT_SORT_INBOX); setActive("chat"); } : null })) : (liveShown.length === 0 && deferredShown.length === 0) ? (React.createElement(EmptyState, { list: active, ctx: ctx })) : (React.createElement("div", null,
                        React.createElement("div", { className: "panel" }, liveShown.map(item => (React.createElement(ItemCard, { key: item.id, item: item, list: active, pname: pnameOf(item), onComplete: () => setComplCand({ list: active, item }), onDelete: () => del(active, item.id), onProcess: null, onRestore: active === "done" ? () => restore(item.id) : null, onMove: ["next", "waiting", "someday", "projects", "reference"].includes(active)
                                ? to => relocate(active, item, to)
                                : null, onPromote: active === "next" ? () => setPromoteCand(item) : null, onEdit: ["next", "waiting", "someday", "reference"].includes(active) ? () => setEditCand({ list: active, item }) : null, onToggleFocus: active === "next" ? () => toggleFocus(item.id) : null, focused: active === "next" && item.focusDate === todayISO, onStartPomo: active === "next" && canStartPomo ? () => startPomo(item) : null, currentList: active })))),
                        deferredShown.length > 0 && (React.createElement(DeferredSection, { count: deferredShown.length }, deferredShown.map(item => (React.createElement(ItemCard, { key: item.id, item: item, list: active, pname: pnameOf(item), onComplete: () => setComplCand({ list: active, item }), onDelete: () => del(active, item.id), onProcess: null, onRestore: null, onMove: to => relocate(active, item, to), onPromote: active === "next" ? () => setPromoteCand(item) : null, onEdit: () => setEditCand({ list: active, item }), onToggleFocus: null, focused: false, currentList: active }))))))))),
            React.createElement(RestBar, { onOpen: () => go("workout"), awake: active === "workout" }),
            React.createElement("nav", { className: "tabbar phone-only", "aria-label": "Main" }, [["today", "Today"], ["tasks", "Tasks"], ["+", ""], ["calendar", "Calendar"], ["workout", "Training"]].map(([l, label]) => l === "+"
                ? React.createElement("button", { key: l, className: "tab-add", onClick: () => setCapOpen(true), "aria-label": "Capture a thought" },
                    React.createElement(Ico, { n: "plus", s: 24 }))
                : React.createElement("button", { key: l, className: (l === "tasks" ? inTasks : active === l) ? "on" : "", "aria-current": (l === "tasks" ? inTasks : active === l) ? "page" : undefined, onClick: () => go(l === "tasks" ? "next" : l) },
                    React.createElement(Ico, { n: l === "tasks" ? "next" : l, s: 22 }),
                    React.createElement("span", null, label),
                    l === "tasks" && counts.inbox > 0 && React.createElement("i", { "aria-label": counts.inbox + " in the Inbox" }))))),
        navOpen && (React.createElement("div", { className: "ov sheet-ov", onClick: e => e.target === e.currentTarget && setNavOpen(false) },
            React.createElement("div", { className: "sheet", role: "dialog", "aria-label": "More" }, navMore.map(navRow)))),
        capOpen && (React.createElement("div", { className: "ov sheet-ov", onClick: e => e.target === e.currentTarget && setCapOpen(false) },
            React.createElement("form", { className: "sheet", role: "dialog", "aria-label": "Capture", onSubmit: e => { e.preventDefault(); if (capture.trim())
                    quickCapture(); setCapOpen(false); } },
                React.createElement("label", { style: { display: "block", fontSize: 14, fontWeight: 600, marginBottom: 8 }, htmlFor: "cap" }, "What's on your mind?"),
                React.createElement("div", { style: { display: "flex", gap: 8 } },
                    React.createElement("input", { id: "cap", autoFocus: true, className: "in", value: capture, onChange: e => setCapture(e.target.value), style: { flex: 1, minWidth: 0, height: 48 } }),
                    React.createElement("button", { className: "btn btn-pri", style: { minHeight: 48 } }, "Save")),
                React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", marginTop: 8 } }, "Goes to your Inbox.")))),
        React.createElement("input", { ref: fileInputRef, type: "file", accept: "application/json,.json", onChange: onImportFile, style: { display: "none" } }),
        showData && (React.createElement(DataModal, { counts: counts, archiveCount: archive.length, pomoConfig: items.pomoConfig, onPomoConfig: c => upd({ ...itemsRef.current, pomoConfig: c }), contexts: ctxs, onAddContext: c => {
                let x = (c || "").trim();
                if (!x)
                    return;
                if (!x.startsWith("@"))
                    x = "@" + x;
                if (items.contexts.some(e => e.toLowerCase() === x.toLowerCase()))
                    return;
                upd({ ...items, contexts: [...items.contexts, x] });
            }, onDelContext: c => {
                if (c === "@anywhere")
                    return; // the neutral default stays
                upd({ ...items, contexts: items.contexts.filter(x => x !== c) });
            }, onExport: () => exportData({ ...items, archive }), onImport: triggerImport, cloud: {
                ready: odReady, configured: !!MS_CLIENT_ID,
                account: odAccount, syncing,
                lastSynced: lastSyncRef.current, failed: syncFailed,
                onConnect: connectDrive, onDisconnect: disconnectDrive, onSyncNow: syncNow,
            }, ai: {
                hasKey: aiOn, masked: Ai.masked(), model: aiModel, onModel: pickModel, online: aiOnline,
                test: aiTest, onSave: saveAiKey, onClear: () => saveAiKey(""), onTest: testAiKey,
            }, onClose: () => setShowData(false) })),
        complCand && complCand.item && (React.createElement(CompleteModal, { item: complCand.item, list: complCand.list, pname: pnameOf(complCand.item), ctxs: ctxs, onConfirm: (d, a) => confirmComplete(complCand.list, complCand.item.id, d, a), onClose: () => setComplCand(null) })),
        promoteCand && (React.createElement(PromoteModal, { item: promoteCand, onConfirm: outcome => {
                const proj = { ...mk(outcome), dueDate: promoteCand.dueDate || "" };
                upd({
                    ...items,
                    next: items.next.map(a => a.id === promoteCand.id ? { ...a, projectId: proj.id } : a),
                    projects: [proj, ...items.projects],
                });
                setPromoteCand(null);
            }, onClose: () => setPromoteCand(null) })),
        editCand && (React.createElement(EditModal, { item: editCand.item, list: editCand.list, ctxs: ctxs, projects: items.projects, onConfirm: patch => { applyEdit(editCand.list, editCand.item, patch); setEditCand(null); }, onClose: () => setEditCand(null) })),
        aiJob && aiJob.kind === "breakdown" && (React.createElement(AiModal, { title: "\u2728 Break down a project", subtitle: aiJob.target ? aiJob.target.title : "", ai: { ...aiPanel("breakdown"), onRun: () => runAi("breakdown", aiJob.target) } })),
        procItem && (React.createElement(ProcessModal, { item: procItem, ctxs: ctxs, projects: items.projects, ai: aiOn ? (p => ({ ...p, onRun: () => runAi("clarify", procItem), onApply: c => { p.onApply(c); setProcItem(null); } }))(aiPanel("clarify")) : null, onMove: (to, patch) => move("inbox", procItem.id, to, patch), onMoveAsProject: (patch, first) => {
                const src = items.inbox.find(i => i.id === procItem.id);
                if (!src)
                    return;
                let n = { ...items, inbox: items.inbox.filter(i => i.id !== procItem.id), projects: [{ ...src, ...patch }, ...items.projects] };
                if (first.type === "next") {
                    const a = { ...mk(first.title), projectId: src.id, context: first.context, dueDate: first.dueDate, dueTime: first.dueTime || "", startDate: first.startDate };
                    n = { ...n, next: [a, ...n.next] };
                }
                else {
                    const w = { ...mk(first.waitingFor), waitingFor: first.waitingFor, projectId: src.id };
                    n = { ...n, waiting: [w, ...n.waiting] };
                }
                upd(n);
                closeProc();
            }, onTrash: () => { del("inbox", procItem.id); closeProc(); }, onClose: closeProc })),
        updateReady && (React.createElement("div", { style: { position: "fixed", left: "50%", bottom: 18, transform: "translateX(-50%)", zIndex: 400,
                display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: "var(--ink)", color: "var(--bg)",
                borderRadius: 10, boxShadow: "0 10px 30px rgba(0,0,0,.3)", fontSize: 13, maxWidth: "92vw" } },
            React.createElement("span", null, "\uD83D\uDD04 A new version is ready."),
            React.createElement("button", { onClick: () => window.location.reload(), style: { padding: "5px 12px", background: "var(--accent)", color: "var(--on-accent)", border: "none", borderRadius: 7, cursor: "pointer", fontSize: 13, fontWeight: 700 } }, "Reload"),
            React.createElement("button", { onClick: () => setUpdateReady(false), title: "Dismiss", style: { background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: 16, lineHeight: 1, padding: "0 2px" } }, "\u00D7")))));
}
// ── DoneView / DoneGroup ──────────────────────────────────────
function DoneView({ items, pnameOf, archiveCount, onRestore, del }) {
    const [groupBy, setGroupBy] = useState("time");
    const archiveNote = archiveCount > 0 && (React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", padding: "10px 2px 0" } },
        "\uD83D\uDDC4 ",
        archiveCount,
        " older item",
        archiveCount !== 1 ? "s" : "",
        " in the archive (rotated out after ",
        ARCHIVE_DAYS,
        " days \u2014 included in backup files)."));
    if (items.length === 0)
        return React.createElement("div", null,
            React.createElement(EmptyState, { list: "done" }),
            archiveNote);
    const groups = groupBy === "time" ? doneByTime(items) : doneByProject(items, pnameOf);
    return (React.createElement("div", null,
        React.createElement("div", { style: { display: "flex", gap: 5, marginBottom: 12 } }, [["time", "By date"], ["project", "By project"]].map(([g, lbl]) => (React.createElement("button", { key: g, onClick: () => setGroupBy(g), className: "chip" + (groupBy === g ? " on" : "") }, lbl)))),
        groups.map(g => (React.createElement(DoneGroup, { key: g.label, group: g, pnameOf: pnameOf, onRestore: onRestore, onDelete: id => del("done", id) }))),
        archiveNote));
}
function DoneGroup({ group, pnameOf, onRestore, onDelete }) {
    const [open, setOpen] = useState(group.defaultOpen);
    return (React.createElement("div", { style: { marginBottom: 8 } },
        React.createElement("button", { onClick: () => setOpen(o => !o), style: { display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "7px 12px",
                background: "var(--bg)", border: "1px solid var(--line)", borderRadius: 8,
                cursor: "pointer", textAlign: "left", marginBottom: open ? 6 : 0 } },
            React.createElement("span", { style: { flex: 1, fontSize: 12, fontWeight: 700, color: "var(--muted)" } }, group.label),
            React.createElement("span", { style: { fontSize: 12, color: "var(--muted)" } },
                group.items.length,
                " item",
                group.items.length !== 1 ? "s" : ""),
            React.createElement("span", { style: { fontSize: 11, color: "var(--muted)", display: "inline-block", transition: "transform .15s", transform: open ? "rotate(180deg)" : "none" } }, "\u25BC")),
        open && (React.createElement("div", { className: "panel" }, group.items.map(item => (React.createElement(ItemCard, { key: item.id, item: item, list: "done", pname: pnameOf ? pnameOf(item) : null, onRestore: () => onRestore(item.id), onDelete: () => onDelete(item.id) })))))));
}
// ── ProjCard ──────────────────────────────────────────────────
function ProjCard({ proj, actions, waiting, ctxs, onDelete, onEdit, onEditAction, onCompleteAction, onDeleteAction, onStalledDecision, onAiBreakdown }) {
    const [open, setOpen] = useState(false);
    const [stalledPhase, setStalledPhase] = useState(null); // null | "define" | "waiting"
    const [naTitle, setNaTitle] = useState("");
    const [naCtx, setNaCtx] = useState("@anywhere");
    const [naDue, setNaDue] = useState("");
    const [waitTxt, setWaitTxt] = useState("");
    // A project with a linked Waiting For isn't stalled — the ball is in someone
    // else's court, which is a legitimate GTD "next move".
    const stalled = actions.length === 0 && waiting.length === 0;
    const delegated = actions.length === 0 && waiting.length > 0;
    const resetStalled = () => { setStalledPhase(null); setNaTitle(""); setNaDue(""); setWaitTxt(""); };
    const [sure, setSure] = useState(false); // removing a project takes a second click
    const addAction = () => { if (naTitle.trim()) {
        onStalledDecision("next", proj, { title: naTitle.trim(), context: naCtx, dueDate: naDue });
        resetStalled();
    } };
    const defineForm = (React.createElement("div", { style: { background: "var(--accent-soft)", border: "1px solid var(--line)", borderRadius: 8, padding: "10px 12px", marginBottom: 8 } },
        React.createElement("div", { style: { fontSize: 12, fontWeight: 600, color: "var(--accent)", marginBottom: 6 } },
            "Next action for ",
            React.createElement("em", null, proj.title)),
        React.createElement("input", { autoFocus: true, value: naTitle, onChange: e => setNaTitle(e.target.value), onKeyDown: e => { if (e.key === "Enter" && !e.nativeEvent.isComposing)
                addAction(); }, placeholder: "What is the very next physical action?", style: { width: "100%", padding: "7px 9px", border: "1px solid var(--line)", borderRadius: 7, fontSize: 13, outline: "none", marginBottom: 6 } }),
        React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 8 } },
            React.createElement("select", { value: naCtx, onChange: e => setNaCtx(e.target.value), "aria-label": "Context", style: { padding: "6px 8px", border: "1px solid var(--line)", borderRadius: 7, fontSize: 12, background: "var(--surface)" } }, ctxs.map(c => React.createElement("option", { key: c }, c))),
            React.createElement("input", { type: "date", value: naDue, onChange: e => setNaDue(e.target.value), "aria-label": "Due date", style: { padding: "6px 8px", border: "1px solid var(--line)", borderRadius: 7, fontSize: 12 } })),
        React.createElement("div", { style: { display: "flex", gap: 6 } },
            React.createElement("button", { onClick: addAction, disabled: !naTitle.trim(), style: { flex: 1, padding: "7px", background: naTitle.trim() ? "var(--accent)" : "var(--line)", color: naTitle.trim() ? "var(--on-accent)" : "var(--muted)", border: "none", borderRadius: 7, cursor: naTitle.trim() ? "pointer" : "default", fontSize: 13, fontWeight: 600 } }, "\u2713 Add action"),
            React.createElement("button", { onClick: resetStalled, style: { padding: "7px 12px", background: "transparent", border: "1px solid var(--line)", borderRadius: 7, cursor: "pointer", fontSize: 13, color: "var(--accent)" } }, "Cancel"))));
    return (React.createElement("div", { style: { border: `1px solid ${stalled ? "var(--now)" : "var(--line)"}`, borderRadius: 10, overflow: "hidden", marginBottom: 8, background: "var(--surface)" } },
        React.createElement("div", { onClick: () => setOpen(o => !o), style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 14px", background: stalled ? "var(--now-soft)" : "var(--bg)", cursor: "pointer", gap: 10 } },
            React.createElement("div", { style: { flex: 1, minWidth: 0 } },
                React.createElement("div", { style: { fontWeight: 600, fontSize: 14, display: "flex", alignItems: "center", gap: 7 } },
                    proj.title,
                    stalled && React.createElement("span", { style: { fontSize: 12, background: "var(--now-soft)", color: "var(--now)", padding: "1px 7px", borderRadius: 20, fontWeight: 700 } }, "\u26A0\uFE0F stalled"),
                    delegated && React.createElement("span", { style: { fontSize: 12, background: "var(--accent-soft)", color: "var(--accent)", padding: "1px 7px", borderRadius: 20, fontWeight: 700 } }, "\u23F3 waiting")),
                React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginTop: 2 } },
                    actions.length,
                    " active action",
                    actions.length !== 1 ? "s" : "",
                    waiting.length ? ` · ${waiting.length} waiting` : "",
                    proj.dueDate ? ` · 📅 ${proj.dueDate}` : "")),
            onAiBreakdown && (React.createElement("button", { onClick: e => { e.stopPropagation(); onAiBreakdown(proj); }, title: "Ask Claude for the next action", className: "ibtn", style: { fontSize: 14 } }, "\u2728")),
            onEdit && (React.createElement("button", { onClick: e => { e.stopPropagation(); onEdit(); }, title: "Edit", className: "ibtn", style: { fontSize: 14 } }, "\u270E")),
            React.createElement("span", { style: { fontSize: 12, color: "var(--muted)", transform: open ? "rotate(180deg)" : "none", transition: "transform .15s" } }, "\u25BC")),
        open && (React.createElement("div", { style: { padding: "10px 14px", borderTop: "1px solid var(--line)" } },
            stalled ? (React.createElement("div", null,
                React.createElement("div", { style: { fontSize: 12, color: "var(--now)", background: "var(--now-soft)", padding: "7px 10px", borderRadius: 7, marginBottom: 10 } }, "No active next action \u2014 how do you want to handle this project?"),
                stalledPhase === null && (React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 8 } },
                    React.createElement("button", { onClick: () => setStalledPhase("define"), style: { padding: "9px 10px", background: "var(--accent-soft)", border: "1.5px solid var(--accent)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--accent)", textAlign: "left" } },
                        "\u26A1 Define next action",
                        React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--accent)", marginTop: 1 } }, "Keep it moving")),
                    React.createElement("button", { onClick: () => { onStalledDecision("close", proj, null); }, style: { padding: "9px 10px", background: "var(--ok-soft)", border: "1.5px solid var(--ok)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--ok)", textAlign: "left" } },
                        "\uD83C\uDF89 Mark complete",
                        React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--ok)", marginTop: 1 } }, "Outcome achieved")),
                    onAiBreakdown && (React.createElement("button", { onClick: () => onAiBreakdown(proj), style: { padding: "9px 10px", background: "var(--accent-soft)", border: "1.5px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--accent)", textAlign: "left" } },
                        "\u2728 Ask Claude",
                        React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--accent)", marginTop: 1 } }, "Name the very next action"))),
                    React.createElement("button", { onClick: () => setStalledPhase("waiting"), style: { padding: "9px 10px", background: "var(--accent-soft)", border: "1.5px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--accent)", textAlign: "left" } },
                        "\u23F3 Waiting for\u2026",
                        React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--accent)", marginTop: 1 } }, "Ball is in someone else's court")),
                    React.createElement("button", { onClick: () => { onStalledDecision("someday", proj, null); }, style: { padding: "9px 10px", background: "var(--bg)", border: "1.5px solid var(--muted)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--muted)", textAlign: "left" } },
                        "\uD83D\uDCA4 Someday/Maybe",
                        React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--muted)", marginTop: 1 } }, "Not a priority now")))),
                stalledPhase === "define" && defineForm,
                stalledPhase === "waiting" && (React.createElement("div", { style: { background: "var(--accent-soft)", border: "1px solid var(--accent-soft)", borderRadius: 8, padding: "10px 12px", marginBottom: 8 } },
                    React.createElement("div", { style: { fontSize: 12, fontWeight: 600, color: "var(--accent)", marginBottom: 6 } }, "What are you waiting for?"),
                    React.createElement("input", { autoFocus: true, value: waitTxt, onChange: e => setWaitTxt(e.target.value), onKeyDown: e => { if (e.key === "Enter" && waitTxt.trim()) {
                            onStalledDecision("waiting", proj, { waitingFor: waitTxt.trim() });
                            resetStalled();
                        } }, placeholder: "e.g. John's approval on the proposal", style: { width: "100%", padding: "7px 9px", border: "1px solid var(--line)", borderRadius: 7, fontSize: 13, outline: "none", marginBottom: 8 } }),
                    React.createElement("div", { style: { display: "flex", gap: 6 } },
                        React.createElement("button", { onClick: () => { if (waitTxt.trim()) {
                                onStalledDecision("waiting", proj, { waitingFor: waitTxt.trim() });
                                resetStalled();
                            } }, disabled: !waitTxt.trim(), style: { flex: 1, padding: "7px", background: waitTxt.trim() ? "var(--accent)" : "var(--line)", color: waitTxt.trim() ? "var(--on-accent)" : "var(--muted)", border: "none", borderRadius: 7, cursor: waitTxt.trim() ? "pointer" : "default", fontSize: 13, fontWeight: 600 } }, "\u23F3 Add to Waiting For"),
                        React.createElement("button", { onClick: resetStalled, style: { padding: "7px 12px", background: "transparent", border: "1px solid var(--accent-soft)", borderRadius: 7, cursor: "pointer", fontSize: 13, color: "var(--accent)" } }, "Cancel")))))) : (React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 5 } },
                actions.map(a => (React.createElement("div", { key: a.id, style: { display: "flex", alignItems: "flex-start", gap: 8, padding: "7px 8px", background: "var(--bg)", borderRadius: 7, border: "1px solid var(--line)" } },
                    React.createElement("button", { onClick: () => onCompleteAction("next", a.id), style: { width: 17, height: 17, borderRadius: "50%", border: "2px solid var(--control)", background: "var(--surface)", cursor: "pointer", flexShrink: 0, marginTop: 1 }, onMouseEnter: e => e.target.style.borderColor = "var(--accent)", onMouseLeave: e => e.target.style.borderColor = "var(--control)" }),
                    React.createElement("div", { style: { flex: 1, minWidth: 0 } },
                        React.createElement("div", { style: { fontSize: 13, fontWeight: 500, wordBreak: "break-word" } }, a.title),
                        React.createElement("div", { style: { display: "flex", gap: 5, marginTop: 3, flexWrap: "wrap" } },
                            a.context && a.context !== "@anywhere" && React.createElement(Tag, { bg: "var(--accent-soft)", c: "var(--accent)" }, a.context),
                            a.dueDate && React.createElement(Tag, { bg: isOver(a.dueDate) ? "var(--red-soft)" : "var(--ok-soft)", c: isOver(a.dueDate) ? "var(--red)" : "var(--ok)" },
                                isOver(a.dueDate) ? "⚠️ " : "📅 ",
                                dueLabel(a.dueDate, a.dueTime)))),
                    onEditAction && React.createElement("button", { onClick: () => onEditAction("next", a), title: "Edit", "aria-label": "Edit: " + a.title, className: "ibtn", style: { fontSize: 14 } }, "\u270E"),
                    React.createElement("button", { onClick: () => onDeleteAction("next", a.id), "aria-label": "Delete: " + a.title, style: { background: "none", border: "none", cursor: "pointer", color: "var(--control)", fontSize: 15, lineHeight: 1 }, onMouseEnter: e => e.target.style.color = "var(--red)", onMouseLeave: e => e.target.style.color = "var(--control)" }, "\u00D7")))),
                waiting.map(w => (React.createElement("div", { key: w.id, style: { display: "flex", alignItems: "flex-start", gap: 8, padding: "7px 8px", background: "var(--now-soft)", borderRadius: 7, border: "1px solid var(--now)" } },
                    React.createElement("button", { onClick: () => onCompleteAction("waiting", w.id), title: "Received / resolved", style: { width: 17, height: 17, borderRadius: "50%", border: "2px solid var(--now)", background: "var(--surface)", cursor: "pointer", flexShrink: 0, marginTop: 1 }, onMouseEnter: e => e.target.style.borderColor = "var(--now)", onMouseLeave: e => e.target.style.borderColor = "var(--now)" }),
                    React.createElement("div", { style: { flex: 1, minWidth: 0 } },
                        React.createElement("div", { style: { fontSize: 13, fontWeight: 500, wordBreak: "break-word" } },
                            "\u23F3 ",
                            w.title),
                        React.createElement("div", { style: { display: "flex", gap: 5, marginTop: 3, flexWrap: "wrap" } },
                            w.waitingFor && React.createElement(Tag, { bg: "var(--now-soft)", c: "var(--now)" },
                                "\uD83D\uDC64 ",
                                w.waitingFor),
                            w.dueDate && React.createElement(Tag, { bg: isOver(w.dueDate) ? "var(--red-soft)" : "var(--ok-soft)", c: isOver(w.dueDate) ? "var(--red)" : "var(--ok)" },
                                isOver(w.dueDate) ? "⚠️ " : "📅 ",
                                dueLabel(w.dueDate, w.dueTime)))),
                    onEditAction && React.createElement("button", { onClick: () => onEditAction("waiting", w), title: "Edit", "aria-label": "Edit: " + w.title, className: "ibtn", style: { fontSize: 14 } }, "\u270E"),
                    React.createElement("button", { onClick: () => onDeleteAction("waiting", w.id), "aria-label": "Delete: " + w.title, style: { background: "none", border: "none", cursor: "pointer", color: "var(--control)", fontSize: 15, lineHeight: 1 }, onMouseEnter: e => e.target.style.color = "var(--red)", onMouseLeave: e => e.target.style.color = "var(--control)" }, "\u00D7")))),
                stalledPhase === "define" ? defineForm : (React.createElement("button", { onClick: () => setStalledPhase("define"), className: "btn btn-ghost btn-sm", style: { alignSelf: "flex-start" } }, "+ Next action")))),
            React.createElement("div", { style: { display: "flex", gap: 6, marginTop: 10 } },
                !stalled && (React.createElement("button", { onClick: () => onStalledDecision("close", proj, null), title: "The outcome is achieved: move the project to Done", style: { flex: 1, padding: "6px", background: "var(--ok-soft)", border: "1px solid var(--ok)", borderRadius: 7, cursor: "pointer", fontSize: 12, fontWeight: 600, color: "var(--ok)" } }, "\uD83C\uDF89 Mark complete")),
                React.createElement("button", { onClick: () => { if (sure)
                        onDelete();
                    else {
                        setSure(true);
                        setTimeout(() => setSure(false), 4000);
                    } }, style: { flex: 1, padding: "6px", background: sure ? "var(--red-soft)" : "transparent", border: `1px ${sure ? "solid" : "dashed"} var(--red)`, borderRadius: 7, cursor: "pointer", fontSize: 12, color: "var(--red)", fontWeight: sure ? 700 : 400 } }, sure ? "Click again to remove it for good" : "Remove project"))))));
}
// ── DeferredSection ───────────────────────────────────────────
// Collapsed drawer (GTD tickler) holding actions whose start date is still in the
// future. Hidden from the active list until they resurface on their start day.
function DeferredSection({ count, children }) {
    const [open, setOpen] = useState(false);
    return (React.createElement("div", { style: { marginTop: 4, border: "1px dashed var(--control)", borderRadius: 9, background: "var(--bg)" } },
        React.createElement("button", { onClick: () => setOpen(o => !o), style: { width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 12px", background: "none", border: "none", cursor: "pointer", fontSize: 12, fontWeight: 700, color: "var(--muted)" } },
            React.createElement("span", null,
                "\u23F3 Scheduled to start later \u00B7 ",
                count),
            React.createElement("span", { style: { fontSize: 11 } }, open ? "▲" : "▼")),
        open && (React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6, padding: "0 10px 10px" } }, children))));
}
// ── ItemCard ──────────────────────────────────────────────────
function ItemCard({ item, list, pname, onComplete, onDelete, onProcess, onRestore, onMove, onPromote, onToggleFocus, onStartPomo, onEdit, focused, currentList }) {
    const [menuPos, setMenuPos] = useState(null); // {top|bottom, right} in viewport coords, or null = closed
    const moveRef = React.useRef(null);
    const btnRef = React.useRef(null);
    const menuRef = React.useRef(null);
    const showMove = !!menuPos;
    // The list area is an overflow:auto scroll container that would clip an
    // in-flow menu. Render it through a portal into <body> with position:fixed
    // (escapes every overflow/transform ancestor) and flip it up near the bottom.
    const openMenu = () => {
        const r = btnRef.current.getBoundingClientRect();
        const right = window.innerWidth - r.right;
        const below = window.innerHeight - r.bottom;
        if (below < 220)
            setMenuPos({ bottom: window.innerHeight - r.top + 4, right });
        else
            setMenuPos({ top: r.bottom + 4, right });
    };
    useEffect(() => {
        if (!showMove)
            return;
        const close = e => {
            if (moveRef.current && moveRef.current.contains(e.target))
                return;
            if (menuRef.current && menuRef.current.contains(e.target))
                return;
            setMenuPos(null);
        };
        const dismiss = () => setMenuPos(null);
        document.addEventListener("mousedown", close);
        window.addEventListener("scroll", dismiss, true); // capture: any ancestor scroll closes it
        window.addEventListener("resize", dismiss);
        return () => {
            document.removeEventListener("mousedown", close);
            window.removeEventListener("scroll", dismiss, true);
            window.removeEventListener("resize", dismiss);
        };
    }, [showMove]);
    const ov = isOver(item.dueDate) && list !== "done";
    const MOVE_TARGETS = { next: ["waiting", "someday", "reference"], waiting: ["next", "someday"], someday: ["next", "waiting", "projects"], projects: ["next", "waiting", "someday"], reference: ["next", "someday"] };
    const targets = onMove ? (MOVE_TARGETS[currentList] || []) : [];
    return (React.createElement("div", { className: "item-card row" + (list === "done" ? " is-done" : "") },
        list === "done" ? React.createElement("span", { className: "tick on" },
            React.createElement(Ico, { n: "done", s: 18 }))
            : list !== "inbox" && React.createElement("button", { onClick: onComplete, className: "tick", title: "Mark done", "aria-label": "Mark done: " + item.title }),
        React.createElement("div", { className: "row-main", onClick: onEdit || undefined, style: onEdit ? { cursor: "pointer" } : undefined },
            React.createElement("span", { className: "item-title" }, item.title.replace(/^🏋️\s*/, "")),
            item.note && React.createElement("div", { className: "note" }, item.note),
            React.createElement(ItemTags, { item: item, ov: ov, wait: list === "waiting", pname: list !== "projects" ? pname : null })),
        React.createElement("div", { className: "row-acts" },
            onRestore && React.createElement("button", { onClick: onRestore, className: "btn btn-ghost btn-sm" }, "Restore"),
            onStartPomo && React.createElement("button", { onClick: onStartPomo, title: "Start a pomodoro", "aria-label": "Start a pomodoro", className: "ibtn" },
                React.createElement(Ico, { n: "timer" })),
            onToggleFocus && React.createElement(StarBtn, { on: focused, title: item.title, onClick: onToggleFocus }),
            React.createElement("div", { ref: moveRef, style: { position: "relative" } },
                React.createElement("button", { ref: btnRef, onClick: () => showMove ? setMenuPos(null) : openMenu(), className: "ibtn", title: "More", "aria-label": "More: " + item.title, "aria-expanded": showMove },
                    React.createElement(Ico, { n: "more" })),
                showMove && ReactDOM.createPortal(React.createElement("div", { ref: menuRef, className: "menu", style: { top: menuPos.top, bottom: menuPos.bottom, right: menuPos.right } },
                    onEdit && React.createElement("button", { onClick: () => { onEdit(); setMenuPos(null); } }, "Edit"),
                    targets.map(t => React.createElement("button", { key: t, onClick: () => { onMove(t); setMenuPos(null); } },
                        "Move to ",
                        META[t].label)),
                    onPromote && React.createElement("button", { onClick: () => { onPromote(); setMenuPos(null); } }, "Make into project"),
                    React.createElement("button", { className: "late", onClick: () => { setMenuPos(null); onDelete(); } }, "Delete")), document.body)))));
}
// ── TodayView ─────────────────────────────────────────────────
// The daily-planning view. Not a stored list — a filter over the dated lists:
// "Focused today" = Next Actions you starred for today (ephemeral focusDate);
// "Due today"/"Overdue" = the hard landscape (any dated list). Unfinished focus
// simply isn't "today" tomorrow — it stays in Next Actions, no rollover guilt.
function TodayView({ items, archive, todayISO, pnameOf, reviewDue, onComplete, onToggleFocus, onStartPomo, onGoto, onEdit }) {
    const rows = todayRows(items, todayISO); // overdue > focus > due > started, deduped (core.js)
    const inbox = (items.inbox || []).length;
    return (React.createElement("div", { className: "home" },
        React.createElement("div", { className: "home-main" },
            React.createElement(TrainingCard, { items: items, archive: archive, onOpen: () => onGoto("workout") }),
            React.createElement(PhoneCalendarCard, null),
            React.createElement("section", { "aria-label": "Tasks" },
                React.createElement("h2", null, "Tasks"),
                rows.length > 0 && (React.createElement("div", { className: "panel" }, rows.map(i => (React.createElement("div", { className: "row", key: i.id },
                    React.createElement("button", { className: "tick", onClick: () => onComplete(i._list, { ...i }), title: "Mark done", "aria-label": "Mark done: " + i.title }),
                    React.createElement("button", { className: "row-main", onClick: () => onEdit(i._list, i), title: "Edit" },
                        React.createElement("span", { className: "item-title" }, i.title),
                        React.createElement(ItemTags, { item: i, ov: i._kind === "overdue", wait: i._list === "waiting", pname: pnameOf(i) })),
                    i._list === "next" && React.createElement("span", { className: "row-acts" },
                        onStartPomo && React.createElement("button", { className: "ibtn", onClick: () => onStartPomo(i), title: "Start a pomodoro", "aria-label": "Start a pomodoro: " + i.title },
                            React.createElement(Ico, { n: "timer" })),
                        React.createElement(StarBtn, { on: i.focusDate === todayISO, title: i.title, onClick: () => onToggleFocus(i.id) }))))))),
                React.createElement("div", { className: "pick" },
                    rows.length === 0 && React.createElement("span", null, "Nothing planned for today."),
                    inbox > 0 && React.createElement("button", { className: "link", onClick: () => onGoto("inbox") },
                        "Sort ",
                        inbox,
                        " in Inbox"),
                    React.createElement("button", { className: "link", onClick: () => onGoto("next") }, "Choose from Next")))),
        React.createElement("div", { className: "home-side" },
            React.createElement(WeekCard, { items: items, archive: archive, onOpen: () => onGoto("workout") }),
            reviewDue && React.createElement("button", { className: "panel review-line", onClick: () => onGoto("review") },
                React.createElement(Ico, { n: "review" }),
                React.createElement("span", null, "Weekly review is due"),
                React.createElement("span", { className: "link" }, "Start")))));
}
const StarBtn = ({ on, title, onClick }) => (React.createElement("button", { className: "ibtn star" + (on ? " on" : ""), onClick: onClick, "aria-pressed": !!on, title: on ? "Remove from Today" : "Do today", "aria-label": (on ? "Remove from Today: " : "Do today: ") + title },
    React.createElement(Ico, { n: "star", fill: on })));
// ── PomoBar ───────────────────────────────────────────────────
// Owns its one-second clock so a running timer re-renders this strip, not the whole App.
// The phone's own calendar on top of Today. Only the Android app can read it (PhoneCalendar.kt);
// the events are shown, never stored, so they stay out of `items` and OneDrive.
function PhoneCalendarCard() {
    const can = typeof AndroidWidget !== "undefined" && AndroidWidget && AndroidWidget.calendar;
    const read = () => { try {
        return can ? JSON.parse(AndroidWidget.calendar() || "null") : null;
    }
    catch {
        return null;
    } };
    const [events, setEvents] = useState(read);
    useEffect(() => {
        if (!can)
            return;
        const again = () => { if (!document.hidden)
            setEvents(read()); };
        const timer = setInterval(again, 60000);
        document.addEventListener("visibilitychange", again);
        window.addEventListener("gtd:calendar", again);
        return () => { clearInterval(timer); document.removeEventListener("visibilitychange", again); window.removeEventListener("gtd:calendar", again); };
    }, []);
    if (!can)
        return null;
    if (!events)
        return React.createElement("button", { className: "btn btn-ghost", style: { width: "100%", minHeight: 44, marginBottom: 14 }, onClick: () => AndroidWidget.askCalendar() }, "\uD83D\uDDD3 Show my calendar here");
    const today = events.filter(e => e.day === 0), list = (today.length ? today : events).slice(0, 5);
    const time = ms => new Date(ms).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    return (React.createElement("section", null,
        React.createElement("h2", null, today.length || !list.length ? "Coming up" : "Tomorrow"),
        React.createElement("div", { className: "panel", style: { padding: "8px 14px" } },
            !list.length && React.createElement("div", { style: { fontSize: 14, color: "var(--muted)" } }, "Nothing else on your calendar."),
            list.map((e, k) => {
                const on = !e.allDay && e.begin <= Date.now();
                return (React.createElement("div", { key: k, style: { display: "flex", gap: 10, padding: "5px 0", fontSize: 14, fontWeight: on ? 600 : 400 } },
                    React.createElement("span", { style: { width: 100, whiteSpace: "nowrap", flexShrink: 0, color: on ? "var(--accent)" : "var(--muted)", fontVariantNumeric: "tabular-nums" } }, e.allDay ? "All day" : time(e.begin) + "–" + time(e.end)),
                    React.createElement("span", { style: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, e.title || "(No title)")));
            }),
            (today.length ? today : events).length > 5 && React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", marginTop: 2 } },
                "+",
                (today.length ? today : events).length - 5,
                " more"))));
}
function DateClash({ start, due }) {
    return datesClash(start, due) ? React.createElement("div", { role: "alert", style: { fontSize: 12, color: "var(--red)", marginTop: 3 } }, "Due is before the start date.") : null;
}
function PomoBar({ pomo, config, compact, onStop, onBreak, onSkip, onNext, onCapture }) {
    const [, setNow] = useState(0);
    const [thought, setThought] = useState("");
    const [big, setBig] = useState(false);
    const [sure, setSure] = useState(false);
    const box = React.useRef(null);
    // The button sits beside "enlarge", and a voided session can't be undone.
    const stop = () => { if (pomo.phase !== "work" || sure) {
        setSure(false);
        onStop();
    }
    else {
        setSure(true);
        setTimeout(() => setSure(false), 3000);
    } };
    const fire = () => { const t = thought.trim(); if (!t)
        return; onCapture(t); setThought(""); };
    useEffect(() => {
        const id = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(id);
    }, []);
    useEffect(() => { if (!pomo)
        setBig(false); }, [pomo]);
    useEffect(() => { if (big && box.current)
        box.current.focus(); }, [big]); // so Esc reaches it
    if (!pomo)
        return null;
    // Android rings natively (its WebView has no Notification), so only a browser can be missing this.
    const notif = window.Notification ? Notification.permission : "granted";
    const look = { work: ["var(--red-soft)", "var(--red)", "🍅"], rest: ["var(--ok-soft)", "var(--ok)", "☕"], break: ["var(--ok-soft)", "var(--ok)", "☕"], idle: ["var(--bg)", "var(--muted)", "🍅"] }[pomo.phase];
    const stopped = pomo.phase === "idle" || pomo.phase === "rest";
    // vw/vh resolve against whichever window this renders in, so one size fits the main window and the float.
    const clockSize = stopped ? "min(13vw,30vh)" : "min(28vw,50vh)";
    return (React.createElement("div", { role: "timer", ref: box, tabIndex: big ? -1 : undefined, onKeyDown: e => { if (big && e.key === "Escape")
            setBig(false); }, style: big
            ? { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, padding: 12, position: "fixed", inset: 0, zIndex: 150, outline: "none", background: look[0], color: look[1] }
            : { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 10px", padding: compact ? "4px 8px" : "8px 14px", background: look[0], color: look[1], borderBottom: "1px solid var(--line)", flexShrink: 0 } },
        React.createElement("span", { style: { fontSize: big ? clockSize : compact ? 13 : 15, lineHeight: big ? 1 : undefined, fontWeight: 700, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" } },
            !big && look[2] + " ",
            pomo.phase === "idle" ? "Break over" : pomo.phase === "rest" ? "Session done" : pomoClock(pomo.endsAt - Date.now())),
        React.createElement("span", { style: big
                ? { maxWidth: "100%", fontSize: "max(14px,min(4vw,6vh))", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }
                : { flex: "1 1 90px", minWidth: 0, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } },
            big && look[2] + " ",
            pomo.phase === "break" ? "Break — step away" : pomo.title),
        React.createElement("div", { style: big ? { display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 10 } : { display: "contents" } },
            pomo.done > 0 && React.createElement("span", { title: "Sessions finished in this run", style: { fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" } },
                "\u00D7 ",
                pomo.done),
            pomo.phase === "work" && pomo.marks > 0 && React.createElement("span", { title: "Thoughts captured during this session", style: { fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" } },
                "\u2019 ",
                pomo.marks),
            notif !== "granted" && (React.createElement("button", { disabled: notif === "denied", onClick: () => { window.focus(); Pomo.arm(); }, className: "btn btn-ghost btn-sm", title: notif === "denied" ? "Blocked: allow notifications for this site in the browser's settings" : "Get a notification when the timer ends. The prompt appears in the main window." },
                "\uD83D\uDD15 ",
                notif === "denied" ? "Blocked" : "Turn on")),
            pomo.phase === "rest" && [pomoBreakMs(pomo.done, config, Date.now()), ...[(config || POMO_DEFAULTS).short, (config || POMO_DEFAULTS).long].map(m => m * 60000).filter(ms => ms !== pomoBreakMs(pomo.done, config, Date.now()))].map((ms, k) => React.createElement("button", { key: ms, onClick: () => onBreak(ms), className: "btn btn-sm " + (k ? "btn-ghost" : "btn-pri"), title: k ? "Take this break instead of the suggested one" : undefined }, k ? ms / 60000 + " min" : "☕ Start " + ms / 60000 + " min break")),
            (pomo.phase === "break" || pomo.phase === "rest") && React.createElement("button", { onClick: onSkip, className: "btn btn-ghost btn-sm" }, "Skip"),
            pomo.phase === "idle" && React.createElement("button", { onClick: onNext, className: "btn btn-pri btn-sm" }, "\u25B6 Next"),
            React.createElement("button", { onClick: () => setBig(b => !b), title: big ? "Back to the small timer (Esc)" : "Enlarge the clock", "aria-label": big ? "Back to the small timer" : "Enlarge the clock", className: "ibtn", style: { fontSize: big ? 22 : 16, color: look[1], opacity: .7, padding: "0 4px" } }, big ? "⤡" : "⛶"),
            React.createElement("button", { onClick: stop, title: "Stop (an unfinished session isn't counted)", "aria-label": "Stop timer", className: sure ? "btn btn-sm" : "ibtn", style: sure ? { background: "var(--red)", color: "var(--on-accent)", borderColor: "var(--red)" } : { fontSize: big ? 22 : 16, color: look[1], opacity: .7, padding: "0 4px" } }, sure ? "Stop?" : "×")),
        onCapture && pomo.phase === "work" && (!compact || big) && (React.createElement("input", { value: thought, onChange: e => setThought(e.target.value), onKeyDown: e => e.key === "Enter" && fire(), placeholder: compact ? "A thought? Enter sends it to the Inbox" : "Something on your mind? Enter sends it to the Inbox — keep going.", "aria-label": "Capture to Inbox", className: "in in-sm", style: big ? { width: "min(560px,100%)" } : { flex: "1 1 100%", minWidth: 0 } }))));
}
// One quiet line under a title. Only lateness gets a colour.
function ItemTags({ item, ov, wait, pname }) {
    const age = wait ? waitDays(item, Date.now()) : 0, n = pomoTotal(item);
    const bits = [
        item.dueDate && React.createElement("span", { key: "d", className: ov ? "late" : "" },
            ov ? "Overdue, " : "Due ",
            dayText(item.dueDate),
            item.dueTime ? " " + item.dueTime : ""),
        pname, item.context && item.context !== "@anywhere" && item.context, item.waitingFor && "from " + item.waitingFor,
        wait && React.createElement("span", { key: "w", className: age >= 7 ? "late" : "" }, age === 0 ? "since today" : age === 1 ? "1 day" : age + " days"),
        item.energy && item.energy + " energy", item.time, item.startDate && "starts " + dayText(item.startDate),
        n > 0 && n + (n === 1 ? " pomodoro" : " pomodoros") + (!item.doneAt && n >= POMO_SPLIT ? ", break it down?" : ""), item.doneAt && "done " + dayText(isoDate(item.doneAt)),
    ].filter(Boolean);
    if (!bits.length)
        return null;
    return React.createElement("span", { className: "meta" }, bits.map((b, k) => React.createElement(React.Fragment, { key: k },
        k > 0 && " · ",
        b)));
}
function PomoTag({ item }) {
    const n = pomoTotal(item);
    if (!n)
        return null;
    const big = !item.doneAt && n >= POMO_SPLIT;
    return (React.createElement(Tag, { bg: big ? "var(--now-soft)" : "var(--red-soft)", c: big ? "var(--now)" : "var(--red)" },
        "\uD83C\uDF45 ",
        n,
        big ? " · break it down?" : ""));
}
// ── FloatToday ────────────────────────────────────────────────
// The whole app at its smallest: the desktop app's window renders this instead of the full
// layout while it floats over other apps. Every mutation is passed in as a prop, and
// renderView supplies the views that aren't plain lists.
function FloatToday({ items, todayISO, pnameOf, canUndo, onUndo, onOpen, onComplete, onToggleFocus, onStartPomo, pomoBar, onCapture, onClose, updateReady, onReload, renderView, inbox }) {
    const [tab, setTab] = useState("today");
    const [text, setText] = useState("");
    const fire = () => { const t = text.trim(); if (!t)
        return; onCapture(t); setText(""); };
    const today = todayRows(items, todayISO);
    const listRows = l => (l === "next" || l === "waiting" ? engageSort((items[l] || []).filter(i => !isDeferred(i, todayISO)), todayISO) : (items[l] || []))
        .map(i => ({ ...i, _list: l }));
    const rows = tab === "today" ? today : tab === "done" ? listRows("done").slice(0, 50) : listRows(tab);
    const count = v => v === "today" ? today.length : v === "inbox" ? (items.inbox || []).length : 0;
    const iconBtn = { background: "none", border: "none", cursor: "pointer", lineHeight: 1, padding: 0, flexShrink: 0, fontFamily: "inherit" };
    const special = renderView(tab, setTab);
    const card = tab === "inbox" && rows.length ? rows[rows.length - 1] : null; // oldest first, as in the main window
    const listed = card ? rows.slice(0, -1) : rows;
    const waitingInbox = (tab === "today" || tab === "next") && (items.inbox || []).length;
    return (React.createElement("div", { style: { display: "flex", flexDirection: "column", height: "100vh", fontFamily: "inherit" } },
        React.createElement("nav", { style: { display: "flex", alignItems: "center", padding: "3px 4px", background: "var(--rail)", flexShrink: 0 } },
            NAV.filter(v => v !== "workout" && (v !== "chat" || Ai.enabled())).map(v => (React.createElement("button", { key: v, onClick: () => setTab(v), title: META[v].label, "aria-label": META[v].label, style: { ...iconBtn, flex: "1 1 0", minWidth: 0, padding: "3px 0", fontSize: 15, borderRadius: 5, position: "relative", background: tab === v ? "var(--accent-soft)" : "none" } },
                META[v].icon,
                count(v) > 0 && React.createElement("span", { style: { position: "absolute", top: -1, right: 0, fontSize: 9.5, lineHeight: "12px", minWidth: 12, textAlign: "center", fontWeight: 700, color: "var(--on-accent)", background: v === "inbox" ? "var(--red)" : "var(--accent)", borderRadius: 8, padding: "0 3px" } }, count(v))))),
            canUndo && React.createElement("button", { onClick: onUndo, title: "Undo", "aria-label": "Undo", style: { ...iconBtn, color: "var(--ink)", fontSize: 13, padding: "0 5px" } }, "\u21A9"),
            React.createElement("button", { onClick: onClose, title: "Back to the main window", "aria-label": "Back to the main window", style: { ...iconBtn, color: "var(--muted)", fontSize: 14, padding: "0 4px" } }, "\u26F6")),
        pomoBar,
        updateReady && (React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, padding: "3px 8px", background: "var(--accent)", color: "var(--accent-soft)", fontSize: 11, flexShrink: 0 } },
            React.createElement("span", { style: { flex: 1, minWidth: 0 } }, "\uD83D\uDD04 A new version is ready."),
            React.createElement("button", { onClick: onReload, style: { padding: "2px 8px", background: "var(--accent)", color: "var(--on-accent)", border: "none", borderRadius: 5, cursor: "pointer", fontSize: 11, fontWeight: 700 } }, "Refresh"))),
        tab !== "chat" && React.createElement("div", { style: { display: "flex", gap: 4, padding: "4px 6px", background: "var(--surface)", borderBottom: "1px solid var(--line)", flexShrink: 0 } },
            React.createElement("input", { autoFocus: true, "data-capture": "", value: text, onChange: e => setText(e.target.value), onKeyDown: e => e.key === "Enter" && !e.nativeEvent.isComposing && fire(), placeholder: "Capture a thought\u2026", "aria-label": "Capture to Inbox", className: "in in-sm", style: { flex: 1, minWidth: 0, padding: "5px 9px", height: 28 } }),
            onStartPomo && React.createElement("button", { onClick: () => onStartPomo({ id: null, title: META[tab].label }), title: "Start a pomodoro on " + META[tab].label, "aria-label": "Start a pomodoro on " + META[tab].label, style: { ...iconBtn, fontSize: 16, padding: "0 3px" } }, "\uD83C\uDF45")),
        special ? (React.createElement("div", { style: { flex: 1, minHeight: 0, overflowY: "auto", padding: 6, background: "var(--surface)" } }, special)) : React.createElement("div", { style: { flex: 1, overflowY: "auto", background: "var(--surface)" } },
            card && React.createElement(FloatProcess, { key: card.id, item: card, total: rows.length, inbox: inbox, onSorted: () => setTab("chat") }),
            !card && rows.length === 0 && (waitingInbox
                ? React.createElement("button", { onClick: () => setTab("inbox"), style: { ...iconBtn, display: "block", width: "100%", color: "var(--accent)", fontSize: 12, fontWeight: 600, padding: "16px 8px" } },
                    "\uD83D\uDCE5 ",
                    (items.inbox || []).length,
                    " in the Inbox \u2014 turn them into next actions \u2192")
                : React.createElement("div", { style: { textAlign: "center", color: "var(--muted)", fontSize: 11, padding: "16px 8px" } },
                    META[tab].icon,
                    " Nothing here.")),
            listed.map(i => {
                const foc = i._list === "next" && i.focusDate === todayISO;
                const late = i.dueDate && i.dueDate < todayISO && i._list !== "done";
                const pname = pnameOf(i);
                return (React.createElement("div", { key: i.id, style: { display: "flex", alignItems: "center", gap: 6, padding: "4px 8px", borderBottom: "1px solid var(--bg)", fontSize: 12 } },
                    (i._list === "next" || i._list === "waiting") && (React.createElement("button", { onClick: () => onComplete(i._list, i), title: "Mark done", "aria-label": "Mark done: " + i.title, className: "tick tick-s", style: { ...iconBtn, width: 16, height: 16, borderRadius: "50%", border: "2px solid var(--control)", background: "var(--surface)" } })),
                    React.createElement("button", { onClick: () => onOpen(i._list), title: (pname ? pname + " · " : "") + i.title + " (open in the main window)", style: { ...iconBtn, flex: 1, minWidth: 0, fontSize: 12, textAlign: "left", color: late ? "var(--red)" : "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, i.title),
                    i.dueDate && React.createElement("span", { style: { fontSize: 10.5, color: late ? "var(--red)" : "var(--muted)", flexShrink: 0 } }, dueLabel(i.dueDate, i.dueTime)),
                    pomoTotal(i) > 0 && React.createElement("span", { style: { fontSize: 10.5, color: "var(--red)", flexShrink: 0 } },
                        "\uD83C\uDF45",
                        pomoTotal(i)),
                    i._list === "next" && onStartPomo && React.createElement("button", { onClick: () => onStartPomo(i), title: "Start a pomodoro", "aria-label": "Start a pomodoro: " + i.title, style: { ...iconBtn, fontSize: 14, padding: "0 2px" } }, "\uD83C\uDF45"),
                    i._list === "next" && (React.createElement("button", { onClick: () => onToggleFocus(i.id), title: foc ? "Unfocus" : "Focus for today", "aria-label": (foc ? "Unfocus: " : "Focus for today: ") + i.title, style: { ...iconBtn, color: foc ? "var(--now)" : "var(--muted)", fontSize: 15, padding: "0 2px" } }, foc ? "★" : "☆"))));
            }))));
}
// One inbox item at a time, oldest first. Enter makes it a next action, so a run of them goes
// quickly; what needs more than a title (project, waiting, dates) goes to the full dialog.
function FloatProcess({ item, total, inbox, onSorted }) {
    const [title, setTitle] = useState(item.title);
    const t = title.trim();
    const small = { padding: "3px 6px", fontSize: 10.5, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 5, cursor: "pointer", color: "var(--accent)", whiteSpace: "nowrap" };
    return (React.createElement("div", { style: { padding: "5px 6px", background: "var(--accent-soft)", borderBottom: "1px solid var(--line)" } },
        React.createElement("div", { style: { fontSize: 11, color: "var(--accent)", marginBottom: 3 } },
            total,
            " to process \u00B7 what's the next physical action?"),
        React.createElement("div", { style: { display: "flex", gap: 4, marginBottom: 4 } },
            React.createElement("input", { autoFocus: true, value: title, onChange: e => setTitle(e.target.value), onFocus: e => e.target.select(), "aria-label": "Next action", onKeyDown: e => { if (e.key === "Enter" && t && !e.nativeEvent.isComposing)
                    inbox.next(item, t); }, className: "in in-sm", style: { flex: 1, minWidth: 0 } }),
            React.createElement("button", { onClick: () => inbox.next(item, t), disabled: !t, title: "Make it a next action (Enter)", "aria-label": "Make it a next action", className: "btn btn-pri btn-sm" }, "\u26A1"),
            inbox.start && React.createElement("button", { onClick: () => inbox.start(item, t), disabled: !t, title: "Make it a next action and start a pomodoro on it", "aria-label": "Make it a next action and start a pomodoro", className: "btn btn-ghost btn-sm" }, "\uD83C\uDF45")),
        React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 3 } },
            React.createElement("button", { onClick: () => inbox.to(item, "done", { doneAt: ts() }), title: "Took under two minutes: already done", style: small }, "\u2713 Done"),
            React.createElement("button", { onClick: () => inbox.to(item, "someday", {}), style: small }, "\uD83C\uDF1F Someday"),
            React.createElement("button", { onClick: () => inbox.to(item, "reference", {}), style: small }, "\uD83D\uDCC1 Reference"),
            React.createElement("button", { onClick: () => inbox.trash(item), title: "Trash", "aria-label": "Trash", style: small },
                React.createElement("span", { style: { filter: "grayscale(1) brightness(.55)" } }, "\uD83D\uDDD1")),
            React.createElement("button", { onClick: () => inbox.more(item), title: "Project, waiting for, dates (opens the main window)", style: small }, "\u22EF More"),
            inbox.sort && React.createElement("button", { onClick: () => { inbox.sort(); onSorted(); }, title: "The Agent proposes for the whole inbox; nothing changes until you approve", style: small }, "\u2728 All"))));
}
// ── CalendarView ──────────────────────────────────────────────
// A cross-list month grid of every dated item (next/waiting/projects/someday).
// Read-mostly: click a day to inspect its items; complete or jump to the source
// list from the day panel. Not a stored list — derives entirely from `items`.
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function CalendarView({ compact, items, pnameOf, onComplete, onGoto, onEdit }) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayISO = isoDate(today);
    const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
    const [selected, setSelected] = useState(todayISO);
    // bucket every dated item by its YYYY-MM-DD dates — a due date (deadline) on its due
    // day and a start date (GTD tickler "defer until") on its start day. An item with both
    // appears on both days; _kind distinguishes the marker/label.
    const byDate = {};
    DATED.forEach(l => (items[l] || []).forEach(i => {
        if (i.dueDate)
            (byDate[i.dueDate] = byDate[i.dueDate] || []).push({ ...i, _list: l, _kind: "due" });
        if (i.startDate)
            (byDate[i.startDate] = byDate[i.startDate] || []).push({ ...i, _list: l, _kind: "start" });
    }));
    // within a day: timed appointments first (chronological), then untimed due, then starts
    const sortKey = x => x._kind === "start" ? "25:00" : (x.dueTime || "24:00");
    Object.values(byDate).forEach(arr => arr.sort((a, b) => sortKey(a).localeCompare(sortKey(b))));
    const y = cursor.getFullYear(), mo = cursor.getMonth();
    const startDow = (new Date(y, mo, 1).getDay() + 6) % 7; // Monday-first
    const daysInMonth = new Date(y, mo + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < startDow; i++)
        cells.push(null);
    for (let d = 1; d <= daysInMonth; d++)
        cells.push(new Date(y, mo, d));
    while (cells.length % 7 !== 0)
        cells.push(null);
    const monthLabel = cursor.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const stepMonth = n => setCursor(new Date(y, mo + n, 1));
    const goToday = () => { setCursor(new Date(today.getFullYear(), today.getMonth(), 1)); setSelected(todayISO); };
    const selItems = byDate[selected] || [];
    const navBtn = { width: 30, height: 30, borderRadius: 8, border: "1px solid var(--line)", background: "var(--surface)", cursor: "pointer", color: "var(--muted)", fontSize: 14, lineHeight: 1 };
    const dot = { next: "var(--accent)", waiting: "var(--now)", projects: "var(--accent)", someday: "var(--muted)" };
    return (React.createElement("div", null,
        React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 } },
            React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } },
                React.createElement("button", { onClick: () => stepMonth(-1), style: navBtn, title: "Previous month" }, "\u2039"),
                React.createElement("div", { style: { fontSize: 15, fontWeight: 700, minWidth: 148, textAlign: "center" } }, monthLabel),
                React.createElement("button", { onClick: () => stepMonth(1), style: navBtn, title: "Next month" }, "\u203A")),
            React.createElement("button", { onClick: goToday, style: { padding: "6px 12px", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--muted)" } }, "Today")),
        React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(7,minmax(0,1fr))", gap: compact ? 2 : 4, marginBottom: 4 } }, WEEKDAYS.map(w => (React.createElement("div", { key: w, style: { fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".5px", textAlign: "center", padding: "2px 0" } }, w)))),
        React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(7,minmax(0,1fr))", gap: compact ? 2 : 4 } }, cells.map((d, idx) => {
            if (!d)
                return React.createElement("div", { key: idx, style: { minHeight: compact ? 30 : 74, background: "var(--bg)", borderRadius: 8 } });
            const iso = isoDate(d);
            const dayList = byDate[iso] || [];
            const isToday = iso === todayISO;
            const isSel = iso === selected;
            const overdue = iso < todayISO;
            return (React.createElement("button", { key: idx, onClick: () => setSelected(iso), style: { minHeight: compact ? 30 : 74, textAlign: "left", padding: compact ? "1px" : "5px 6px", borderRadius: compact ? 6 : 8, cursor: "pointer", display: "flex", flexDirection: "column", gap: 3,
                    background: isSel ? "var(--accent-soft)" : "var(--surface)", border: `1px solid ${isSel ? "var(--accent)" : "var(--line)"}`, outline: "none" } },
                React.createElement("div", { style: { display: "flex", justifyContent: "center" } },
                    React.createElement("span", { style: { fontSize: 12, fontWeight: 700, width: 20, height: 20, lineHeight: "20px", textAlign: "center", borderRadius: "50%",
                            background: isToday ? "var(--accent)" : "transparent", color: isToday ? "var(--on-accent)" : "var(--muted)" } }, d.getDate())),
                React.createElement("div", { style: { display: "flex", flexDirection: compact ? "row" : "column", justifyContent: compact ? "center" : "flex-start", gap: 2, overflow: "hidden" } },
                    dayList.slice(0, 3).map(i => {
                        const isStart = i._kind === "start";
                        const od = overdue && !isStart; // a start day in the past isn't "overdue"
                        return (React.createElement("div", { key: i.id + i._kind, title: (isStart ? "Starts: " : "") + i.title, style: { display: "flex", alignItems: "center", gap: 3, fontSize: 11, lineHeight: 1.2, color: od ? "var(--red)" : "var(--ink)",
                                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } },
                            React.createElement("span", { style: { width: 5, height: 5, borderRadius: "50%", flexShrink: 0, boxSizing: "border-box",
                                    background: isStart ? "transparent" : (od ? "var(--red)" : dot[i._list] || "var(--muted)"),
                                    border: isStart ? "1.5px solid var(--accent)" : "none" } }),
                            !compact && React.createElement("span", { style: { overflow: "hidden", textOverflow: "ellipsis" } },
                                !isStart && i.dueTime ? React.createElement("span", { style: { fontWeight: 700 } },
                                    i.dueTime,
                                    " ") : null,
                                i._list === "next" ? (i.title.replace(/^\[[^\]]+\]\s*/, "")) : i.title)));
                    }),
                    !compact && dayList.length > 3 && React.createElement("div", { style: { fontSize: 11, color: "var(--muted)", fontWeight: 600 } },
                        "+",
                        dayList.length - 3,
                        " more"))));
        })),
        React.createElement("div", { style: { marginTop: 16, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 10, padding: "14px 16px" } },
            React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: selItems.length ? 10 : 0 } },
                new Date(selected + "T00:00").toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
                selected === todayISO && React.createElement("span", { style: { marginLeft: 8, fontSize: 12, color: "var(--accent)", fontWeight: 700 } }, "TODAY")),
            selItems.length === 0 ? (React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", fontStyle: "italic" } }, "Nothing scheduled.")) : (React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, selItems.map(i => {
                const isStart = i._kind === "start";
                const ov = selected < todayISO && !isStart; // a past start day isn't overdue
                const pname = pnameOf(i);
                const title = i.title;
                return (React.createElement("div", { key: i.id + i._kind, style: { display: "flex", alignItems: "flex-start", gap: 10, padding: "11px 14px", border: `1px solid ${ov ? "var(--red)" : "var(--line)"}`, borderRadius: 9, background: ov ? "var(--surface)" : "var(--surface)" } },
                    i._list !== "projects" ? (React.createElement("button", { onClick: () => onComplete(i._list, { ...i }), title: "Mark done", style: { width: 18, height: 18, borderRadius: "50%", border: "2px solid var(--control)", background: "var(--surface)", cursor: "pointer", flexShrink: 0, marginTop: 1 }, onMouseEnter: e => e.target.style.borderColor = "var(--accent)", onMouseLeave: e => e.target.style.borderColor = "var(--control)" })) : React.createElement("span", { style: { fontSize: 14, flexShrink: 0, marginTop: 1 } }, "\uD83D\uDCCB"),
                    React.createElement("div", { style: { flex: 1, minWidth: 0 } },
                        pname && React.createElement("div", { className: "item-proj", style: { fontSize: 12, color: "var(--accent)", fontWeight: 600, marginBottom: 2 } }, pname),
                        React.createElement("div", { className: "item-title", style: { fontSize: 14, fontWeight: 500, wordBreak: "break-word" } }, title),
                        React.createElement("div", { style: { display: "flex", gap: 5, marginTop: 4, flexWrap: "wrap", alignItems: "center" } },
                            React.createElement(Tag, { bg: "var(--accent-soft)", c: "var(--accent)" }, META[i._list].label),
                            i.context && i.context !== "@anywhere" && React.createElement(Tag, { bg: "var(--accent-soft)", c: "var(--accent)" }, i.context),
                            i.waitingFor && React.createElement(Tag, { bg: "var(--now-soft)", c: "var(--now)" },
                                "\uD83D\uDC64 ",
                                i.waitingFor),
                            isStart && React.createElement(Tag, { bg: "var(--accent-soft)", c: "var(--accent)" }, "\uD83D\uDD52 starts"),
                            !isStart && i.dueTime && React.createElement(Tag, { bg: "var(--ok-soft)", c: "var(--ok)" },
                                "\u23F0 ",
                                fmtTime(i.dueTime)),
                            ov && React.createElement(Tag, { bg: "var(--red-soft)", c: "var(--red)" }, "\u26A0\uFE0F overdue"))),
                    onEdit && i._list !== "reference" && (React.createElement("button", { onClick: () => onEdit(i._list, i), title: "Edit", style: { background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: 14, lineHeight: 1, padding: "0 2px", flexShrink: 0 }, onMouseEnter: e => e.currentTarget.style.color = "var(--accent)", onMouseLeave: e => e.currentTarget.style.color = "var(--muted)" }, "\u270E")),
                    React.createElement("button", { onClick: () => onGoto(i._list), title: "Open " + META[i._list].label, style: { background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: 14, lineHeight: 1, padding: "0 2px", flexShrink: 0 }, onMouseEnter: e => e.currentTarget.style.color = "var(--accent)", onMouseLeave: e => e.currentTarget.style.color = "var(--muted)" }, "\u2197")));
            }))))));
}
// ── WeeklyReview ──────────────────────────────────────────────
// GTD's keystone Reflect habit, as a guided checklist: get clear → get current →
// get creative. Surfaces live counts (inbox, stalled projects, stale waiting-for,
// overdue) so the review is actionable; completing it stamps _reviewedAt.
function WeeklyReview({ items, todayISO, reviewedAt, daysSinceReview, reviewDay, onSetReviewDay, onComplete, onGoto, ai }) {
    // Every step sends the owner to another list, so the ticks have to outlive this view.
    // A finished review or one left for a day starts clean.
    const [done, setDone] = useState(() => {
        try {
            const s = JSON.parse(localStorage.getItem("gtd_review_v1"));
            return s && s.at === reviewedAt && Date.now() - s.t < 86400000 ? s.done : {};
        }
        catch {
            return {};
        }
    });
    useEffect(() => { try {
        localStorage.setItem("gtd_review_v1", JSON.stringify({ at: reviewedAt, t: Date.now(), done }));
    }
    catch { } }, [done]);
    const toggle = k => setDone(d => ({ ...d, [k]: !d[k] }));
    const WD = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const inbox = (items.inbox || []).length;
    const nextC = (items.next || []).length;
    const someC = (items.someday || []).length;
    const waiting = items.waiting || [];
    const staleWait = waiting.filter(w => waitDays(w, Date.now()) > 7).length;
    const projects = items.projects || [];
    // A project is stalled when NOTHING moves it: no linked next action AND no
    // linked waiting-for (delegated work counts as a next move — id-based links).
    const linkedActive = new Set();
    ["next", "waiting"].forEach(l => (items[l] || []).forEach(a => { if (a.projectId)
        linkedActive.add(a.projectId); }));
    const stalled = projects.filter(p => !linkedActive.has(p.id));
    let overdue = 0, upcoming = 0;
    DATED.forEach(l => (items[l] || []).forEach(i => { if (i.dueDate) {
        i.dueDate < todayISO ? overdue++ : upcoming++;
    } }));
    const phases = [
        { name: "1 · Get clear", key: "clear", color: "var(--accent)", steps: [
                { k: "collect", label: "Collect loose papers & materials", hint: "Round up stray notes, receipts, cards — drop them in your Inbox." },
                { k: "inbox", label: "Sort your Inbox to zero", hint: "Decide what each item is and where it belongs — don't put anything back.", goto: "inbox", count: inbox, danger: inbox > 0, note: inbox === 0 ? "empty ✓" : null },
                { k: "mind", label: "Empty your head", hint: "Capture any uncaptured commitments, ideas, or open loops." },
            ] },
        { name: "2 · Get current", key: "current", color: "var(--accent)", steps: [
                { k: "next", label: "Review Next", hint: "Tick off completed ones; is each still the real next step?", goto: "next", count: nextC },
                { k: "cal", label: "Review Calendar — past & upcoming", hint: "Check last week for loose ends, the week ahead for commitments.", goto: "calendar", count: overdue + upcoming, danger: overdue > 0, note: overdue > 0 ? `${overdue} overdue` : null },
                { k: "waiting", label: "Review Waiting", hint: "Anyone to follow up on or nudge?", goto: "waiting", count: waiting.length, note: staleWait > 0 ? `${staleWait} over a week old` : null },
                { k: "projects", label: "Review Projects", hint: "Every active project needs a defined next action.", goto: "projects", count: projects.length, danger: stalled.length > 0, note: stalled.length > 0 ? `${stalled.length} stalled` : null },
                { k: "someday", label: "Review Someday", hint: "Anything ready to activate? Anything to let go?", goto: "someday", count: someC },
            ] },
        { name: "3 · Get creative", key: "creative", color: "var(--ok)", steps: [
                { k: "creative", label: "Add new ideas & projects", hint: "What's possible now? Capture anything fresh that surfaced." },
            ] },
    ];
    const pomoWeek = pomoTally(items, isoDate(new Date(todayISO + "T12:00").getTime() - 6 * 86400000), todayISO);
    // The app has already COUNTED everything; the coach is handed those numbers so
    // it spends its turn on judgement instead of re-deriving what we know exactly.
    const facts = [
        `inbox: ${inbox}`, `next actions: ${nextC}`, `waiting: ${waiting.length} (${staleWait} over a week old)`,
        `projects: ${projects.length} (${stalled.length} stalled: ${stalled.map(p => p.title).join("; ") || "none"})`,
        `someday: ${someC}`, `dated: ${overdue} overdue, ${upcoming} upcoming`,
        `weekly review: ${daysSinceReview === null ? "never run" : daysSinceReview + " days since the last one"}`,
        `pomodoros in the last 7 days: ${pomoWeek}`,
    ].join("\n");
    const obsFor = key => ((ai && ai.data && ai.data.observations) || []).filter(o => o.phase === key);
    const allSteps = phases.flatMap(p => p.steps);
    const completed = allSteps.filter(s => done[s.k]).length;
    const pct = Math.round(completed / allSteps.length * 100);
    const finish = () => { onComplete(); setDone({}); };
    const lastTxt = reviewedAt
        ? (daysSinceReview === 0 ? "Last reviewed today 🎉" : `Last reviewed ${daysSinceReview} day${daysSinceReview === 1 ? "" : "s"} ago`)
        : "You haven't run a Weekly Review yet";
    return (React.createElement("div", { style: { maxWidth: 1180, margin: "0 auto" } },
        React.createElement("div", { style: { display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: 6, marginBottom: 4 } },
            React.createElement("span", null),
            React.createElement("div", { style: { fontSize: 12, color: daysSinceReview >= 7 || daysSinceReview === null ? "var(--now)" : "var(--muted)" } }, lastTxt)),
        React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 14 } },
            React.createElement("div", { style: { fontSize: 13, color: "var(--muted)" } },
                "The habit that keeps your system trustworthy. Walk each step, then mark it complete.",
                pomoWeek > 0 && ` 🍅 ${pomoWeek} focused sessions in the last 7 days.`),
            onSetReviewDay && (React.createElement("label", { style: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--muted)", whiteSpace: "nowrap" } },
                "Review day",
                React.createElement("select", { className: "in in-sm", value: reviewDay, onChange: e => onSetReviewDay(Number(e.target.value)), title: "The reminder appears from this day each week until you complete the review" }, WD.map((d, i) => React.createElement("option", { key: i, value: i }, d)))))),
        ai && (ai.active ? (React.createElement(AiOpsReview, { ops: ai.ops, results: ai.results, notes: ai.notes, busy: ai.busy, error: ai.error, applyLabel: "Apply", onApply: ai.onApply, onRetry: () => ai.onRun(facts), onCancel: ai.onClose })) : (React.createElement("button", { onClick: () => ai.onRun(facts), disabled: !ai.online, title: ai.online ? "" : "Offline — Claude needs a connection", style: { width: "100%", padding: "10px 12px", marginBottom: 14, textAlign: "left",
                background: ai.online ? "var(--accent-soft)" : "var(--bg)", border: `1.5px solid ${ai.online ? "var(--line)" : "var(--line)"}`,
                borderRadius: 9, cursor: ai.online ? "pointer" : "default", fontSize: 13, fontWeight: 600,
                color: ai.online ? "var(--accent)" : "var(--muted)" } },
            "\u2728 Coach me through this review",
            React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: ai.online ? "var(--accent)" : "var(--control)", marginTop: 2 } }, "Reads your lists and says what actually needs attention \u2014 nothing changes without your OK")))),
        React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 18 } },
            React.createElement("div", { style: { flex: 1, height: 8, background: "var(--line)", borderRadius: 20, overflow: "hidden" } },
                React.createElement("div", { style: { width: `${pct}%`, height: "100%", background: pct === 100 ? "var(--ok)" : "var(--accent)", transition: "width .2s" } })),
            React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--muted)", minWidth: 78, textAlign: "right" } },
                completed,
                "/",
                allSteps.length,
                " steps")),
        React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 14, alignItems: "start", marginBottom: 18 } }, phases.map(ph => (React.createElement("div", { key: ph.name, style: { border: "1px solid var(--line)", borderRadius: 12, background: "var(--bg)", padding: 14, display: "flex", flexDirection: "column", gap: 8 } },
            React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: ph.color, textTransform: "uppercase", letterSpacing: ".8px", borderBottom: "1px solid var(--line)", paddingBottom: 7 } }, ph.name),
            obsFor(ph.key).map((o, k) => (React.createElement("div", { key: "obs" + k, style: { fontSize: 12, color: "var(--accent)", background: "var(--accent-soft)", border: "1px solid var(--line)",
                    borderRadius: 8, padding: "8px 10px", lineHeight: 1.5 } },
                "\u2728 ",
                o.text))),
            ph.steps.map(s => {
                const on = !!done[s.k];
                return (React.createElement("div", { key: s.k, style: { display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 12px", border: `1px solid ${on ? "var(--ok)" : "var(--line)"}`, borderRadius: 9, background: on ? "var(--ok-soft)" : "var(--surface)" } },
                    React.createElement("button", { onClick: () => toggle(s.k), title: on ? "Mark not done" : "Mark done", style: { width: 18, height: 18, borderRadius: "50%", border: `2px solid ${on ? "var(--ok)" : "var(--control)"}`, background: on ? "var(--ok)" : "var(--surface)", color: "var(--on-accent)", cursor: "pointer", flexShrink: 0, marginTop: 1, fontSize: 12, lineHeight: 1, padding: 0 } }, on ? "✓" : ""),
                    React.createElement("div", { style: { flex: 1, minWidth: 0 } },
                        React.createElement("div", { style: { fontSize: 14, fontWeight: 500, textDecoration: on ? "line-through" : "none", color: on ? "var(--muted)" : "var(--ink)" } }, s.label),
                        React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", marginTop: 2, lineHeight: 1.45 } }, s.hint),
                        (s.count !== undefined || s.note) && (React.createElement("div", { style: { display: "flex", gap: 5, marginTop: 5, flexWrap: "wrap", alignItems: "center" } },
                            s.count !== undefined && React.createElement(Tag, { bg: "var(--accent-soft)", c: "var(--accent)" },
                                s.count,
                                " item",
                                s.count === 1 ? "" : "s"),
                            s.note && React.createElement(Tag, { bg: s.danger ? "var(--red-soft)" : "var(--ok-soft)", c: s.danger ? "var(--red)" : "var(--ok)" }, s.note))),
                        s.goto && (React.createElement("button", { onClick: () => onGoto(s.goto), title: "Open " + (META[s.goto]?.label || s.goto), className: "btn btn-ghost btn-sm", style: { marginTop: 7, whiteSpace: "nowrap" } }, "Open \u2192")))));
            }))))),
        React.createElement("button", { onClick: finish, style: { width: "100%", padding: "12px", background: pct === 100 ? "var(--ok)" : "var(--accent)", color: "var(--on-accent)", border: "none", borderRadius: 9, cursor: "pointer", fontSize: 14, fontWeight: 700, marginTop: 4 } }, pct === 100 ? "✓ Complete Weekly Review" : "Mark Weekly Review complete"),
        React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", textAlign: "center", marginTop: 8 } }, "Completing resets the 7-day clock and clears the \u201Cdue\u201D reminder.")));
}
// ── CompleteModal ─────────────────────────────────────────────
function CompleteModal({ item, list, pname, ctxs, onConfirm, onClose }) {
    const [phase, setPhase] = useState(pname ? "decide" : "simple");
    const [nextTitle, setNextTitle] = useState("");
    const [nextCtx, setNextCtx] = useState(item.context || "@anywhere");
    const [nextDue, setNextDue] = useState("");
    const [waitingFor, setWaitingFor] = useState("");
    const overlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 };
    const box = { background: "var(--surface)", borderRadius: 14, padding: 22, width: 420, maxWidth: "92vw", maxHeight: "92vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,.2)" };
    if (phase === "simple")
        return (React.createElement("div", { style: overlay, onMouseDown: e => e.target === e.currentTarget && onClose() },
            React.createElement("div", { style: box },
                React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 5 } }, "Mark as done?"),
                React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", marginBottom: 16, fontStyle: "italic" } },
                    "\"",
                    item.title,
                    "\""),
                React.createElement("div", { style: { display: "flex", gap: 8 } },
                    React.createElement("button", { onClick: () => onConfirm("later", null), style: { flex: 1, padding: "9px", background: "var(--ok)", color: "var(--on-accent)", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 600 } }, "\u2713 Done"),
                    React.createElement("button", { onClick: onClose, style: { flex: 1, padding: "9px", background: "transparent", border: "1px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 14, color: "var(--muted)" } }, "Cancel")))));
    if (phase === "decide")
        return (React.createElement("div", { style: overlay, onMouseDown: e => e.target === e.currentTarget && onClose() },
            React.createElement("div", { style: box },
                React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 4 } }, "Action complete \u2713"),
                React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", marginBottom: 12, fontStyle: "italic" } },
                    "\"",
                    item.title,
                    "\""),
                React.createElement("div", { style: { background: "var(--accent-soft)", border: "1px solid var(--line)", borderRadius: 8, padding: "8px 12px", marginBottom: 14, fontSize: 13, color: "var(--accent)" } },
                    "\uD83D\uDCCB ",
                    React.createElement("strong", null, pname),
                    React.createElement("div", { style: { marginTop: 3, fontSize: 12, color: "var(--accent)", fontStyle: "italic" } }, "GTD: every project must always have a defined next action.")),
                React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 8 } }, "What's next for this project?"),
                React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 7 } },
                    React.createElement("button", { onClick: () => setPhase("define"), style: { padding: "11px 13px", background: "var(--accent-soft)", border: "1.5px solid var(--accent)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--accent)", textAlign: "left" } },
                        "\u26A1 Define the next action now",
                        React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--accent)", marginTop: 2 } }, "Recommended \u2014 keeps the project moving")),
                    React.createElement("button", { onClick: () => onConfirm("close", null), style: { padding: "11px 13px", background: "var(--ok-soft)", border: "1.5px solid var(--ok)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--ok)", textAlign: "left" } },
                        "\uD83C\uDF89 Project is complete \u2014 close it",
                        React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--ok)", marginTop: 2 } }, "The outcome has been fully achieved")),
                    React.createElement("button", { onClick: () => setPhase("waiting"), style: { padding: "11px 13px", background: "var(--accent-soft)", border: "1.5px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--accent)", textAlign: "left" } },
                        "\u23F3 Waiting for someone/something",
                        React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--accent)", marginTop: 2 } }, "The ball is in someone else's court")),
                    React.createElement("button", { onClick: () => onConfirm("someday", null), style: { padding: "11px 13px", background: "var(--bg)", border: "1.5px solid var(--muted)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--muted)", textAlign: "left" } },
                        "\uD83D\uDCA4 Move to Someday/Maybe",
                        React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--muted)", marginTop: 2 } }, "Not a current priority \u2014 its other next actions are parked with it")),
                    React.createElement("button", { onClick: () => onConfirm("later", null), style: { padding: "11px 13px", background: "var(--now-soft)", border: "1.5px solid var(--now)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--now)", textAlign: "left" } },
                        "\uD83D\uDD04 Decide at next Weekly Review",
                        React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--now)", marginTop: 2 } }, "\u26A0\uFE0F Project will appear as stalled until then"))),
                React.createElement("button", { onClick: onClose, style: { marginTop: 10, width: "100%", padding: "8px", background: "transparent", border: "1px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 13, color: "var(--muted)" } }, "Cancel"))));
    if (phase === "define")
        return (React.createElement("div", { style: overlay, onMouseDown: e => e.target === e.currentTarget && onClose() },
            React.createElement("div", { style: box },
                React.createElement("button", { onClick: () => setPhase("decide"), style: { background: "none", border: "none", cursor: "pointer", color: "var(--accent)", fontSize: 13, marginBottom: 12, padding: 0 } }, "\u2190 Back"),
                React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 3 } },
                    "Next action for: ",
                    React.createElement("span", { style: { color: "var(--accent)" } }, pname)),
                React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 12 } },
                    "What is the very next ",
                    React.createElement("em", null, "physical, visible"),
                    " action?"),
                React.createElement("input", { autoFocus: true, value: nextTitle, onChange: e => setNextTitle(e.target.value), onKeyDown: e => { if (e.key === "Enter" && nextTitle.trim())
                        onConfirm("next", { ...mk(nextTitle.trim()), projectId: item.projectId, context: nextCtx, dueDate: nextDue }); }, placeholder: "e.g. G\u1ECDi \u0111i\u1EC7n cho anh S\u01A1n v\u1EC1 ti\u1EBFn \u0111\u1ED9", style: { width: "100%", padding: "8px 10px", border: "1px solid var(--control)", borderRadius: 8, fontSize: 14, outline: "none", marginBottom: 8 } }),
                React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 } },
                    React.createElement("div", null,
                        React.createElement("div", { style: { fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 4 } }, "Context"),
                        React.createElement("select", { value: nextCtx, onChange: e => setNextCtx(e.target.value), style: { width: "100%", padding: "7px 9px", border: "1px solid var(--control)", borderRadius: 7, fontSize: 13, background: "var(--surface)" } }, ctxs.map(c => React.createElement("option", { key: c }, c)))),
                    React.createElement("div", null,
                        React.createElement("div", { style: { fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 4 } }, "Due date"),
                        React.createElement("input", { type: "date", value: nextDue, onChange: e => setNextDue(e.target.value), style: { width: "100%", padding: "7px 9px", border: "1px solid var(--control)", borderRadius: 7, fontSize: 13 } }))),
                React.createElement("div", { style: { display: "flex", gap: 8 } },
                    React.createElement("button", { onClick: () => { if (nextTitle.trim())
                            onConfirm("next", { ...mk(nextTitle.trim()), projectId: item.projectId, context: nextCtx, dueDate: nextDue }); }, disabled: !nextTitle.trim(), style: { flex: 1, padding: "9px", background: nextTitle.trim() ? "var(--accent)" : "var(--line)", color: nextTitle.trim() ? "var(--on-accent)" : "var(--muted)", border: "none", borderRadius: 8, cursor: nextTitle.trim() ? "pointer" : "default", fontSize: 14, fontWeight: 600 } }, "\u2713 Done & add next action"),
                    React.createElement("button", { onClick: onClose, style: { flex: 1, padding: "9px", background: "transparent", border: "1px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 14, color: "var(--muted)" } }, "Cancel")))));
    if (phase === "waiting")
        return (React.createElement("div", { style: overlay, onMouseDown: e => e.target === e.currentTarget && onClose() },
            React.createElement("div", { style: box },
                React.createElement("button", { onClick: () => setPhase("decide"), style: { background: "none", border: "none", cursor: "pointer", color: "var(--accent)", fontSize: 13, marginBottom: 12, padding: 0 } }, "\u2190 Back"),
                React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 3 } },
                    "Waiting for: ",
                    React.createElement("span", { style: { color: "var(--accent)" } }, pname)),
                React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 12 } }, "What or who are you waiting for before this project can move forward?"),
                React.createElement("input", { autoFocus: true, value: waitingFor, onChange: e => setWaitingFor(e.target.value), onKeyDown: e => { if (e.key === "Enter" && waitingFor.trim())
                        onConfirm("waiting", { waitingFor: waitingFor.trim() }); }, placeholder: "e.g. John's approval on the proposal", style: { width: "100%", padding: "8px 10px", border: "1px solid var(--control)", borderRadius: 8, fontSize: 14, outline: "none", marginBottom: 14 } }),
                React.createElement("div", { style: { display: "flex", gap: 8 } },
                    React.createElement("button", { onClick: () => { if (waitingFor.trim())
                            onConfirm("waiting", { waitingFor: waitingFor.trim() }); }, disabled: !waitingFor.trim(), style: { flex: 1, padding: "9px", background: waitingFor.trim() ? "var(--accent)" : "var(--line)", color: waitingFor.trim() ? "var(--on-accent)" : "var(--muted)", border: "none", borderRadius: 8, cursor: waitingFor.trim() ? "pointer" : "default", fontSize: 14, fontWeight: 600 } }, "\u23F3 Add to Waiting For"),
                    React.createElement("button", { onClick: onClose, style: { flex: 1, padding: "9px", background: "transparent", border: "1px solid var(--line)", borderRadius: 8, cursor: "pointer", fontSize: 14, color: "var(--muted)" } }, "Cancel")))));
    return null;
}
// ── PromoteModal — turn a single next action into a project ───
// ── Review-before-apply — the ONE surface every AI proposal lands in ─────
// The preview IS applyAiOps run against the live state, so an op the model got
// wrong is already greyed out with a reason before the user commits to anything.
// Applying goes through a single upd, so Ctrl+Z undoes the whole batch at once.
const AI_REASON = {
    "no-such-item": "that item is gone", "no-such-list": "not a valid list",
    "no-such-project": "no such project", "empty-title": "empty title",
    "wrong-list": "only next actions can be focused", "noop": "already true",
    "unknown-op": "unsupported action", "bad-shape": "malformed",
    "too-many": "batch too long",
};
function AiOpsReview({ ops, results, notes, busy, error, onApply, onRetry, onCancel, applyLabel }) {
    const [off, setOff] = useState({});
    const [secs, setSecs] = useState(0);
    useEffect(() => { setOff({}); }, [ops]); // a fresh run starts fully ticked; a re-render must not re-tick
    // A silent spinner makes "it's slow" and "it's wedged" look identical. Count.
    useEffect(() => {
        if (!busy) {
            setSecs(0);
            return;
        }
        const t = setInterval(() => setSecs(n => n + 1), 1000);
        return () => clearInterval(t);
    }, [busy]);
    const rows = results || [];
    const chosen = rows.filter(r => r.ok && !off[r.i]).map(r => r.i);
    const box = { border: "1px solid var(--line)", background: "var(--accent-soft)", borderRadius: 9, padding: "11px 13px", marginBottom: 10 };
    if (busy)
        return (React.createElement("div", { style: box },
            React.createElement("div", { style: { fontSize: 13, color: "var(--accent)", fontWeight: 600 } },
                "\u2728 Asking Claude\u2026 ",
                secs > 2 ? `${secs}s` : ""),
            secs > 20 && (React.createElement("div", { style: { fontSize: 12, color: "var(--accent)", marginTop: 4, lineHeight: 1.5 } }, "Longer than usual. It gives up at 60s \u2014 check DevTools \u2192 Network \u2192 \u201Cmessages\u201D if this repeats.")),
            onCancel && React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm", style: { marginTop: 8 } }, "Cancel")));
    if (error)
        return (React.createElement("div", { style: { ...box, borderColor: "var(--red)", background: "var(--red-soft)" } },
            React.createElement("div", { style: { fontSize: 13, color: "var(--red)", lineHeight: 1.5 } }, error),
            React.createElement("div", { style: { display: "flex", gap: 6, marginTop: 8 } },
                onRetry && React.createElement("button", { onClick: onRetry, className: "btn btn-pri btn-sm" }, "Try again"),
                onCancel && React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm" }, "Dismiss"))));
    if (!rows.length && !(notes || []).length)
        return null;
    return (React.createElement("div", { style: box },
        (notes || []).map((n, k) => (React.createElement("div", { key: k, style: { fontSize: 13, color: "var(--accent)", lineHeight: 1.5, marginBottom: 6 } }, n))),
        rows.map(r => {
            const op = (ops || [])[r.i] || {};
            return (React.createElement("label", { key: r.i, style: { display: "flex", gap: 8, alignItems: "flex-start", padding: "5px 0",
                    cursor: r.ok ? "pointer" : "default", opacity: r.ok ? 1 : .5 } },
                React.createElement("input", { type: "checkbox", disabled: !r.ok, checked: r.ok && !off[r.i], onChange: () => setOff(o => ({ ...o, [r.i]: !o[r.i] })), style: { marginTop: 2 } }),
                React.createElement("span", { style: { flex: 1, minWidth: 0 } },
                    React.createElement("span", { style: { fontSize: 13, color: "var(--ink)" } }, r.effect || op.op),
                    !r.ok && React.createElement("span", { style: { fontSize: 12, color: "var(--red)", marginLeft: 6 } },
                        "\u2014 skipped: ",
                        AI_REASON[r.reason] || r.reason),
                    op.why && React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginTop: 1 } }, op.why),
                    r.ok && r.clamped && r.clamped.length > 0 && (React.createElement("div", { style: { fontSize: 12, color: "var(--now)", marginTop: 1 } },
                        "ignored: ",
                        r.clamped.join(", "))))));
        }),
        rows.length ? (React.createElement("div", { style: { display: "flex", gap: 6, marginTop: 9 } },
            React.createElement("button", { onClick: () => onApply(chosen), disabled: !chosen.length, style: { flex: 1, padding: "8px", border: "none", borderRadius: 7, fontSize: 13, fontWeight: 600,
                    background: chosen.length ? "var(--accent)" : "var(--line)", color: chosen.length ? "var(--on-accent)" : "var(--muted)",
                    cursor: chosen.length ? "pointer" : "default" } },
                applyLabel || "Apply",
                " ",
                chosen.length ? `${chosen.length} of ${rows.length}` : ""),
            onCancel && React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm" }, "Discard"))) : (React.createElement("div", { style: { display: "flex", gap: 6, marginTop: 4 } },
            onRetry && React.createElement("button", { onClick: onRetry, className: "btn btn-ghost btn-sm" }, "Ask again"),
            onCancel && React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm" }, "Dismiss")))));
}
// A proposal that has nowhere to live inline (project breakdown) gets an overlay.
function AiModal({ title, subtitle, ai }) {
    const overlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 };
    const box = { background: "var(--surface)", borderRadius: 14, padding: 22, width: 460, maxWidth: "92vw", maxHeight: "92vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,.2)" };
    return (React.createElement("div", { style: overlay, onMouseDown: e => e.target === e.currentTarget && ai.onClose() },
        React.createElement("div", { style: box },
            React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 4 } }, title),
            subtitle && React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", marginBottom: 12, fontStyle: "italic" } },
                "\"",
                subtitle,
                "\""),
            React.createElement(AiOpsReview, { ops: ai.ops, results: ai.results, notes: ai.notes, busy: ai.busy, error: ai.error, applyLabel: "Add", onApply: ai.onApply, onRetry: ai.onRun, onCancel: ai.onClose }),
            React.createElement("button", { onClick: ai.onClose, className: "btn btn-ghost btn-sm", style: { width: "100%" } }, "Close"))));
}
// ── Agent — a derived view like Today/Calendar; it proposes, the owner approves ──
// The session lives in App, so the main window and the float show one conversation and a
// request outlives leaving the view. The transcript stays in its own device-local key:
// inside gtd_state_v1 it would reach OneDrive and every backup, and bloat each sync.
function useAgentSession(items, archive, pomo) {
    const [msgs, setMsgs] = useState(() => {
        try {
            const m = JSON.parse(localStorage.getItem(AGENT_LS));
            return Array.isArray(m) ? m : [];
        }
        catch {
            return [];
        }
    });
    const [step, setStep] = useState("");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [cost, setCost] = useState(0);
    const [proposal, setProposal] = useState(null); // {ops, refs}
    const [attached, setAttached] = useState([]); // File handles can't be stored, so these last until a reload
    const abort = React.useRef(null);
    useEffect(() => { try {
        localStorage.setItem(AGENT_LS, JSON.stringify(msgs.slice(-AGENT_KEEP)));
    }
    catch { } }, [msgs]);
    const send = async (q) => {
        if (abort.current)
            return;
        const history = [...msgs, { role: "user", content: q }];
        setMsgs(history);
        setError("");
        setProposal(null);
        setStep("");
        setBusy(true);
        const ctrl = new AbortController();
        abort.current = ctrl;
        const timerLine = pomo && pomo.phase === "work"
            ? `They are in a pomodoro on "${pomo.title}" with ${pomoClock(pomo.endsAt - Date.now())} left; keep it short and don't pull them off it.`
            : "No pomodoro is running.";
        const model = Ai.model();
        const r = await AiTasks.agent(items, archive, history, isoDate(new Date()), timerLine, { model, attached, signal: ctrl.signal, onStep: setStep });
        abort.current = null;
        setBusy(false);
        setStep("");
        if (r.usage)
            setCost(c => c + agentCost(r.usage, model));
        if (!r.ok) {
            if (r.code !== "cancelled")
                setError(r.msg);
            return;
        }
        // The proposal goes into the transcript as text, so "fine, but not the third" has something to refer to.
        const listed = r.ops.length
            ? "Proposed:\n" + applyAiOps(items, r.ops, { refs: r.refs, todayISO: isoDate(new Date()) }).results.map((x, k) => `${k + 1}. ${x.effect || r.ops[k].op}`).join("\n")
            : "";
        if (r.text || listed)
            setMsgs(h => [...h, { role: "assistant", content: [r.text, listed].filter(Boolean).join("\n\n") }]);
        if (r.ops.length)
            setProposal({ ops: r.ops, refs: r.refs });
    };
    // What the owner decided, added to the turn it answers.
    const note = text => setMsgs(h => {
        const k = h.map(m => m.role).lastIndexOf("assistant");
        return k < 0 ? h : h.map((m, j) => j === k ? { ...m, content: m.content + "\n\n" + text } : m);
    });
    return { msgs, step, busy, error, cost, proposal, attached, send, setProposal, note,
        attach: files => setAttached(p => attachAdd(p, files)),
        detach: () => setAttached([]),
        stop: () => { if (abort.current)
            abort.current.abort(); },
        clear: () => { setMsgs([]); setProposal(null); setError(""); setAttached([]); } };
}
function ModelSelect({ compact, value, onChange }) {
    return (React.createElement("select", { value: value, onChange: e => onChange(e.target.value), className: "in in-sm", "aria-label": "Claude model", title: "Model for the agent and every AI task. Prices are USD per million tokens, in/out.", style: { width: "auto", maxWidth: "100%", fontSize: compact ? 11 : 12, padding: compact ? "1px 2px" : undefined } }, AI_MODELS.map(m => React.createElement("option", { key: m.id, value: m.id }, compact ? m.name : `${m.name} · $${m.price.input}/$${m.price.output}`))));
}
function ChatView({ compact, agent, model, onModel, items, todayISO, onApply, onSaveContext }) {
    const { msgs, step, busy, error, cost, proposal } = agent;
    const [draft, setDraft] = useState("");
    const [ctxText, setCtxText] = useState(null); // null = the notes editor is closed
    const foot = React.useRef(null);
    const input = React.useRef(null);
    const filePick = React.useRef(null);
    const dirPick = React.useRef(null);
    const started = msgs.length > 0;
    // The Android wrapper's WebView opens no file chooser, and the float is too small for this.
    const canAttach = !compact && !window.AndroidWidget;
    // Every pasted image is called image.png, and attachments are keyed by path.
    const onPaste = e => {
        const imgs = Array.from(e.clipboardData.files || []).filter(f => Object.values(ATTACH_IMAGE).includes(f.type));
        if (!imgs.length || !canAttach)
            return;
        e.preventDefault();
        agent.attach(imgs.map((f, k) => new File([f], `pasted-${Date.now()}-${k}.${f.type.split("/")[1]}`, { type: f.type })));
    };
    const onPick = e => { const files = Array.from(e.target.files || []); e.target.value = ""; agent.attach(files); };
    useEffect(() => { if (started && foot.current)
        foot.current.scrollIntoView({ block: "end" }); }, [msgs, busy, proposal, error]);
    useEffect(() => {
        const t = input.current;
        if (!t)
            return;
        t.style.height = "auto";
        t.style.height = Math.min(t.scrollHeight, compact ? 72 : 200) + "px";
    }, [draft]);
    const results = proposal ? applyAiOps(items, proposal.ops, { refs: proposal.refs, todayISO }).results : [];
    const submit = () => {
        const q = draft.trim();
        if (!q || busy)
            return;
        setDraft("");
        agent.send(q);
    };
    const bubble = (role, text, k) => (React.createElement("div", { key: k, style: { display: "flex", justifyContent: role === "user" ? "flex-end" : "flex-start", marginBottom: compact ? 5 : 8 } },
        React.createElement("div", { style: { maxWidth: compact ? "92%" : "82%", padding: compact ? "5px 8px" : "9px 12px", borderRadius: compact ? 9 : 12, fontSize: compact ? 12 : 13, lineHeight: 1.5, whiteSpace: "pre-wrap", wordBreak: "break-word",
                background: role === "user" ? "var(--accent)" : "var(--surface)", color: role === "user" ? "var(--on-accent)" : "var(--ink)",
                border: role === "user" ? "none" : "1px solid var(--line)" } }, text)));
    // The two flex:1 blocks around the box hold it in the middle until the conversation starts.
    // The box stays at the same place in the tree, so moving down doesn't lose focus.
    return (React.createElement("div", { style: { maxWidth: 760, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", height: "100%" } },
        React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6, flexWrap: "wrap", marginBottom: compact ? 4 : 10 } },
            !compact && React.createElement("div", { style: { flex: 1, minWidth: 0, fontSize: 13, color: "var(--muted)" } }, "It reads your whole system and proposes changes. Nothing changes until you approve."),
            React.createElement(ModelSelect, { compact: compact, value: model, onChange: onModel }),
            canAttach && React.createElement(React.Fragment, null,
                React.createElement("input", { ref: filePick, type: "file", multiple: true, onChange: onPick, style: { display: "none" } }),
                React.createElement("input", { ref: dirPick, type: "file", webkitdirectory: "", onChange: onPick, style: { display: "none" } }),
                React.createElement("button", { onClick: () => filePick.current.click(), className: "btn btn-ghost btn-sm", title: "Let the agent read files" }, "\uD83D\uDCCE Files"),
                React.createElement("button", { onClick: () => dirPick.current.click(), className: "btn btn-ghost btn-sm", title: "Let the agent read a folder. Hidden files are left out." }, "\uD83D\uDCC1 Folder")),
            React.createElement("button", { onClick: () => setCtxText(ctxText === null ? (items.agentContext || "") : null), className: "btn btn-ghost btn-sm", title: "What it knows", "aria-label": "What it knows" }, compact ? "🧠" : "🧠 What it knows"),
            started && React.createElement("button", { onClick: agent.clear, disabled: busy, className: "btn btn-ghost btn-sm" }, "New chat")),
        ctxText !== null && (React.createElement("div", { style: { marginBottom: 10 } },
            React.createElement("textarea", { value: ctxText, onChange: e => setCtxText(e.target.value), rows: compact ? 3 : 5, className: "in in-sm", style: { width: "100%", resize: "vertical", fontFamily: "inherit" }, placeholder: "Who you are, what matters now, how you want it to help. Follows you to all your devices.", "aria-label": "What the agent knows about you" }),
            React.createElement("div", { style: { display: "flex", gap: 6, marginTop: 6 } },
                React.createElement("button", { onClick: () => { onSaveContext(ctxText); setCtxText(null); }, className: "btn btn-pri btn-sm" }, "Save"),
                React.createElement("button", { onClick: () => setCtxText(null), className: "btn btn-ghost btn-sm" }, "Cancel")))),
        React.createElement("div", { style: { flex: 1, minHeight: 0, overflowY: "auto", marginBottom: compact ? 5 : 12, display: "flex", flexDirection: "column", justifyContent: started ? "flex-start" : "flex-end" } },
            !started && React.createElement("div", { style: { textAlign: "center", fontSize: compact ? 14 : 22, fontWeight: 700, color: "var(--ink)" } }, "What should we look at?"),
            msgs.map((m, k) => bubble(m.role, m.content, k)),
            busy && React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 8 } }, step ? `reading: ${step}…` : "thinking…"),
            error && React.createElement("div", { style: { fontSize: 13, color: "var(--red)", padding: "8px 0" } }, error),
            proposal && (React.createElement(AiOpsReview, { ops: proposal.ops, results: results, applyLabel: "Approve", onApply: chosen => {
                    const res = onApply(proposal.ops.filter((_, i) => chosen.indexOf(i) >= 0), proposal.refs);
                    const done = ((res && res.results) || []).filter(r => r.ok).length;
                    agent.note(`[Approved and applied ${done} of ${proposal.ops.length}: ${chosen.map(i => i + 1).join(", ")}]`);
                    agent.setProposal(null);
                }, onCancel: () => { agent.note("[Discarded, nothing changed]"); agent.setProposal(null); } })),
            React.createElement("div", { ref: foot })),
        agent.attached.length > 0 && (React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0, marginBottom: 6, fontSize: compact ? 10 : 11, color: "var(--muted)" } },
            React.createElement("div", { style: { flex: 1, minWidth: 0 } },
                "\uD83D\uDCCE ",
                agent.attached.length,
                " file",
                agent.attached.length === 1 ? "" : "s",
                ", ",
                attachSize(agent.attached.reduce((n, e) => n + e.size, 0)),
                ". The names and whatever it reads go to Anthropic."),
            React.createElement("button", { onClick: agent.detach, disabled: busy, className: "btn btn-ghost btn-sm" }, "Remove"))),
        React.createElement("div", { className: "agent-box", style: { display: "flex", alignItems: "flex-end", gap: 8, flexShrink: 0, background: "var(--surface)", border: "1px solid var(--control)", borderRadius: compact ? 10 : 16,
                padding: compact ? "4px 4px 4px 9px" : "12px 12px 12px 16px", boxShadow: compact ? "none" : "0 4px 16px rgba(15,23,42,.08)" } },
            React.createElement("textarea", { ref: input, autoFocus: !window.matchMedia("(pointer:coarse)").matches, rows: compact ? 1 : 2, value: draft, placeholder: canAttach ? "Ask, or tell it what to do… (paste a screenshot to show it)" : "Ask, or tell it what to do…", "aria-label": "Message to the agent", style: { flex: 1, minWidth: 0, border: "none", outline: "none", resize: "none", background: "transparent", color: "var(--ink)", fontFamily: "inherit", fontSize: compact ? 12.5 : 15, lineHeight: 1.45, padding: compact ? "3px 0" : 0 }, onChange: e => setDraft(e.target.value), onPaste: onPaste, onKeyDown: e => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    submit();
                } } }),
            busy
                ? React.createElement("button", { onClick: agent.stop, className: "btn btn-ghost btn-sm" }, "Stop")
                : React.createElement("button", { onClick: submit, disabled: !draft.trim(), className: "btn btn-pri btn-sm" }, "Send")),
        !started && (React.createElement("div", { style: { flex: 1, minHeight: 0, overflow: "hidden", paddingTop: 12, textAlign: "center", fontSize: 13, color: "var(--muted)", lineHeight: 1.7 } }, !compact && React.createElement(React.Fragment, null, "Try: \u201Cwhat should I do in the next hour?\u201D \u00B7 \u201Cturn my inbox into next actions\u201D \u00B7 \u201Cwhich projects haven't moved?\u201D \u00B7 \u201Chow many pomodoros did I spend on the report?\u201D"))),
        cost > 0 && React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginTop: compact ? 2 : 6, textAlign: "right" } },
            "\u2248 $",
            cost.toFixed(3),
            " this session")));
}
function PromoteModal({ item, onConfirm, onClose }) {
    const actionText = item.title;
    const [outcome, setOutcome] = useState("");
    const can = outcome.trim();
    const confirm = () => { if (can)
        onConfirm(outcome.trim()); };
    return (React.createElement("div", { className: "ov", onMouseDown: e => e.target === e.currentTarget && onClose() },
        React.createElement("div", { className: "mbox" },
            React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 3 } }, "Make into a project"),
            React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 14 } }, "GTD: a project is a multi-step outcome. This action stays on as its first next action."),
            React.createElement("div", { style: { background: "var(--accent-soft)", border: "1px solid var(--line)", borderRadius: 8, padding: "8px 12px", marginBottom: 14, fontSize: 13, color: "var(--accent)" } },
                "\u26A1 ",
                React.createElement("strong", null, actionText)),
            React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 6 } }, "Project outcome \u2014 what does \"done\" look like?"),
            React.createElement("input", { autoFocus: true, className: "in", style: { marginBottom: 14 }, value: outcome, onChange: e => setOutcome(e.target.value), onKeyDown: e => e.key === "Enter" && can && confirm(), placeholder: "e.g. Bathroom leak fully fixed" }),
            React.createElement("div", { style: { display: "flex", gap: 8 } },
                React.createElement("button", { onClick: confirm, disabled: !can, className: "btn btn-pri", style: { flex: 1 } }, "\uD83D\uDCCB Create project"),
                React.createElement("button", { onClick: onClose, className: "btn btn-ghost", style: { flex: 1 } }, "Cancel")))));
}
// ── EditModal ─────────────────────────────────────────────────
// Edit an existing item's own fields. Fields shown mirror the add form's
// per-list rules. For project-linked actions the [Project] prefix is stripped
// for editing and reattached on save (parent owns the title-link cascade).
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
    // <option> values are strings; item ids are numbers — resolve back to the real id
    const resolvePid = () => {
        if (projectId === "")
            return "";
        const hit = (projects || []).find(p => String(p.id) === String(projectId));
        return hit ? hit.id : item.projectId;
    };
    const confirm = () => { if (can)
        onConfirm({ title: title.trim(), note: note.trim(), projectId: resolvePid(), context, dueDate, dueTime: dueDate ? dueTime : "", startDate, waitingFor: waitingFor.trim(), energy, time }); };
    const lbl = { marginBottom: 6 };
    return (React.createElement("div", { className: "ov", onMouseDown: e => e.target === e.currentTarget && onClose() },
        React.createElement("div", { className: "mbox" },
            React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 14 } },
                "Edit ",
                META[list]?.label || "item"),
            React.createElement("div", { className: "slabel", style: lbl }, list === "projects" ? "Project outcome" : "Title"),
            React.createElement("input", { autoFocus: true, className: "in", style: { marginBottom: 14 }, value: title, onChange: e => setTitle(e.target.value), onKeyDown: e => e.key === "Enter" && !e.nativeEvent.isComposing && can && confirm() }),
            React.createElement("div", { className: "slabel", style: lbl },
                "Note ",
                React.createElement("span", { style: { textTransform: "none", fontWeight: 400, color: "var(--muted)" } }, "\u00B7 details, links, what was agreed")),
            React.createElement("textarea", { className: "in", rows: list === "reference" ? 6 : 2, style: { marginBottom: 14, resize: "vertical", fontFamily: "inherit" }, value: note, onChange: e => setNote(e.target.value) }),
            showProj && (React.createElement(React.Fragment, null,
                React.createElement("div", { className: "slabel", style: lbl }, "Project"),
                React.createElement("select", { className: "in", style: { marginBottom: 14 }, value: projectId, onChange: e => setProjectId(e.target.value) },
                    React.createElement("option", { value: "" }, "\u2014 none \u2014"),
                    (projects || []).map(p => React.createElement("option", { key: p.id, value: p.id }, p.title)),
                    projectId && !(projects || []).some(p => String(p.id) === String(projectId)) &&
                        React.createElement("option", { value: projectId }, "\uD83D\uDCCB (current link)")))),
            showCtx && (React.createElement(React.Fragment, null,
                React.createElement("div", { className: "slabel", style: lbl }, "Context"),
                React.createElement("select", { className: "in", style: { marginBottom: 14 }, value: context, onChange: e => setContext(e.target.value) }, ctxs.map(c => React.createElement("option", { key: c }, c))),
                React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 } },
                    React.createElement("div", null,
                        React.createElement("div", { className: "slabel", style: lbl }, "Energy"),
                        React.createElement("select", { className: "in", value: energy, onChange: e => setEnergy(e.target.value) },
                            React.createElement("option", { value: "" }, "\u2014"),
                            ENERGIES.map(en => React.createElement("option", { key: en, value: en },
                                "\uD83D\uDD0B ",
                                en)))),
                    React.createElement("div", null,
                        React.createElement("div", { className: "slabel", style: lbl }, "Time needed"),
                        React.createElement("select", { className: "in", value: time, onChange: e => setTime(e.target.value) },
                            React.createElement("option", { value: "" }, "\u2014"),
                            TIMES.map(t => React.createElement("option", { key: t, value: t },
                                "\u23F1 ",
                                t))))))),
            showWait && (React.createElement(React.Fragment, null,
                React.createElement("div", { className: "slabel", style: lbl }, "Waiting for whom?"),
                React.createElement("input", { className: "in", style: { marginBottom: 14 }, value: waitingFor, onChange: e => setWaitingFor(e.target.value) }))),
            showDue && (React.createElement(React.Fragment, null,
                React.createElement("div", { className: "slabel", style: lbl }, "Start date (defer until)"),
                React.createElement("input", { className: "in", style: { marginBottom: 14 }, type: "date", value: startDate, onChange: e => setStartDate(e.target.value) }),
                React.createElement("div", { className: "slabel", style: lbl }, "Due date"),
                React.createElement("input", { className: "in", style: { marginBottom: dueDate ? 8 : 14 }, type: "date", value: dueDate, onChange: e => { setDueDate(e.target.value); if (!e.target.value)
                        setDueTime(""); } }),
                React.createElement(DateClash, { start: startDate, due: dueDate }),
                dueDate && (React.createElement(React.Fragment, null,
                    React.createElement("div", { className: "slabel", style: lbl },
                        "Due time ",
                        React.createElement("span", { style: { textTransform: "none", fontWeight: 400, color: "var(--control)" } }, "\u00B7 optional, for appointments")),
                    React.createElement("input", { className: "in", style: { marginBottom: 14 }, type: "time", value: dueTime, onChange: e => setDueTime(e.target.value) }))))),
            React.createElement("div", { style: { display: "flex", gap: 8 } },
                React.createElement("button", { onClick: confirm, disabled: !can, className: "btn btn-pri", style: { flex: 1 } }, "Save"),
                React.createElement("button", { onClick: onClose, className: "btn btn-ghost", style: { flex: 1 } }, "Cancel")))));
}
// ── InboxFocus ────────────────────────────────────────────────
function InboxFocus({ item, total, rest, onProcess, onSkip, onPick, onEdit, onSort }) {
    return (React.createElement("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", padding: "8px 0 24px" } },
        React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 28 } },
            total,
            " item",
            total !== 1 ? "s" : "",
            " to sort"),
        React.createElement("div", { style: { background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 14, padding: "28px", width: "100%", maxWidth: 520, boxShadow: "0 4px 24px rgba(0,0,0,.07)" } },
            React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 } },
                React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px" } },
                    "Up next \u00B7 captured ",
                    fmtDate(item.created)),
                onEdit && React.createElement("button", { onClick: onEdit, title: "Fix the wording", "aria-label": "Edit this item", className: "ibtn", style: { fontSize: 14 } }, "\u270E")),
            React.createElement("div", { style: { fontSize: 17, fontWeight: 600, color: "var(--ink)", lineHeight: 1.45, marginBottom: 24, wordBreak: "break-word" } }, item.title),
            React.createElement("button", { onClick: onProcess, className: "btn btn-pri", style: { width: "100%", padding: "13px", fontSize: 14, borderRadius: 9, fontWeight: 700 } }, "Sort this"),
            onSkip && React.createElement("button", { onClick: onSkip, className: "btn btn-ghost", style: { width: "100%", marginTop: 8 }, title: "It stays in the Inbox; the next one comes up" }, "Not now \u2014 show the next one"),
            onSort && React.createElement("button", { onClick: onSort, className: "btn btn-ghost", style: { width: "100%", marginTop: 8 } }, "\u2728 Have the Agent propose for the whole inbox")),
        rest && rest.length > 0 && (React.createElement("details", { style: { width: "100%", maxWidth: 520, marginTop: 14 } },
            React.createElement("summary", { style: { fontSize: 12, fontWeight: 600, color: "var(--muted)", cursor: "pointer", padding: "4px 2px" } },
                "Also in the Inbox \u00B7 ",
                rest.length),
            React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginTop: 6 } }, rest.slice().reverse().map(i => (React.createElement("button", { key: i.id, onClick: () => onPick(i), title: "Bring this one up", style: { textAlign: "left", padding: "7px 10px", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 7, cursor: "pointer", fontSize: 13, color: "var(--ink)", wordBreak: "break-word" } }, i.title))))))));
}
// ── ProcessModal ──────────────────────────────────────────────
function ProcessModal({ item, ctxs, projects, ai, onMove, onMoveAsProject, onTrash, onClose }) {
    const [title, setTitle] = useState(item.title); // the capture, reworded once for whichever path is taken
    const kept = title.trim() || item.title;
    const [naProj, setNaProj] = useState("");
    const [naEnergy, setNaEnergy] = useState("");
    const [naTime, setNaTime] = useState("");
    const [due, setDue] = useState("");
    const [from, setFrom] = useState("");
    const [phase, setPhase] = useState("main"); // "main" | "project" | "doit"
    const [firstType, setFirstType] = useState("next");
    const [naTitle, setNaTitle] = useState("");
    const [naCtx, setNaCtx] = useState("@anywhere");
    const [naDue, setNaDue] = useState("");
    const [naDueTime, setNaDueTime] = useState("");
    const [naStart, setNaStart] = useState("");
    const [waitTxt, setWaitTxt] = useState("");
    const [secsLeft, setSecsLeft] = useState(120);
    useEffect(() => {
        if (phase !== "doit")
            return;
        setSecsLeft(120);
        const id = setInterval(() => setSecsLeft(s => Math.max(0, s - 1)), 1000);
        return () => clearInterval(id);
    }, [phase]);
    const overlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 };
    const box = { background: "var(--surface)", borderRadius: 14, padding: 22, width: 420, maxWidth: "92vw", maxHeight: "92vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,.2)" };
    const Opt = ({ bg, border, color, onClick, children }) => (React.createElement("button", { onClick: onClick, className: "opt", style: { padding: "9px 12px", background: bg, border: `1px solid ${border}`, borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 500, textAlign: "left", color, width: "100%" } }, children));
    const Divider = ({ label }) => (React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, margin: "12px 0 8px" } },
        React.createElement("div", { style: { flex: 1, height: 1, background: "var(--line)" } }),
        React.createElement("span", { style: { fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px" } }, label),
        React.createElement("div", { style: { flex: 1, height: 1, background: "var(--line)" } })));
    const tabBtn = (label, active, onClick) => (React.createElement("button", { onClick: onClick, style: { flex: 1, padding: "8px", fontSize: 13, fontWeight: 600, border: `1.5px solid ${active ? "var(--accent)" : "var(--line)"}`, borderRadius: 7, cursor: "pointer",
            background: active ? "var(--accent)" : "var(--surface)", color: active ? "var(--on-accent)" : "var(--muted)" } }, label));
    if (phase === "doit") {
        const mins = Math.floor(secsLeft / 60);
        const secs = secsLeft % 60;
        const timeStr = `${mins}:${secs.toString().padStart(2, "0")}`;
        const over = secsLeft === 0;
        return (React.createElement("div", { style: overlay },
            React.createElement("div", { style: { ...box, textAlign: "center" } },
                React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--ok)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 12 } }, "Do it now"),
                React.createElement("div", { style: { fontSize: 16, fontWeight: 600, color: "var(--ink)", lineHeight: 1.4, marginBottom: 20 } }, item.title),
                React.createElement("div", { style: { fontSize: 52, fontWeight: 800, letterSpacing: "-2px", color: over ? "var(--red)" : secsLeft <= 30 ? "var(--now)" : "var(--ok)", marginBottom: 6, fontVariantNumeric: "tabular-nums" } }, timeStr),
                React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 24 } }, over ? "Time's up — did you finish?" : "2-minute timer running…"),
                React.createElement("button", { onClick: () => onMove("done", { doneAt: ts() }), style: { width: "100%", padding: "13px", background: "var(--ok)", color: "var(--on-accent)", border: "none", borderRadius: 9, cursor: "pointer", fontSize: 14, fontWeight: 700, marginBottom: 8 } }, "\u2713 Done \u2014 back to inbox"),
                React.createElement("button", { onClick: () => setPhase("main"), style: { width: "100%", padding: "9px", background: "transparent", border: "1px solid var(--line)", borderRadius: 9, cursor: "pointer", fontSize: 13, color: "var(--muted)" } }, "Takes longer \u2014 defer it instead"))));
    }
    if (phase === "next") {
        const can = naTitle.trim() && !datesClash(naStart, naDue);
        const proj = (projects || []).find(p => String(p.id) === naProj); // <option> values are strings, ids are numbers
        const confirm = () => { if (can)
            onMove("next", { title: naTitle.trim(), projectId: proj ? proj.id : "", context: naCtx, energy: naEnergy, time: naTime, dueDate: naDue, dueTime: naDue ? naDueTime : "", startDate: naStart }); };
        return (React.createElement("div", { style: overlay, onMouseDown: e => e.target === e.currentTarget && onClose() },
            React.createElement("div", { style: box },
                React.createElement("button", { onClick: () => setPhase("main"), style: { background: "none", border: "none", cursor: "pointer", color: "var(--accent)", fontSize: 13, marginBottom: 12, padding: 0 } }, "\u2190 Back"),
                React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 3 } }, "Define the next action"),
                React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 10 } }, "GTD: the inbox note is just a reminder \u2014 name the concrete, physical action you'll actually do."),
                React.createElement("div", { style: { background: "var(--accent-soft)", border: "1px solid var(--line)", borderRadius: 8, padding: "8px 12px", marginBottom: 14, fontSize: 13, color: "var(--accent)" } },
                    "\uD83D\uDCAD ",
                    React.createElement("strong", null, kept)),
                React.createElement("input", { autoFocus: true, value: naTitle, onChange: e => setNaTitle(e.target.value), onKeyDown: e => e.key === "Enter" && !e.nativeEvent.isComposing && can && confirm(), placeholder: "What is the very next physical action?", "aria-label": "Next action", className: "in", style: { marginBottom: 8 } }),
                (projects || []).length > 0 && (React.createElement("select", { value: naProj, onChange: e => setNaProj(e.target.value), "aria-label": "Project", className: "in in-sm", style: { marginBottom: 8 } },
                    React.createElement("option", { value: "" }, "\uD83D\uDCCB No project"),
                    projects.map(p => React.createElement("option", { key: p.id, value: p.id }, p.title)))),
                React.createElement("div", { style: { display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 7, marginBottom: 8 } },
                    React.createElement("select", { value: naCtx, onChange: e => setNaCtx(e.target.value), "aria-label": "Context", className: "in in-sm" }, ctxs.map(c => React.createElement("option", { key: c }, c))),
                    React.createElement("select", { value: naEnergy, onChange: e => setNaEnergy(e.target.value), "aria-label": "Energy needed", className: "in in-sm" },
                        React.createElement("option", { value: "" }, "\uD83D\uDD0B \u2014"),
                        ENERGIES.map(en => React.createElement("option", { key: en, value: en },
                            "\uD83D\uDD0B ",
                            en))),
                    React.createElement("select", { value: naTime, onChange: e => setNaTime(e.target.value), "aria-label": "Time needed", className: "in in-sm" },
                        React.createElement("option", { value: "" }, "\u23F1 \u2014"),
                        TIMES.map(t => React.createElement("option", { key: t, value: t },
                            "\u23F1 ",
                            t)))),
                React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginBottom: 14 } },
                    React.createElement("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontSize: 12, color: "var(--muted)", fontWeight: 600 } },
                        "Start (defer until)",
                        React.createElement("input", { type: "date", value: naStart, onChange: e => setNaStart(e.target.value), className: "in in-sm" })),
                    React.createElement("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontSize: 12, color: "var(--muted)", fontWeight: 600 } },
                        "Due",
                        React.createElement("input", { type: "date", value: naDue, onChange: e => { setNaDue(e.target.value); if (!e.target.value)
                                setNaDueTime(""); }, className: "in in-sm" }),
                        React.createElement(DateClash, { start: naStart, due: naDue })),
                    naDue && (React.createElement("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontSize: 12, color: "var(--muted)", fontWeight: 600, gridColumn: "1 / -1" }, title: "Optional \u2014 set a time only for a real appointment" },
                        "Due time (optional)",
                        React.createElement("input", { type: "time", value: naDueTime, onChange: e => setNaDueTime(e.target.value), className: "in in-sm" })))),
                React.createElement("button", { onClick: confirm, disabled: !can, style: { width: "100%", padding: "10px", background: can ? "var(--accent)" : "var(--line)", color: can ? "var(--on-accent)" : "var(--muted)",
                        border: "none", borderRadius: 8, cursor: can ? "pointer" : "default", fontSize: 14, fontWeight: 600 } }, "\u2713 Add to Next Actions"))));
    }
    if (phase === "project") {
        const canConfirm = firstType === "next" ? naTitle.trim() && !datesClash(naStart, naDue) : waitTxt.trim();
        const confirm = () => {
            const first = firstType === "next"
                ? { type: "next", title: naTitle.trim(), context: naCtx, dueDate: naDue, dueTime: naDue ? naDueTime : "", startDate: naStart }
                : { type: "waiting", waitingFor: waitTxt.trim() };
            onMoveAsProject({ title: kept, dueDate: due }, first);
        };
        return (React.createElement("div", { style: overlay, onMouseDown: e => e.target === e.currentTarget && onClose() },
            React.createElement("div", { style: box },
                React.createElement("button", { onClick: () => setPhase("main"), style: { background: "none", border: "none", cursor: "pointer", color: "var(--accent)", fontSize: 13, marginBottom: 12, padding: 0 } }, "\u2190 Back"),
                React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 3 } }, "New project"),
                React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 10 } }, "GTD: name the outcome, then give it a first next action or a waiting-for."),
                React.createElement("label", { className: "fld", style: { marginBottom: 12 } },
                    React.createElement("span", null, "Outcome \u2014 what does done look like?"),
                    React.createElement("input", { className: "in", value: title, onChange: e => setTitle(e.target.value) })),
                React.createElement("div", { style: { display: "flex", gap: 6, marginBottom: 14 } },
                    tabBtn("⚡ Next Action", firstType === "next", () => setFirstType("next")),
                    tabBtn("⏳ Waiting For", firstType === "waiting", () => setFirstType("waiting"))),
                firstType === "next" ? (React.createElement("div", null,
                    React.createElement("input", { autoFocus: true, value: naTitle, onChange: e => setNaTitle(e.target.value), onKeyDown: e => e.key === "Enter" && canConfirm && confirm(), placeholder: "What is the very next physical action?", style: { width: "100%", padding: "8px 10px", border: "1px solid var(--control)", borderRadius: 8, fontSize: 14, outline: "none", marginBottom: 8 } }),
                    React.createElement("select", { value: naCtx, onChange: e => setNaCtx(e.target.value), style: { width: "100%", padding: "7px 9px", border: "1px solid var(--control)", borderRadius: 7, fontSize: 13, background: "var(--surface)", marginBottom: 8 } }, ctxs.map(c => React.createElement("option", { key: c }, c))),
                    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginBottom: 14 } },
                        React.createElement("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontSize: 12, color: "var(--muted)", fontWeight: 600 } },
                            "Start (defer until)",
                            React.createElement("input", { type: "date", value: naStart, onChange: e => setNaStart(e.target.value), className: "in in-sm" })),
                        React.createElement("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontSize: 12, color: "var(--muted)", fontWeight: 600 } },
                            "Due",
                            React.createElement("input", { type: "date", value: naDue, onChange: e => { setNaDue(e.target.value); if (!e.target.value)
                                    setNaDueTime(""); }, className: "in in-sm" }),
                            React.createElement(DateClash, { start: naStart, due: naDue })),
                        naDue && (React.createElement("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontSize: 12, color: "var(--muted)", fontWeight: 600, gridColumn: "1 / -1" }, title: "Optional \u2014 set a time only for a real appointment" },
                            "Due time (optional)",
                            React.createElement("input", { type: "time", value: naDueTime, onChange: e => setNaDueTime(e.target.value), className: "in in-sm" })))))) : (React.createElement("input", { autoFocus: true, value: waitTxt, onChange: e => setWaitTxt(e.target.value), onKeyDown: e => e.key === "Enter" && canConfirm && confirm(), placeholder: "Waiting for whom / what?", style: { width: "100%", padding: "8px 10px", border: "1px solid var(--control)", borderRadius: 8, fontSize: 14, outline: "none", marginBottom: 14 } })),
                React.createElement("button", { onClick: confirm, disabled: !canConfirm, style: { width: "100%", padding: "10px", background: canConfirm ? "var(--accent)" : "var(--line)", color: canConfirm ? "var(--on-accent)" : "var(--muted)",
                        border: "none", borderRadius: 8, cursor: canConfirm ? "pointer" : "default", fontSize: 14, fontWeight: 600 } },
                    "\u2713 Create project + add ",
                    firstType === "next" ? "next action" : "waiting for"))));
    }
    return (React.createElement("div", { style: overlay, onMouseDown: e => e.target === e.currentTarget && onClose() },
        React.createElement("div", { style: box },
            React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 4 } }, "Clarify this item"),
            React.createElement("input", { className: "in", value: title, onChange: e => setTitle(e.target.value), "aria-label": "Wording", title: "Reword it here if the capture was rough", style: { marginBottom: 10 } }),
            ai && (ai.active ? (React.createElement(AiOpsReview, { ops: ai.ops, results: ai.results, notes: ai.notes, busy: ai.busy, error: ai.error, applyLabel: "Apply", onApply: ai.onApply, onRetry: ai.onRun, onCancel: ai.onClose })) : (React.createElement("button", { onClick: ai.onRun, disabled: !ai.online, title: ai.online ? "" : "Offline — Claude needs a connection", style: { width: "100%", padding: "9px 12px", background: ai.online ? "var(--accent-soft)" : "var(--bg)",
                    border: `1.5px solid ${ai.online ? "var(--line)" : "var(--line)"}`, borderRadius: 8,
                    cursor: ai.online ? "pointer" : "default", fontSize: 13, fontWeight: 600,
                    color: ai.online ? "var(--accent)" : "var(--muted)", textAlign: "left", marginBottom: 4 } },
                "\u2728 Ask Claude to clarify this",
                React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: ai.online ? "var(--accent)" : "var(--control)", marginTop: 2 } }, "Suggests where it belongs \u2014 you approve before anything changes")))),
            React.createElement(Divider, { label: "Actionable" }),
            React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } },
                React.createElement("button", { onClick: () => setPhase("doit"), style: { padding: "9px 12px", background: "var(--ok-soft)", border: "1.5px solid var(--ok)", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, textAlign: "left", color: "var(--ok)", width: "100%" } },
                    "\u2705 Do it now \u2014 under 2 minutes",
                    React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--ok)", marginTop: 2 } }, "Starts a 2-min timer \u2014 mark done when finished")),
                React.createElement(Opt, { bg: "var(--accent-soft)", border: "var(--line)", color: "var(--accent)", onClick: () => { setNaTitle(kept); setNaCtx("@anywhere"); setNaDue(""); setNaDueTime(""); setNaStart(""); setPhase("next"); } }, "\u26A1 Next Action \u2014 you do it"),
                React.createElement(Opt, { bg: "var(--accent-soft)", border: "var(--line)", color: "var(--accent)", onClick: () => { setNaTitle(""); setNaCtx("@anywhere"); setNaDue(""); setNaDueTime(""); setNaStart(""); setPhase("project"); } }, "\uD83D\uDCCB Project \u2014 multiple steps needed"),
                React.createElement("div", { style: { border: "1px solid var(--now)", borderRadius: 8, padding: 8, background: "var(--now-soft)", display: "flex", flexDirection: "column", gap: 6 } },
                    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 7 } },
                        React.createElement("label", { className: "fld" },
                            React.createElement("span", null, "From whom"),
                            React.createElement("input", { className: "in in-sm", value: from, onChange: e => setFrom(e.target.value), placeholder: "Person / source" })),
                        React.createElement("label", { className: "fld" },
                            React.createElement("span", null, "Follow up by"),
                            React.createElement("input", { className: "in in-sm", type: "date", value: due, onChange: e => setDue(e.target.value) }))),
                    React.createElement(Opt, { bg: "var(--now-soft)", border: "var(--now)", color: "var(--now)", onClick: () => onMove("waiting", { title: kept, waitingFor: from.trim(), dueDate: due }) }, "\u23F3 Waiting For \u2014 someone else does it"))),
            React.createElement(Divider, { label: "Not actionable" }),
            React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } },
                React.createElement(Opt, { bg: "var(--ok-soft)", border: "var(--ok)", color: "var(--ok)", onClick: () => onMove("someday", { title: kept }) }, "\uD83C\uDF1F Someday/Maybe \u2014 revisit when the time is right"),
                React.createElement(Opt, { bg: "var(--accent-soft)", border: "var(--line)", color: "var(--accent)", onClick: () => onMove("reference", { title: kept }) }, "\uD83D\uDCC1 Reference \u2014 keep for future lookup"),
                React.createElement(Opt, { bg: "var(--bg)", border: "var(--line)", color: "var(--muted)", onClick: onTrash }, "\uD83D\uDDD1\uFE0F Trash \u2014 not needed")),
            React.createElement("div", { style: { marginTop: 10, fontSize: 12, color: "var(--muted)", textAlign: "center", fontStyle: "italic" } }, "Click outside or press Esc to come back to this item later."))));
}
// Each field saves when it is left, so half-typed numbers neither clamp nor sync.
function PomoSettings({ config, onChange }) {
    const [draft, setDraft] = useState({});
    const fields = [["work", "Pomodoro", "min"], ["short", "Short break", "min"], ["long", "Long break", "min"], ["every", "Long break every", "sessions"]];
    const save = k => {
        if (draft[k] == null)
            return;
        if (draft[k] !== "")
            onChange(pomoSettings({ ...config, [k]: draft[k] }));
        setDraft(d => ({ ...d, [k]: null }));
    };
    return (React.createElement("div", { style: { border: "1px solid var(--line)", borderRadius: 8, padding: "11px 13px", marginBottom: 16 } },
        React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 10 } }, fields.map(([k, label, unit]) => (React.createElement("label", { key: k, style: { fontSize: 12, color: "var(--muted)", fontWeight: 600 } },
            label,
            React.createElement("span", { style: { display: "flex", alignItems: "center", gap: 5, marginTop: 3, fontWeight: 400 } },
                React.createElement("input", { type: "number", min: POMO_LIMITS[k][0], max: POMO_LIMITS[k][1], className: "in in-sm", style: { width: 64 }, value: draft[k] != null ? draft[k] : config[k], onChange: e => setDraft({ ...draft, [k]: e.target.value }), onBlur: () => save(k), onKeyDown: e => { if (e.key === "Enter")
                        e.target.blur(); } }),
                unit))))),
        React.createElement("label", { style: { display: "flex", alignItems: "center", gap: 6, marginTop: 10, fontSize: 13, color: "var(--muted)" } },
            React.createElement("input", { type: "checkbox", checked: !!config.atWork, onChange: e => onChange(pomoSettings({ ...config, atWork: e.target.checked })) }),
            "No long break in office hours (Mon\u2013Fri 8:00\u201311:30, 13:00\u201317:00)"),
        React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginTop: 6 } }, "Syncs to your other devices. A session already running keeps its length.")));
}
// ── DataModal: cloud sync + offline export / import ──────────
function DataModal({ counts, archiveCount, pomoConfig, onPomoConfig, contexts, onAddContext, onDelContext, onExport, onImport, cloud, ai, onClose }) {
    const total = LISTS.reduce((n, l) => n + (counts[l] || 0), 0);
    const [newCtx, setNewCtx] = useState("");
    const fireAddCtx = () => { if (newCtx.trim()) {
        onAddContext(newCtx);
        setNewCtx("");
    } };
    const [key, setKey] = useState(""), [keyWarn, setKeyWarn] = useState("");
    const a = ai || {};
    // The plaintext key is dropped from component state the moment it is stored —
    // it has no business living in a React tree any longer than the keystroke.
    const saveKey = () => {
        const v = key.trim();
        if (!v)
            return;
        setKeyWarn(v.startsWith("sk-ant-") ? "" : "That doesn't look like an Anthropic key, saving it anyway.");
        a.onSave && a.onSave(v);
        setKey("");
    };
    const overlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 };
    const box = { background: "var(--surface)", borderRadius: 14, padding: 22, width: 420, maxWidth: "92vw", maxHeight: "92vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,.2)" };
    const card = (bg, border, color) => ({ padding: "11px 13px", background: bg, border: `1.5px solid ${border}`, borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, color, textAlign: "left", width: "100%" });
    const head = { fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 8 };
    const c = cloud || {};
    return (React.createElement("div", { style: overlay, onMouseDown: e => e.target === e.currentTarget && onClose() },
        React.createElement("div", { style: box },
            React.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 4 } }, "\u2699 Settings"),
            React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", marginBottom: 14, lineHeight: 1.5 } },
                "Keep devices in sync via your own OneDrive, or move data manually with a file.",
                React.createElement("strong", null,
                    " ",
                    total),
                " item",
                total !== 1 ? "s" : "",
                " on this device",
                archiveCount ? ` (+ ${archiveCount} archived)` : "",
                "."),
            React.createElement("div", { style: head }, "Cloud sync \u2014 OneDrive"),
            !c.configured ? (React.createElement("div", { style: { padding: "11px 13px", background: "var(--now-soft)", border: "1px solid var(--now)", borderRadius: 8, fontSize: 12, color: "var(--now)", lineHeight: 1.5, marginBottom: 16 } },
                "Not set up yet. Register a free Azure app, paste its ",
                React.createElement("strong", null, "client ID"),
                " into",
                React.createElement("code", { style: { background: "var(--now-soft)", padding: "0 4px", borderRadius: 3, margin: "0 2px" } }, "MS_CLIENT_ID"),
                "in ",
                React.createElement("code", { style: { background: "var(--now-soft)", padding: "0 4px", borderRadius: 3 } }, "index.html"),
                ", then reload. See the README \u2192 \u201CCloud sync via OneDrive\u201D.")) : !c.account ? (React.createElement("button", { onClick: c.onConnect, style: { ...card("var(--accent-soft)", "var(--accent)", "var(--accent)"), marginBottom: 16 } },
                "\u2601 Connect OneDrive",
                React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--accent)", marginTop: 2 } }, "Sign in with your Microsoft account \u2014 syncs every device, no server"))) : (React.createElement("div", { style: { border: "1px solid var(--line)", borderRadius: 8, padding: "11px 13px", marginBottom: 16 } },
                React.createElement("div", { style: { fontSize: 13, fontWeight: 600, color: "var(--ink)", marginBottom: 2 } }, "\u2601 Connected"),
                React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 2, wordBreak: "break-all" } }, c.account.username || "OneDrive"),
                React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 10 } }, c.syncing ? "Syncing…"
                    : c.failed ? React.createElement("span", { style: { color: "var(--red)", fontWeight: 600 } },
                        "The last sync failed",
                        c.lastSynced ? ` — last good one ${relTime(c.lastSynced)}` : "",
                        ". If Sync now fails too, sign in again.")
                        : c.lastSynced ? `Last synced ${relTime(c.lastSynced)}` : "Not synced yet"),
                React.createElement("div", { style: { display: "flex", gap: 7, flexWrap: "wrap" } },
                    c.failed && !c.syncing && (React.createElement("button", { onClick: c.onConnect, style: { flex: 1, padding: "7px", background: "var(--surface)", border: "1px solid var(--red)", borderRadius: 7, cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--red)" } }, "Sign in again")),
                    React.createElement("button", { onClick: c.onSyncNow, disabled: c.syncing, style: { flex: 1, padding: "7px", background: c.syncing ? "var(--line)" : "var(--accent)", color: c.syncing ? "var(--muted)" : "var(--on-accent)", border: "none", borderRadius: 7, cursor: c.syncing ? "default" : "pointer", fontSize: 13, fontWeight: 600 } }, c.syncing ? "Syncing…" : "↻ Sync now"),
                    React.createElement("button", { onClick: c.onDisconnect, style: { padding: "7px 12px", background: "transparent", border: "1px solid var(--line)", borderRadius: 7, cursor: "pointer", fontSize: 13, color: "var(--muted)" } }, "Disconnect")))),
            React.createElement("div", { style: head }, "Claude \u2014 AI assistant"),
            !a.hasKey ? (React.createElement("div", { style: { border: "1px solid var(--line)", borderRadius: 8, padding: "11px 13px", marginBottom: 16 } },
                React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", lineHeight: 1.5, marginBottom: 8 } }, "Paste an Anthropic API key to turn on Clarify, project breakdowns, the Weekly Review coach and the Agent. Leave it blank and the app behaves exactly as before."),
                React.createElement("div", { style: { display: "flex", gap: 6 } },
                    React.createElement("input", { className: "in in-sm", style: { flex: 1 }, type: "password", value: key, autoComplete: "off", spellCheck: false, placeholder: "sk-ant-\u2026", onChange: e => setKey(e.target.value), onKeyDown: e => e.key === "Enter" && saveKey() }),
                    React.createElement("button", { onClick: saveKey, className: "btn btn-pri btn-sm" }, "Save")),
                keyWarn && React.createElement("div", { style: { fontSize: 12, color: "var(--now)", marginTop: 6 } }, keyWarn),
                React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginTop: 6 } }, "Get one at console.anthropic.com. Each device needs its own \u2014 the key is never synced."))) : (React.createElement("div", { style: { border: "1px solid var(--line)", borderRadius: 8, padding: "11px 13px", marginBottom: 16 } },
                React.createElement("div", { style: { fontSize: 13, fontWeight: 600, color: "var(--ink)", marginBottom: 2 } }, "\u2728 Key saved"),
                React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginBottom: 2, wordBreak: "break-all" } }, a.masked),
                React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: "var(--muted)", marginBottom: 10 } },
                    React.createElement(ModelSelect, { value: a.model, onChange: a.onModel }),
                    !a.online && "offline"),
                React.createElement("div", { style: { display: "flex", gap: 7 } },
                    React.createElement("button", { onClick: a.onTest, disabled: a.test === "…", style: { flex: 1, padding: "7px", background: a.test === "…" ? "var(--line)" : "var(--accent)", color: a.test === "…" ? "var(--muted)" : "var(--on-accent)", border: "none", borderRadius: 7, cursor: a.test === "…" ? "default" : "pointer", fontSize: 13, fontWeight: 600 } }, a.test === "…" ? "Testing…" : "↻ Test key"),
                    React.createElement("button", { onClick: a.onClear, style: { padding: "7px 12px", background: "transparent", border: "1px solid var(--line)", borderRadius: 7, cursor: "pointer", fontSize: 13, color: "var(--muted)" } }, "Remove")),
                a.test && a.test !== "…" && (React.createElement("div", { style: { fontSize: 12, marginTop: 8, color: a.test.ok ? "var(--ok)" : "var(--red)" } }, a.test.ok ? "✓ The key works." : a.test.msg)))),
            React.createElement("div", { style: { padding: "11px 13px", background: "var(--now-soft)", border: "1px solid var(--now)", borderRadius: 8, fontSize: 12, color: "var(--now)", lineHeight: 1.5, marginBottom: 16 } },
                "The key is stored unencrypted in this device's browser storage. It is never synced to OneDrive and never written into a backup file \u2014 but any script running on this page could read it. Use a key with a ",
                React.createElement("strong", null, "spend limit"),
                " set in the Anthropic Console, and revoke it if you lose the device."),
            React.createElement("div", { style: head }, "Pomodoro"),
            React.createElement(PomoSettings, { config: pomoConfig, onChange: onPomoConfig }),
            React.createElement("div", { style: head }, "Contexts"),
            React.createElement("div", { style: { border: "1px solid var(--line)", borderRadius: 8, padding: "11px 13px", marginBottom: 16 } },
                React.createElement("div", { style: { display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 8 } }, (contexts || []).map(c2 => (React.createElement("span", { key: c2, className: "chip", style: { display: "inline-flex", alignItems: "center", gap: 5, cursor: "default" } },
                    c2,
                    c2 !== "@anywhere" && (React.createElement("button", { onClick: () => onDelContext(c2), title: `Remove ${c2}`, style: { background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: 13, lineHeight: 1, padding: 0 } }, "\u00D7")))))),
                React.createElement("div", { style: { display: "flex", gap: 6 } },
                    React.createElement("input", { className: "in in-sm", style: { flex: 1 }, value: newCtx, placeholder: "@new-context", onChange: e => setNewCtx(e.target.value), onKeyDown: e => e.key === "Enter" && fireAddCtx() }),
                    React.createElement("button", { onClick: fireAddCtx, className: "btn btn-pri btn-sm" }, "Add")),
                React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginTop: 6 } }, "Contexts live in your data and sync everywhere. Removing one doesn't touch existing items.")),
            window.AndroidWidget ? (React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", lineHeight: 1.5, border: "1px solid var(--line)", borderRadius: 8, padding: "10px 12px" } },
                React.createElement("strong", null, "Backup files"),
                " can't be saved or opened inside the Android app. Use the desktop app or a browser; OneDrive already holds this phone's data.")) : React.createElement(React.Fragment, null,
                React.createElement("div", { style: head }, "Export"),
                React.createElement("button", { onClick: onExport, style: { ...card("var(--accent-soft)", "var(--accent)", "var(--accent)"), marginBottom: 16 } },
                    "\uD83D\uDCBE Save backup file",
                    React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--accent)", marginTop: 2 } }, "Downloads gtd-backup-\u2026.json (uses the share sheet on phones)")),
                React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 8 } }, "Import from a backup file"),
                React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 7 } },
                    React.createElement("button", { onClick: () => onImport("merge"), style: card("var(--ok-soft)", "var(--ok)", "var(--ok)") },
                        "\u2795 Merge \u2014 keep both",
                        React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--ok)", marginTop: 2 } }, "Adds the file's items to this device (same items aren't duplicated)")),
                    React.createElement("button", { onClick: () => onImport("replace"), style: card("var(--red-soft)", "var(--red)", "var(--red)") },
                        "\u267B\uFE0F Replace \u2014 overwrite this device",
                        React.createElement("div", { style: { fontSize: 12, fontWeight: 400, color: "var(--red)", marginTop: 2 } }, "Discards what's here and loads the file exactly")))),
            React.createElement(ApkLink, null),
            React.createElement(UpdateCheck, null),
            React.createElement("button", { onClick: onClose, className: "btn btn-ghost btn-sm", style: { marginTop: 14, width: "100%" } }, "Close"))));
}
// The Android app, offered to a phone's browser when the site carries one (deploy_pages.ps1 puts it there).
function ApkLink() {
    const [there, setThere] = useState(false);
    useEffect(() => {
        if (window.AndroidWidget || !/Android/i.test(navigator.userAgent))
            return;
        fetch("cadence.apk", { method: "HEAD", cache: "no-store" }).then(r => setThere(r.ok)).catch(() => { });
    }, []);
    if (!there)
        return null;
    return (React.createElement("div", { style: { border: "1px solid var(--line)", borderRadius: 8, padding: "11px 13px", marginTop: 16 } },
        React.createElement("a", { className: "btn btn-pri", href: "cadence.apk", download: true, style: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: 46, textDecoration: "none" } }, "Download the Android app"),
        React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginTop: 8, lineHeight: 1.5 } }, "Adds the home-screen widget and alarms that ring with the screen off. Android will ask you to allow installs from this browser. The app starts empty: connect the same OneDrive there to bring your data over.")));
}
// Asks the service worker for a new build now instead of at its hourly check. A build it finds
// installs in the background and then raises the usual "new version" prompt.
function UpdateCheck() {
    const [msg, setMsg] = useState("");
    const check = async () => {
        setMsg("Checking…");
        try {
            const reg = await navigator.serviceWorker.getRegistration();
            await reg.update();
            setMsg(reg.installing || reg.waiting ? "A new version is downloading. The refresh prompt follows." : "This is the latest version.");
        }
        catch {
            setMsg("Couldn't check. Are you offline?");
        }
    };
    return (React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, marginTop: 16, fontSize: 12, color: "var(--muted)" } },
        React.createElement("span", null,
            "Cadence ",
            APP_VERSION),
        React.createElement("button", { onClick: check, disabled: msg === "Checking…", className: "btn btn-ghost btn-sm" }, "Check for updates"),
        React.createElement("span", { role: "status" }, msg)));
}
// ── Misc ──────────────────────────────────────────────────────
const Tag = ({ bg, c, children }) => (React.createElement("span", { className: "tag", style: { background: bg, color: c, fontSize: 12, padding: "2px 8px", borderRadius: 20, fontWeight: 500 } }, children));
function EmptyState({ list, ctx }) {
    const m = {
        inbox: ["🎉", "Inbox Zero!", "Everything's captured and clarified. Mind like water."],
        next: ["⚡", "Clear horizons.", "No next actions — process your inbox."],
        projects: ["📋", "No projects yet.", "Add outcomes needing more than one step."],
        waiting: ["⏳", "Nothing waiting.", "Track items you've delegated to others."],
        someday: ["🌟", "Dream big.", "Capture ideas to revisit someday."],
        reference: ["📁", "No reference material.", "Store non-actionable items you want to keep."],
        done: ["🎉", "Nothing completed yet.", "Mark items done and they'll appear here."],
    };
    const [icon, title, sub] = m[list] || ["✨", "Empty", ""];
    return (React.createElement("div", { style: { textAlign: "center", padding: "52px 20px", color: "var(--muted)" } },
        React.createElement("div", { style: { fontSize: 38, marginBottom: 10 } }, icon),
        React.createElement("div", { style: { fontSize: 14, fontWeight: 600, color: "var(--muted)" } }, title),
        React.createElement("div", { style: { fontSize: 13, marginTop: 4 } }, list === "next" && ctx !== "all" ? `No actions in ${ctx}.` : sub)));
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App, null));
