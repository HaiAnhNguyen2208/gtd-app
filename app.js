// The UI. Compiled to app.js by esbuild: see the build line in CLAUDE.md.
const { useState, useEffect, useCallback } = React;
// Stamped at deploy, together with CACHE in sw.js. Shown in the
// sidebar footer so you can tell at a glance which build a device is running.
const APP_VERSION = "v66";
// ── App ───────────────────────────────────────────────────────
// Read once at load, before the first render: the parse strips the query string,
// so calling it from a component (which React may render twice) would lose it.
const LAUNCH = readLaunchIntent();
// Read here, before App starts MSAL, which would take Google's answer in the address for its own.
const GCAL_BACK = GCal.takeReturn();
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
    back: "M15 5l-7 7 7 7", chev: "M9 5l7 7-7 7", check: "M5 12.5l4.5 4.5L19 7.5", open: "M8 16l8.5-8.5M9.5 7.5h7v7",
    edit: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4", trash: "M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13M10.5 11v5M13.5 11v5",
    spark: "M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8zM18.5 15.5v5M16 18h5",
    bolt: "M13 3 5 13.5h5.5L10 21l8.5-11H13z", cloud: "M7 18.5h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.6 4.5 4.5 0 0 0 7 18.5z",
    flag: "M6 21V4M6 5h11.5l-2.5 4 2.5 4H6", clip: "M19 11l-7.5 7.5a4.5 4.5 0 0 1-6.4-6.4L13 4.3a3 3 0 0 1 4.2 4.2l-7.6 7.6a1.4 1.4 0 0 1-2-2L14.5 7.5",
    expand: "M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7", shrink: "M20 10h-6V4M14 10l6-6M4 14h6v6M10 14l-6 6",
    cup: "M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3v3M12.5 3v3",
    mute: "M6 17v-6a6 6 0 0 1 9-5.2M18 10v7M4 17h12M10 20h4M4 4l16 16", send: "M12 19V5M6 11l6-6 6 6", stop: "M7.5 7.5h9v9h-9z",
    person: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4.5 20a7.5 7.5 0 0 1 15 0", down2: "M12 4v11M7 10.5l5 5 5-5M5 20h14",
};
const Ico = ({ n, s = 20, fill }) => (React.createElement("svg", { className: "ico", width: s, height: s, viewBox: "0 0 24 24", "aria-hidden": "true", fill: fill ? "currentColor" : "none", stroke: "currentColor", strokeWidth: n === "more" ? 3 : 1.8, strokeLinecap: "round", strokeLinejoin: "round" },
    React.createElement("path", { d: ICONS[n] || "" })));
// "Fri 25 Dec", or the word where one says it better
const dayText = d => {
    const n = Math.round((new Date(d + "T12:00") - new Date(isoDate(new Date()) + "T12:00")) / 86400000);
    return n === 0 ? "today" : n === 1 ? "tomorrow" : n === -1 ? "yesterday"
        : new Date(d + "T12:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", ...(Math.abs(n) > 300 ? { year: "numeric" } : {}) }).replace(",", "");
};
// ── Shared pieces ─────────────────────────────────────────────
// A task on its own layer: from the bottom of a phone, in the middle of a wide screen. `half` is for a
// few lines, and only that size is glass; a full form is solid, so the page behind doesn't compete with it.
function Sheet({ title, onClose, onBack, action, half, label, children }) {
    const box = React.useRef(null), from = React.useRef(0);
    const drag = {
        onTouchStart: e => { from.current = e.touches[0].clientY; },
        onTouchMove: e => { const s = box.current.style; s.transition = "none"; s.transform = `translateY(${Math.max(0, e.touches[0].clientY - from.current)}px)`; },
        onTouchEnd: e => { const s = box.current.style; s.transition = s.transform = ""; if (e.changedTouches[0].clientY - from.current > 90)
            onClose(); },
    };
    return (React.createElement("div", { className: "ov", onMouseDown: e => e.target === e.currentTarget && onClose() },
        React.createElement("div", { ref: box, className: "sheet" + (half ? " glass" : ""), role: "dialog", "aria-modal": "true", "aria-label": label || title },
            React.createElement("div", { className: "sheet-h", ...drag },
                React.createElement("button", { type: "button", className: "gbtn", onClick: onBack || onClose, "aria-label": onBack ? "Back" : "Close" },
                    React.createElement(Ico, { n: onBack ? "back" : "x" })),
                React.createElement("strong", null, title),
                action || React.createElement("i", null)),
            React.createElement("div", { className: "sheet-b" }, children))));
}
// One thing to pick, with what follows from it.
const Choice = ({ icon, tone, title, sub, ...rest }) => (React.createElement("button", { type: "button", className: "row choice", ...rest },
    React.createElement("span", { className: "ci" + (tone ? " " + tone : "") },
        React.createElement(Ico, { n: icon })),
    React.createElement("span", { className: "row-main" },
        React.createElement("span", { className: "item-title" }, title),
        sub && React.createElement("span", { className: "meta" }, sub)),
    React.createElement(Ico, { n: "chev", s: 16 })));
// A form row: the name on the left, the control on the right.
const Field = ({ name, hint, children, ...rest }) => React.createElement("label", { className: "frow", ...rest },
    React.createElement("span", null,
        name,
        hint && React.createElement("small", null, hint)),
    children);
const Pick = ({ name, value, onChange, options, none, label }) => (React.createElement(Field, { name: name },
    React.createElement("select", { className: "in", value: value, "aria-label": label || name, onChange: e => onChange(e.target.value) },
        none !== undefined && React.createElement("option", { value: "" }, none),
        options.map(o => Array.isArray(o) ? React.createElement("option", { key: o[0], value: o[0] }, o[1]) : React.createElement("option", { key: o, value: o }, o)))));
// Start, due and the time of an appointment, the same in every form.
const DateFields = ({ start, setStart, due, setDue, time, setTime }) => (React.createElement(React.Fragment, null,
    setStart && React.createElement(Field, { name: "Start", hint: "Hidden until then" },
        React.createElement("input", { className: "in", type: "date", "aria-label": "Start date (defer until)", value: start, onChange: e => setStart(e.target.value) })),
    React.createElement(Field, { name: "Due", hint: datesClash(start, due) ? React.createElement("span", { role: "alert", className: "late" }, "Before the start date") : null },
        React.createElement("input", { className: "in", type: "date", "aria-label": "Due date", value: due, onChange: e => { setDue(e.target.value); if (!e.target.value && setTime)
                setTime(""); } })),
    due && setTime && React.createElement(Field, { name: "Time", hint: "Only for an appointment" },
        React.createElement("input", { className: "in", type: "time", "aria-label": "Due time", value: time, onChange: e => setTime(e.target.value) }))));
const Tag = ({ tone, children }) => React.createElement("span", { className: "tag" + (tone ? " " + tone : "") }, children);
const Seg = ({ options, value, onChange, label }) => (React.createElement("div", { className: "seg fit", role: "group", "aria-label": label }, options.map(([v, t]) => React.createElement("button", { type: "button", key: v, className: value === v ? "on" : "", "aria-pressed": value === v, onClick: () => onChange(v) }, t))));
function App() {
    const [items, setItems] = useState(null);
    const [active, setActive] = useState(LAUNCH.view || (GCAL_BACK.err ? "calendar" : GCAL_BACK.view) || "today"); // "chat" needs a key — see the guard below
    const [ctx, setCtx] = useState("all");
    const [capture, setCapture] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [added, setAdded] = useState(""); // the last item the add sheet took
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
    // Google Calendar: shown on Today, Next and Calendar, and dated items sent out to its Cadence calendar.
    // `odAccount` and the last sync are asked for because an out-of-date copy would remove other devices' events there.
    const google = useGoogle(items, !!odAccount && Drive.enabled() && !!lastSyncRef.current && !syncFailed);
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
                Pomo.alert(POMO_MSG[finished], finished === "work");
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
        setAdded(item.title);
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
                    : v === "calendar" ? (React.createElement(CalendarView, { compact: true, google: google, items: items, pnameOf: i => (i && i.projectId && pm.get(i.projectId)) || null, onComplete: floatComplete, onEdit: (list, item) => { setEditCand({ list, item }); showMain(); }, onGoto: onGoto })) : null, onClose: showMain }));
    };
    // `?capture=1` — home-screen "quick capture" shortcut lands with the box focused
    const captureRef = React.useRef(null);
    const mainRef = React.useRef(null);
    // the page keeps clear of whatever is in the dock: tabs, a timer, a rest
    const dockRef = useCallback(el => {
        if (el)
            new ResizeObserver(() => { if (mainRef.current)
                mainRef.current.style.setProperty("--dock", el.offsetHeight + "px"); }).observe(el);
    }, []);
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
        : !odOn ? "Connect OneDrive"
            : syncing ? "Syncing…"
                : (typeof navigator !== "undefined" && navigator.onLine === false) ? "Offline"
                    : syncFailed ? "Sync failed — open Settings"
                        : lastSyncRef.current ? `Synced ${relTime(lastSyncRef.current)}` : "Connected";
    const go = l => { setActive(l); setCtx("all"); setShowForm(false); setNavOpen(false); };
    const badgeOf = l => l === "today" ? todayFocus.count : l === "inbox" ? counts.inbox : 0;
    const navMore = NAV_MORE.filter(l => l !== "chat" || aiOn);
    const moreShown = moreNav || navMore.includes(active);
    const navRow = l => (React.createElement("button", { key: l, className: "nav-row" + (active === l ? " on" : ""), "aria-current": active === l ? "page" : undefined, onClick: () => go(l) },
        React.createElement(Ico, { n: l }),
        React.createElement("span", null, META[l].label),
        l === "review" && reviewDue ? React.createElement("em", null, "due") : badgeOf(l) > 0 && React.createElement("b", { className: l === "today" && todayFocus.overdue ? "late" : "" }, badgeOf(l))));
    const inTasks = NAV_TASKS.includes(active) || navMore.includes(active);
    const inboxNow = active === "inbox" && shown.length ? shown[shown.length - 1 - inboxSkip % shown.length] : null;
    const card = item => (React.createElement(ItemCard, { key: item.id, item: item, list: active, pname: pnameOf(item), onComplete: () => setComplCand({ list: active, item }), onDelete: () => del(active, item.id), onMove: to => relocate(active, item, to), onPromote: active === "next" ? () => setPromoteCand(item) : null, onEdit: () => setEditCand({ list: active, item }), onToggleFocus: active === "next" && !isDeferred(item, todayISO) ? () => toggleFocus(item.id) : null, focused: active === "next" && item.focusDate === todayISO, onStartPomo: active === "next" && canStartPomo && !isDeferred(item, todayISO) ? () => startPomo(item) : null }));
    return (React.createElement("div", { className: "app-shell" },
        React.createElement("aside", { className: "app-sidebar" },
            React.createElement("div", { className: "brand" }, "Cadence"),
            React.createElement("div", { className: "sb-capture" },
                React.createElement("input", { ref: captureRef, "data-capture": "", className: "in", value: capture, onChange: e => setCapture(e.target.value), onKeyDown: e => e.key === "Enter" && !e.nativeEvent.isComposing && quickCapture(), placeholder: "New thought", "aria-label": "Capture to Inbox" }),
                React.createElement("button", { className: "btn btn-ghost", onClick: quickCapture, "aria-label": "Add to Inbox", style: { padding: 0, flex: "0 0 44px" } },
                    React.createElement(Ico, { n: "plus", s: 18 }))),
            React.createElement("nav", null,
                NAV_DAY.map(navRow),
                React.createElement("div", { className: "nav-head" }, "Tasks"),
                NAV_TASKS.map(navRow),
                React.createElement("button", { className: "nav-head", "aria-expanded": moreShown, onClick: () => setMoreNav(m => !m) },
                    "More ",
                    React.createElement(Ico, { n: moreShown ? "up" : "down", s: 14 })),
                moreShown && navMore.map(navRow)),
            React.createElement("div", { className: "sb-foot" },
                React.createElement("button", { className: "nav-row", onClick: () => setShowData(true) },
                    React.createElement(Ico, { n: "settings" }),
                    React.createElement("span", null, "Settings")),
                syncLabel && React.createElement("button", { className: "sync-row" + (syncFailed && odOn ? " late" : ""), onClick: () => setShowData(true) }, syncLabel),
                React.createElement("div", { className: "sync-row" },
                    "Cadence ",
                    APP_VERSION))),
        React.createElement("div", { className: "app-main", ref: mainRef },
            React.createElement("div", { className: "main-body" + (active === "calendar" ? " roomy" : ["today", "review", "chat"].includes(active) ? "" : " narrow"), key: active, onScroll: e => e.currentTarget.classList.toggle("scrolled", e.currentTarget.scrollTop > 4) },
                React.createElement("header", { className: "main-head" },
                    React.createElement("div", { className: "titles" },
                        active === "today" && React.createElement("small", null, new Date(day + "T12:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }).replace(",", "")),
                        React.createElement("h1", null, META[active].label)),
                    React.createElement("div", { className: "tools" },
                        history.length > 0 && (React.createElement("button", { onClick: undo, title: "Undo (Ctrl+Z)", "aria-label": "Undo", className: "gbtn" },
                            React.createElement(Ico, { n: "undo" }))),
                        canStartPomo && ["inbox", "next", "review"].includes(active) && (React.createElement("button", { onClick: () => startPomo({ id: null, title: active === "next" && ctx !== "all" ? `Batch ${ctx}` : META[active].label }), title: "Start a pomodoro on this view \u2014 clear the Inbox, run the review, or batch small actions in one context", "aria-label": "Start a pomodoro on this view", className: "gbtn" },
                            React.createElement(Ico, { n: "timer" }))),
                        window.GTDDesktop && (React.createElement("button", { onClick: window.GTDDesktop.float, title: "Shrink to a floating, always-on-top window", className: "gbtn" },
                            React.createElement(Ico, { n: "shrink", s: 18 }),
                            " Float")),
                        syncFailed && odOn && (React.createElement("button", { onClick: () => setShowData(true), title: "The last sync with OneDrive failed. Open Settings to sign in again.", "aria-label": "Sync failed. Open Settings", className: "gbtn warn" },
                            React.createElement(Ico, { n: "cloud" }),
                            " !")),
                        formList === active && active !== "inbox" && (React.createElement("button", { onClick: () => { setAdded(""); setShowForm(true); }, className: "gbtn", "aria-label": "Add", title: "Add" },
                            React.createElement(Ico, { n: "plus" }))),
                        React.createElement("button", { className: "gbtn phone-only", onClick: () => setShowData(true), "aria-label": "Settings" },
                            React.createElement(Ico, { n: "settings" })))),
                inTasks && (React.createElement("nav", { className: "task-tabs seg phone-only", "aria-label": "Task lists" },
                    NAV_TASKS.map(l => React.createElement("button", { key: l, className: active === l ? "on" : "", "aria-current": active === l ? "page" : undefined, onClick: () => go(l) },
                        META[l].label,
                        l === "inbox" && counts.inbox > 0 ? " " + counts.inbox : "")),
                    React.createElement("button", { className: navMore.includes(active) ? "on" : "", "aria-expanded": navOpen, onClick: () => setNavOpen(true) }, "More"))),
                active === "next" && (React.createElement("div", { className: "filter-bar" },
                    ["all", ...ctxs].map(c => (React.createElement("button", { key: c, onClick: () => setCtx(c), "aria-pressed": ctx === c, className: "chip" + (ctx === c ? " on" : "") }, c === "all" ? "All" : c))),
                    React.createElement("select", { value: enerF, onChange: e => setEnerF(e.target.value), title: "Filter by energy available", "aria-label": "Energy available", className: "chip" + (enerF !== "all" ? " on" : "") },
                        React.createElement("option", { value: "all" }, "Any energy"),
                        ENERGIES.map(e => React.createElement("option", { key: e, value: e },
                            e,
                            " energy"))),
                    React.createElement("select", { value: timeF, onChange: e => setTimeF(e.target.value), title: "Filter by time available", "aria-label": "Time available", className: "chip" + (timeF !== "all" ? " on" : "") },
                        React.createElement("option", { value: "all" }, "Any time"),
                        TIMES.map(t => React.createElement("option", { key: t, value: t }, t))))),
                React.createElement("div", { className: active === "chat" ? "fills" : active === "calendar" ? "cal-page" : active === "today" || active === "review" ? "" : "col" },
                    searchable && ((items[active] || []).length > 5 || q) && (React.createElement("input", { type: "search", className: "in find", value: q, onChange: e => setQ(e.target.value), placeholder: "Search " + META[active].label + "…", "aria-label": "Search " + META[active].label })),
                    active === "today" ? (React.createElement(TodayView, { items: items, google: google, archive: archive, todayISO: todayISO, pnameOf: pnameOf, reviewDue: reviewDue, onComplete: (list, item) => setComplCand({ list, item }), onToggleFocus: toggleFocus, onStartPomo: canStartPomo ? startPomo : null, onEdit: (list, item) => setEditCand({ list, item }), onGoto: go })) : active === "calendar" ? (React.createElement(CalendarView, { items: items, google: google, pnameOf: pnameOf, onComplete: (list, item) => setComplCand({ list, item }), onEdit: (list, item) => setEditCand({ list, item }), onGoto: go })) : active === "workout" ? (React.createElement(WorkoutView, { items: items, archive: archive, onPlans: p => upd({ ...itemsRef.current, workoutPlans: p }), onFinish: it => { const cur = itemsRef.current; upd({ ...cur, done: [it, ...(cur.done || [])] }); } })) : active === "chat" ? (renderChat(false)) : active === "review" ? (renderReview(go)) : active === "projects" ? (shown.length === 0
                        ? React.createElement(EmptyState, { list: "projects" })
                        : shown.map(p => (React.createElement(ProjCard, { key: p.id, proj: p, actions: projActions[p.id] || [], waiting: projWaiting[p.id] || [], ctxs: ctxs, onDelete: () => del("projects", p.id), onEdit: () => setEditCand({ list: "projects", item: p }), onEditAction: (l, a) => setEditCand({ list: l, item: a }), onCompleteAction: (l, id) => setComplCand({ list: l, item: (items[l] || []).find(i => i.id === id) }), onDeleteAction: (l, id) => del(l, id), onStalledDecision: handleStalledDecision, onAiBreakdown: aiOn ? (pr => runAi("breakdown", pr)) : null })))) : active === "done" ? (React.createElement(DoneView, { items: shown, pnameOf: pnameOf, archiveCount: archive.length, onRestore: restore, del: del })) : active === "inbox" ? (!inboxNow
                        ? React.createElement(EmptyState, { list: "inbox" })
                        : React.createElement(InboxFocus, { item: inboxNow, total: shown.length, rest: shown.filter(i => i !== inboxNow), onProcess: () => setProcItem(inboxNow), onSkip: shown.length > 1 ? () => setInboxSkip(s => s + 1) : null, onPick: it => setInboxSkip(shown.length - 1 - shown.indexOf(it)), onEdit: () => setEditCand({ list: "inbox", item: inboxNow }), onSort: aiOn ? () => { agent.send(AGENT_SORT_INBOX); setActive("chat"); } : null })) : (liveShown.length === 0 && deferredShown.length === 0) ? (React.createElement(EmptyState, { list: active, ctx: ctx })) : (React.createElement("div", null,
                        active === "next" && React.createElement(GoogleDay, { google: google, brief: true }),
                        liveShown.length > 0 && React.createElement("div", { className: "panel" }, liveShown.map(card)),
                        deferredShown.length > 0 && React.createElement(DeferredSection, { count: deferredShown.length }, deferredShown.map(card)))))),
            React.createElement("div", { className: "dock", ref: dockRef },
                updateReady && (React.createElement("div", { className: "bubble glass toast" },
                    React.createElement("span", null, "A new version is ready."),
                    React.createElement("button", { className: "btn btn-pri btn-sm", onClick: () => window.location.reload() }, "Reload"),
                    React.createElement("button", { className: "ibtn", onClick: () => setUpdateReady(false), title: "Dismiss", "aria-label": "Dismiss" },
                        React.createElement(Ico, { n: "x", s: 18 })))),
                renderPomoBar(false),
                React.createElement(RestBar, { onOpen: () => go("workout"), awake: active === "workout" }),
                React.createElement("div", { className: "tabbar phone-only" },
                    React.createElement("nav", { className: "tabs glass", "aria-label": "Main" }, [["today", "Today"], ["tasks", "Tasks"], ["calendar", "Calendar"], ["workout", "Training"]].map(([l, label]) => {
                        const on = l === "tasks" ? inTasks : active === l;
                        return (React.createElement("button", { key: l, className: on ? "on" : "", "aria-current": on ? "page" : undefined, onClick: () => { if (active === (l === "tasks" ? "next" : l))
                                mainRef.current.firstChild.scrollTo({ top: 0, behavior: "smooth" });
                            else
                                go(l === "tasks" ? "next" : l); } },
                            React.createElement(Ico, { n: l === "tasks" ? "next" : l, s: 24 }),
                            React.createElement("span", null, label),
                            l === "tasks" && counts.inbox > 0 && React.createElement("i", { "aria-label": counts.inbox + " in the Inbox" })));
                    })),
                    React.createElement("button", { className: "tab-add", onClick: () => setCapOpen(true), "aria-label": "Capture a thought" },
                        React.createElement(Ico, { n: "plus", s: 28 }))))),
        navOpen && React.createElement(Sheet, { half: true, title: "More", onClose: () => setNavOpen(false) }, navMore.map(navRow)),
        capOpen && (React.createElement(Sheet, { half: true, title: "What's on your mind?", label: "Capture", onClose: () => setCapOpen(false) },
            React.createElement("form", { style: { display: "flex", gap: 8 }, onSubmit: e => { e.preventDefault(); if (capture.trim())
                    quickCapture(); setCapOpen(false); } },
                React.createElement("input", { id: "cap", autoFocus: true, className: "in", value: capture, onChange: e => setCapture(e.target.value), placeholder: "Goes to your Inbox", "aria-label": "What's on your mind?", style: { flex: 1, minWidth: 0, height: 50 } }),
                React.createElement("button", { className: "btn btn-pri", style: { minHeight: 50 } }, "Save")))),
        showForm && formList === active && (React.createElement(Sheet, { title: "Add to " + META[active].label, onClose: () => setShowForm(false), action: React.createElement("button", { className: "gbtn pri", onClick: addItem, disabled: !form.title.trim() }, "Add") },
            React.createElement("div", { className: "panel form" },
                React.createElement("div", { className: "frow" },
                    React.createElement("input", { autoFocus: true, className: "in whole", value: form.title, "aria-label": "Title", onChange: e => setForm({ ...form, title: e.target.value }), onKeyDown: e => e.key === "Enter" && !e.nativeEvent.isComposing && addItem(), placeholder: placeFor(formList) })),
                active === "waiting" && React.createElement(Field, { name: "From whom" },
                    React.createElement("input", { className: "in", value: form.waitingFor, onChange: e => setForm({ ...form, waitingFor: e.target.value }), placeholder: "Person or source" }))),
            added && React.createElement("div", { className: "note-line form", role: "status", style: { paddingTop: 0 } },
                "Added \u201C",
                added,
                "\u201D. Add another, or close."),
            ["next", "projects", "waiting"].includes(active) && (React.createElement("div", { className: "panel form" },
                (active === "next" || active === "waiting") && items.projects.length > 0 &&
                    React.createElement(Pick, { name: "Project", none: "None", value: form.projectId, onChange: v => setForm({ ...form, projectId: v }), options: items.projects.map(p => [p.id, p.title]) }),
                active === "next" && React.createElement(React.Fragment, null,
                    React.createElement(Pick, { name: "Context", value: form.context, onChange: v => setForm({ ...form, context: v }), options: ctxs }),
                    React.createElement(Pick, { name: "Energy", none: "Any", value: form.energy, onChange: v => setForm({ ...form, energy: v }), options: ENERGIES }),
                    React.createElement(Pick, { name: "Time needed", none: "Not set", value: form.time, onChange: v => setForm({ ...form, time: v }), options: TIMES })),
                React.createElement(DateFields, { start: form.startDate, setStart: v => setForm(f => ({ ...f, startDate: v })), due: form.dueDate, setDue: v => setForm(f => ({ ...f, dueDate: v })), time: form.dueTime, setTime: v => setForm(f => ({ ...f, dueTime: v })) }))))),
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
            }, google: google, view: active, ai: {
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
        aiJob && aiJob.kind === "breakdown" && (React.createElement(AiModal, { title: "Break down a project", subtitle: aiJob.target ? aiJob.target.title : "", ai: { ...aiPanel("breakdown"), onRun: () => runAi("breakdown", aiJob.target) } })),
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
            }, onTrash: () => { del("inbox", procItem.id); closeProc(); }, onClose: closeProc }))));
}
// ── DoneView ──────────────────────────────────────────────────
function DoneView({ items, pnameOf, archiveCount, onRestore, del }) {
    const [groupBy, setGroupBy] = useState("time");
    const archiveNote = archiveCount > 0 && (React.createElement("div", { className: "note-line" },
        archiveCount,
        " older item",
        archiveCount !== 1 ? "s" : "",
        " in the archive (rotated out after ",
        ARCHIVE_DAYS,
        " days, included in backup files)."));
    if (items.length === 0)
        return React.createElement("div", null,
            React.createElement(EmptyState, { list: "done" }),
            archiveNote);
    const groups = groupBy === "time" ? doneByTime(items) : doneByProject(items, pnameOf);
    return (React.createElement("div", null,
        React.createElement(Seg, { label: "Group by", value: groupBy, onChange: setGroupBy, options: [["time", "By date"], ["project", "By project"]] }),
        groups.map(g => (React.createElement(Fold, { key: g.label, title: g.label, count: g.items.length, start: g.defaultOpen }, g.items.map(item => (React.createElement(ItemCard, { key: item.id, item: item, list: "done", pname: pnameOf ? pnameOf(item) : null, onRestore: () => onRestore(item.id), onDelete: () => del("done", item.id) })))))),
        archiveNote));
}
// A group with a header that opens and closes it.
function Fold({ title, count, start, children }) {
    const [open, setOpen] = useState(!!start);
    return (React.createElement("section", { className: "panel fold" + (open ? " open" : "") },
        React.createElement("button", { className: "fold-h", "aria-expanded": open, onClick: () => setOpen(o => !o) },
            React.createElement("span", null, title),
            React.createElement("span", { className: "meta" }, count),
            React.createElement(Ico, { n: "down", s: 18 })),
        open && children));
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
    const addWait = () => { if (waitTxt.trim()) {
        onStalledDecision("waiting", proj, { waitingFor: waitTxt.trim() });
        resetStalled();
    } };
    const line = (l, i) => (React.createElement("div", { className: "row", key: i.id },
        React.createElement("button", { className: "tick", onClick: () => onCompleteAction(l, i.id), title: l === "waiting" ? "Received / resolved" : "Mark done", "aria-label": "Mark done: " + i.title }),
        React.createElement("button", { className: "row-main", onClick: () => onEditAction(l, i), title: "Edit" },
            React.createElement("span", { className: "item-title" }, i.title),
            React.createElement(ItemTags, { item: i, ov: isOver(i.dueDate), wait: l === "waiting" })),
        React.createElement("button", { className: "ibtn", onClick: () => onDeleteAction(l, i.id), "aria-label": "Delete: " + i.title, title: "Delete" },
            React.createElement(Ico, { n: "trash", s: 18 }))));
    return (React.createElement("section", { className: "panel fold" + (open ? " open" : "") },
        React.createElement("button", { className: "fold-h", "aria-expanded": open, onClick: () => setOpen(o => !o) },
            React.createElement("span", null,
                proj.title,
                React.createElement("span", { className: "meta", style: { fontWeight: 400 } },
                    actions.length,
                    " next action",
                    actions.length !== 1 ? "s" : "",
                    waiting.length ? ` · ${waiting.length} waiting` : "",
                    proj.dueDate ? ` · due ${dayText(proj.dueDate)}` : "")),
            stalled && React.createElement(Tag, { tone: "now" }, "Stalled"),
            delegated && React.createElement(Tag, null, "Waiting"),
            React.createElement(Ico, { n: "down", s: 18 })),
        open && (React.createElement("div", { className: "fold-b" },
            stalledPhase === null && !stalled && React.createElement("div", { className: "panel", style: { marginBottom: 12 } },
                actions.map(a => line("next", a)),
                waiting.map(w => line("waiting", w))),
            stalledPhase === null && stalled && (React.createElement(React.Fragment, null,
                React.createElement("div", { className: "meta", style: { padding: "0 2px 10px" } }, "Nothing moves this project forward right now. What should happen?"),
                React.createElement("div", { className: "panel", style: { marginBottom: 12 } },
                    React.createElement(Choice, { icon: "next", title: "Define next action", sub: "Keep it moving", onClick: () => setStalledPhase("define") }),
                    onAiBreakdown && React.createElement(Choice, { icon: "spark", title: "Ask Claude", sub: "It names the very next action", onClick: () => onAiBreakdown(proj) }),
                    React.createElement(Choice, { icon: "waiting", tone: "now", title: "Waiting for\u2026", sub: "The next step is someone else's", onClick: () => setStalledPhase("waiting") }),
                    React.createElement(Choice, { icon: "someday", tone: "off", title: "Someday/Maybe", sub: "Not a priority now", onClick: () => onStalledDecision("someday", proj, null) }),
                    React.createElement(Choice, { icon: "done", tone: "ok", title: "Mark complete", sub: "The outcome is achieved", onClick: () => onStalledDecision("close", proj, null) })))),
            stalledPhase === "define" && (React.createElement(React.Fragment, null,
                React.createElement("div", { className: "panel form" },
                    React.createElement("div", { className: "frow" },
                        React.createElement("input", { autoFocus: true, className: "in whole", value: naTitle, onChange: e => setNaTitle(e.target.value), onKeyDown: e => { if (e.key === "Enter" && !e.nativeEvent.isComposing)
                                addAction(); }, placeholder: "What is the very next physical action?", "aria-label": "Next action for " + proj.title })),
                    React.createElement(Pick, { name: "Context", value: naCtx, onChange: setNaCtx, options: ctxs }),
                    React.createElement(DateFields, { due: naDue, setDue: setNaDue })),
                React.createElement("div", { className: "acts", style: { marginBottom: 12 } },
                    React.createElement("button", { className: "btn btn-pri", onClick: addAction, disabled: !naTitle.trim() }, "Add action"),
                    React.createElement("button", { className: "btn btn-ghost", onClick: resetStalled }, "Cancel")))),
            stalledPhase === "waiting" && (React.createElement(React.Fragment, null,
                React.createElement("div", { className: "panel form" },
                    React.createElement("div", { className: "frow" },
                        React.createElement("input", { autoFocus: true, className: "in whole", value: waitTxt, onChange: e => setWaitTxt(e.target.value), onKeyDown: e => { if (e.key === "Enter" && !e.nativeEvent.isComposing)
                                addWait(); }, placeholder: "What are you waiting for?", "aria-label": "What are you waiting for?" }))),
                React.createElement("div", { className: "acts", style: { marginBottom: 12 } },
                    React.createElement("button", { className: "btn btn-pri", onClick: addWait, disabled: !waitTxt.trim() }, "Add to Waiting"),
                    React.createElement("button", { className: "btn btn-ghost", onClick: resetStalled }, "Cancel")))),
            React.createElement("div", { className: "acts" },
                !stalled && stalledPhase === null && React.createElement("button", { onClick: () => setStalledPhase("define"), className: "btn btn-ghost btn-sm" },
                    React.createElement(Ico, { n: "plus", s: 16 }),
                    "Next action"),
                !stalled && onAiBreakdown && React.createElement("button", { onClick: () => onAiBreakdown(proj), title: "Ask Claude for the next action", className: "btn btn-ghost btn-sm" },
                    React.createElement(Ico, { n: "spark", s: 16 }),
                    "Ask Claude"),
                React.createElement("button", { onClick: onEdit, className: "btn btn-ghost btn-sm" }, "Edit"),
                !stalled && React.createElement("button", { onClick: () => onStalledDecision("close", proj, null), title: "The outcome is achieved: move the project to Done", className: "btn btn-ghost btn-sm" }, "Mark complete"),
                React.createElement("button", { onClick: () => { if (sure)
                        onDelete();
                    else {
                        setSure(true);
                        setTimeout(() => setSure(false), 4000);
                    } }, className: "btn btn-red btn-sm" }, sure ? "Tap again to remove for good" : "Remove"))))));
}
// ── DeferredSection ───────────────────────────────────────────
// Collapsed drawer (GTD tickler) holding actions whose start date is still in the
// future. Hidden from the active list until they resurface on their start day.
const DeferredSection = ({ count, children }) => React.createElement(Fold, { title: "Starts later", count: count }, children);
// ── ItemCard ──────────────────────────────────────────────────
function ItemCard({ item, list, pname, onComplete, onDelete, onRestore, onMove, onPromote, onToggleFocus, onStartPomo, onEdit, focused }) {
    const [menuPos, setMenuPos] = useState(null); // {top|bottom, right} in viewport coords, or null = closed
    const moveRef = React.useRef(null);
    const btnRef = React.useRef(null);
    const menuRef = React.useRef(null);
    const showMove = !!menuPos;
    // The list area is an overflow:auto scroll container that would clip an
    // in-flow menu. Render it through a portal into <body> with position:fixed
    // (escapes every overflow/transform ancestor) and flip it up near the bottom.
    // It grows out of the button that opened it.
    const openMenu = () => {
        const r = btnRef.current.getBoundingClientRect();
        const right = Math.max(8, window.innerWidth - r.right);
        const below = window.innerHeight - r.bottom;
        if (below < 380)
            setMenuPos({ bottom: window.innerHeight - r.top + 4, right, transformOrigin: "100% 100%" });
        else
            setMenuPos({ top: r.bottom + 4, right, transformOrigin: "100% 0" });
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
    const MOVE_TARGETS = { next: ["waiting", "someday", "reference"], waiting: ["next", "someday"], someday: ["next", "waiting", "projects"], reference: ["next", "someday"] };
    const targets = onMove ? (MOVE_TARGETS[list] || []) : [];
    const pick = fn => () => { setMenuPos(null); fn(); };
    return (React.createElement("div", { className: "item-card row" + (list === "done" ? " is-done" : "") },
        list === "done" ? React.createElement("span", { className: "tick on" },
            React.createElement(Ico, { n: "done", s: 22 }))
            : React.createElement("button", { onClick: onComplete, className: "tick", title: "Mark done", "aria-label": "Mark done: " + item.title }),
        React.createElement("div", { className: "row-main", onClick: onEdit || undefined, style: onEdit ? { cursor: "pointer" } : undefined },
            React.createElement("span", { className: "item-title" }, item.title.replace(/^🏋️\s*/, "")),
            item.note && React.createElement("div", { className: "note" }, item.note),
            React.createElement(ItemTags, { item: item, ov: ov, wait: list === "waiting", pname: pname })),
        React.createElement("div", { className: "row-acts" },
            onRestore && React.createElement("button", { onClick: onRestore, className: "btn btn-ghost btn-sm" }, "Restore"),
            onStartPomo && React.createElement("button", { onClick: onStartPomo, title: "Start a pomodoro", "aria-label": "Start a pomodoro", className: "ibtn wide-only" },
                React.createElement(Ico, { n: "timer" })),
            onToggleFocus && React.createElement(StarBtn, { on: focused, title: item.title, onClick: onToggleFocus }),
            React.createElement("div", { ref: moveRef },
                React.createElement("button", { ref: btnRef, onClick: () => showMove ? setMenuPos(null) : openMenu(), className: "ibtn", title: "More", "aria-label": "More: " + item.title, "aria-expanded": showMove },
                    React.createElement(Ico, { n: "more" })),
                showMove && ReactDOM.createPortal(React.createElement("div", { ref: menuRef, className: "menu glass", style: menuPos },
                    onStartPomo && React.createElement("button", { onClick: pick(onStartPomo) },
                        React.createElement(Ico, { n: "timer" }),
                        "Start a pomodoro"),
                    onEdit && React.createElement("button", { onClick: pick(onEdit) },
                        React.createElement(Ico, { n: "edit" }),
                        "Edit"),
                    targets.map(t => React.createElement("button", { key: t, onClick: pick(() => onMove(t)) },
                        React.createElement(Ico, { n: t }),
                        "Move to ",
                        META[t].label)),
                    onPromote && React.createElement("button", { onClick: pick(onPromote) },
                        React.createElement(Ico, { n: "projects" }),
                        "Make into project"),
                    React.createElement("button", { className: "late", onClick: pick(onDelete) },
                        React.createElement(Ico, { n: "trash" }),
                        "Delete")), document.body)))));
}
// ── TodayView ─────────────────────────────────────────────────
// The daily-planning view. Not a stored list — a filter over the dated lists:
// "Focused today" = Next Actions you starred for today (ephemeral focusDate);
// "Due today"/"Overdue" = the hard landscape (any dated list). Unfinished focus
// simply isn't "today" tomorrow — it stays in Next Actions, no rollover guilt.
function TodayView({ items, google, archive, todayISO, pnameOf, reviewDue, onComplete, onToggleFocus, onStartPomo, onGoto, onEdit }) {
    const rows = todayRows(items, todayISO); // overdue > focus > due > started, deduped (core.js)
    const inbox = (items.inbox || []).length;
    return (React.createElement("div", { className: "home" },
        React.createElement("div", { className: "home-main" },
            React.createElement(TrainingCard, { items: items, archive: archive, onOpen: () => onGoto("workout") }),
            React.createElement(PhoneCalendarCard, { items: items }),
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
            React.createElement(GoogleDay, { google: google, onMore: () => onGoto("calendar") }),
            React.createElement(WeekCard, { items: items, archive: archive, onOpen: () => onGoto("workout") }),
            reviewDue && React.createElement("button", { className: "panel review-line", onClick: () => onGoto("review") },
                React.createElement("span", { className: "ci now" },
                    React.createElement(Ico, { n: "review" })),
                React.createElement("span", null, "Weekly review is due"),
                React.createElement("span", { className: "link" }, "Start")))));
}
const StarBtn = ({ on, title, onClick }) => (React.createElement("button", { className: "ibtn star" + (on ? " on" : ""), onClick: onClick, "aria-pressed": !!on, title: on ? "Remove from Today" : "Do today", "aria-label": (on ? "Remove from Today: " : "Do today: ") + title },
    React.createElement(Ico, { n: "star", fill: on })));
// The phone's own calendar on top of Today. Only the Android app can read it (PhoneCalendar.kt);
// the events are shown, never stored, so they stay out of `items` and OneDrive.
function PhoneCalendarCard({ items }) {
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
        return React.createElement("button", { className: "btn btn-ghost wide", onClick: () => AndroidWidget.askCalendar() },
            React.createElement(Ico, { n: "calendar" }),
            "Show my calendar here");
    // The phone also holds the Cadence calendar in Google, whose events are the tasks already on this page.
    const mine = new Set(googleEvents(items, "").map(v => v.summary + (v.start.date || v.start.dateTime.slice(0, 10))));
    const dayOf = e => { const d = new Date(); d.setDate(d.getDate() + e.day); return isoDate(d); };
    const shown = events.filter(e => !mine.has(e.title + dayOf(e)));
    const today = shown.filter(e => e.day === 0), all = today.length ? today : shown, list = all.slice(0, 5);
    const time = ms => new Date(ms).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    return (React.createElement("section", null,
        React.createElement("h2", null, today.length || !list.length ? "Coming up" : "Tomorrow"),
        React.createElement("div", { className: "panel agenda" },
            !list.length && React.createElement("div", { className: "meta" }, "Nothing else on your calendar."),
            list.map((e, k) => (React.createElement("div", { key: k, className: !e.allDay && e.begin <= Date.now() ? "on" : "" },
                React.createElement("span", null, e.allDay ? "All day" : time(e.begin) + "–" + time(e.end)),
                React.createElement("span", null, e.title || "(No title)")))),
            all.length > 5 && React.createElement("div", { className: "meta" },
                "+",
                all.length - 5,
                " more"))));
}
// ── Google Calendar ───────────────────────────────────────────
// One copy for the whole app: reads on request and every ten minutes while Google's access lasts, and sends dated
// items out a few seconds after they change. Nothing read here enters `items`, a backup or the agent's context.
function useGoogle(items, synced) {
    const on = GCal.available() && !LAUNCH.headless;
    const [copy, setCopy] = useState(() => on ? GCal.cached() : null);
    const [err, setErr] = useState(GCAL_BACK.err);
    const [busy, setBusy] = useState(false);
    const [sent, setSent] = useState(0); // when the Cadence calendar was last brought up to date
    const [pushes, setPushes] = useState(() => GCal.pushes());
    const latest = React.useRef(items);
    latest.current = items;
    const read = useCallback(async (ask, view) => {
        setBusy(true);
        try {
            setCopy(await GCal.refresh(ask, view));
            setErr("");
        }
        catch (e) {
            setErr(e.message);
        }
        setBusy(false);
    }, []);
    useEffect(() => {
        if (!on)
            return;
        if (GCal.live())
            read(false);
        const id = setInterval(() => { if (GCal.live() && GCal.cached())
            read(false); }, 600000);
        return () => clearInterval(id);
    }, []);
    const lists = items ? DATED.map(l => items[l]) : [];
    useEffect(() => {
        if (!on || !items || !synced || !copy || !GCal.canWrite() || !pushes)
            return;
        const id = setTimeout(() => GCal.push(latest.current).then(() => setSent(Date.now()), e => setErr("Your tasks didn't reach Google: " + e.message)), 3000);
        return () => clearTimeout(id);
    }, [...lists, synced, pushes, copy && copy.at]);
    return { on, copy, err, busy, sent, pushes, synced, live: on && GCal.live(), canWrite: on && GCal.canWrite(), refresh: view => read(true, view),
        setPushes: v => { GCal.setPushes(v); setPushes(v); }, forget: () => { GCal.forget(); setCopy(null); setErr(""); setSent(0); } };
}
const clock24 = ms => new Date(ms).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
// How old the copy is, and the way to a newer one. After an hour Google wants a click before it answers.
const GoogleFoot = ({ google: g, view }) => (React.createElement("div", { className: "note-line gfoot" },
    React.createElement("span", { role: g.err ? "alert" : undefined, className: g.err ? "late" : undefined }, g.busy ? (window.GTDDesktop && !g.live ? "Waiting for Google in your browser…" : "Reading Google Calendar…") : g.err || "Google Calendar, read " + relTime(g.copy.at)),
    !g.busy && React.createElement("button", { className: "link", onClick: () => g.refresh(view) }, "Refresh")));
// The rest of today, busy and free, beside the actions to fill it with. `brief` is the one line above Next.
function GoogleDay({ google: g, brief, onMore }) {
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => { const id = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(id); }, []);
    if (!g.on || !g.copy)
        return null;
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    if (now >= g.copy.to)
        return React.createElement(GoogleFoot, { google: g, view: brief ? "next" : "today" });
    const rows = calendarRows(g.copy.events, now, midnight.getTime()), head = rows[0];
    const from = head && head.gap ? 1 : 0; // the free stretch we are in is already the headline
    const whole = (eventsByDay(g.copy.events.filter(v => v.allDay))[isoDate(now)] || []);
    const line = !head ? "Nothing more today" : head.gap ? (head.e >= midnight.getTime() ? "Free for the rest of today" : `Free until ${clock24(head.e)} · ${fmtSpan(head.e - now)}`)
        : head.s <= now ? `${head.title} until ${clock24(head.e)}` : `${head.title} at ${clock24(head.s)}`;
    if (brief)
        return (React.createElement("div", { className: "gbrief" },
            React.createElement(Ico, { n: "calendar", s: 18 }),
            React.createElement("b", null, line),
            rows[1] && React.createElement("span", { className: "meta" },
                "then ",
                rows[1].gap ? "free " + fmtSpan(rows[1].e - rows[1].s) : rows[1].title)));
    return (React.createElement("section", { "aria-label": "Google Calendar", className: "gday" },
        React.createElement("div", { className: "panel agenda short" },
            React.createElement("strong", null, line),
            whole.map((v, k) => React.createElement("div", { key: "d" + k },
                React.createElement("span", null, "All day"),
                React.createElement("span", { title: v.title }, v.title))),
            rows.slice(from, from + 5).map((r, k) => (React.createElement("div", { key: k, className: r.gap ? "free" : r.s <= now ? "on" : undefined },
                React.createElement("span", null, r.s <= now ? "Now" : clock24(r.s)),
                React.createElement("span", { title: r.title }, r.gap ? "Free" : r.title),
                React.createElement("span", null, fmtSpan(r.e - r.s))))),
            React.createElement("button", { className: "link", onClick: onMore }, rows.length > from + 5 ? `+${rows.length - from - 5} more today` : "Open Calendar")),
        (g.err || g.busy || now - g.copy.at > 3600000) && React.createElement(GoogleFoot, { google: g, view: "today" })));
}
// Settings: connect, what goes which way, and off.
function GoogleSettings({ google: g, view }) {
    if (!GCal.configured() || window.AndroidWidget)
        return null;
    if (!g.on)
        return React.createElement(React.Fragment, null,
            React.createElement("h2", null, "Google Calendar"),
            React.createElement("div", { className: "callout" }, "Update the Windows app to connect Google Calendar: pull the repo, then close Cadence and open it again."));
    const out = !g.pushes ? "Off on this device"
        : g.live && !g.canWrite ? "Google's page was left without this permission. Disconnect, then connect again to give it."
            : !g.synced ? "Waits for OneDrive to sync first, so every device sends the same tasks"
                : !g.live ? "Goes out the next time you refresh" : g.sent ? "Up to date" : "Sending…";
    return (React.createElement(React.Fragment, null,
        React.createElement("h2", null, "Google Calendar"),
        React.createElement("div", { className: "panel form" }, !g.copy ? React.createElement(Choice, { icon: "calendar", title: g.busy ? "Waiting for Google…" : "Connect Google Calendar", disabled: g.busy, onClick: () => g.refresh(view), sub: "Shows your events here, and your dated tasks in a separate Google calendar named Cadence" }) : React.createElement(React.Fragment, null,
            React.createElement("div", { className: "frow" },
                React.createElement("span", null,
                    "Your events",
                    React.createElement("small", null, g.busy ? "Reading…" : "Read " + relTime(g.copy.at))),
                React.createElement("button", { className: "btn btn-ghost btn-sm", disabled: g.busy, onClick: () => g.refresh(view) }, "Refresh"),
                React.createElement("button", { className: "btn btn-red btn-sm", onClick: g.forget }, "Disconnect")),
            React.createElement(Field, { name: "Dated tasks in Google", hint: out },
                React.createElement("input", { type: "checkbox", role: "switch", className: "sw", checked: g.pushes, onChange: e => g.setPushes(e.target.checked) })))),
        g.err && React.createElement("div", { className: "note-line form late", role: "alert" }, g.err),
        g.copy && g.copy.missed.length > 0 && React.createElement("div", { className: "note-line form" },
            "Couldn't read: ",
            g.copy.missed.join(", "),
            "."),
        React.createElement("div", { className: "note-line form" }, "Your own calendars are only read, and that copy stays on this device. The Cadence calendar is one way: change a task here, not there. Google gives access for an hour at a time, then asks for a click on Refresh.")));
}
// ── PomoBar ───────────────────────────────────────────────────
// Owns its one-second clock so a running timer re-renders this strip, not the whole App. It floats in the
// dock like a player; in the desktop float (`compact`) it is a strip, and `big` fills whichever window it is in.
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
    const { phase } = pomo, stopped = phase === "idle" || phase === "rest", cfg = config || POMO_DEFAULTS;
    // vw/vh resolve against whichever window this renders in, so one size fits the main window and the float.
    const clockSize = stopped ? "min(13vw,30vh)" : "min(28vw,50vh)";
    const first = phase === "rest" ? pomoBreakMs(pomo.done, config, Date.now()) : 0;
    const el = (React.createElement("div", { role: "timer", ref: box, tabIndex: big ? -1 : undefined, onKeyDown: e => { if (big && e.key === "Escape") {
            e.stopPropagation();
            setBig(false);
        } }, className: "pomo " + (big ? "big" : compact ? "strip" : "bubble glass") + (phase === "rest" || phase === "break" ? " calm" : phase === "idle" ? " idle" : "") },
        React.createElement("b", { style: big ? { fontSize: clockSize } : undefined }, phase === "idle" ? "Break over" : phase === "rest" ? "Session done" : pomoClock(pomo.endsAt - Date.now())),
        React.createElement("span", { className: "what" }, phase === "break" ? "Break — step away" : pomo.title),
        React.createElement("div", { style: big ? undefined : { display: "contents" } },
            pomo.done > 0 && React.createElement("span", { className: "n", title: "Sessions finished in this run" },
                "\u00D7 ",
                pomo.done),
            phase === "work" && pomo.marks > 0 && React.createElement("span", { className: "n", title: "Thoughts captured during this session" },
                "\u2019 ",
                pomo.marks),
            notif !== "granted" && (React.createElement("button", { disabled: notif === "denied", onClick: () => { window.focus(); Pomo.arm(); }, className: "btn btn-ghost btn-sm", "aria-label": notif === "denied" ? "Notifications are blocked" : "Turn on notifications", title: notif === "denied" ? "Blocked: allow notifications for this site in the browser's settings" : "Get a notification when the timer ends. The prompt appears in the main window." },
                React.createElement(Ico, { n: "mute", s: 16 }),
                React.createElement("span", { className: big ? undefined : "wide-only" }, notif === "denied" ? "Blocked" : "Turn on"))),
            first > 0 && [first, ...[cfg.short, cfg.long].map(m => m * 60000).filter(ms => ms !== first)].map((ms, k) => React.createElement("button", { key: ms, onClick: () => onBreak(ms), className: "btn btn-sm " + (k ? "btn-ghost" : "btn-pri"), title: k ? "Take this break instead of the suggested one" : undefined }, k ? ms / 60000 + " min" : "Start " + ms / 60000 + " min break")),
            (phase === "break" || phase === "rest") && React.createElement("button", { onClick: onSkip, className: "btn btn-ghost btn-sm" }, "Skip"),
            phase === "idle" && React.createElement("button", { onClick: onNext, className: "btn btn-pri btn-sm" }, "Next"),
            React.createElement("button", { onClick: () => setBig(b => !b), title: big ? "Back to the small timer (Esc)" : "Enlarge the clock", "aria-label": big ? "Back to the small timer" : "Enlarge the clock", className: "ibtn" },
                React.createElement(Ico, { n: big ? "shrink" : "expand", s: compact && !big ? 14 : 18 })),
            React.createElement("button", { onClick: stop, title: "Stop (an unfinished session isn't counted)", "aria-label": "Stop timer", className: sure ? "btn btn-sm btn-red" : "ibtn" }, sure ? "Stop?" : React.createElement(Ico, { n: "x", s: compact && !big ? 14 : 20 }))),
        onCapture && phase === "work" && (!compact || big) && (React.createElement("input", { value: thought, onChange: e => setThought(e.target.value), onKeyDown: e => e.key === "Enter" && !e.nativeEvent.isComposing && fire(), placeholder: compact ? "A thought? Enter sends it to the Inbox" : "Something on your mind? It goes to the Inbox", "aria-label": "Capture to Inbox", className: "in" }))));
    return big ? ReactDOM.createPortal(el, document.body) : el; // a blurred parent would hold a fixed child inside it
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
    const special = renderView(tab, setTab);
    const card = tab === "inbox" && rows.length ? rows[rows.length - 1] : null; // oldest first, as in the main window
    const listed = card ? rows.slice(0, -1) : rows;
    const waitingInbox = (tab === "today" || tab === "next") && (items.inbox || []).length;
    return (React.createElement("div", { className: "float" },
        React.createElement("nav", null,
            NAV.filter(v => v !== "workout" && (v !== "chat" || Ai.enabled())).map(v => (React.createElement("button", { key: v, onClick: () => setTab(v), title: META[v].label, "aria-label": META[v].label, className: tab === v ? "on" : "" },
                React.createElement(Ico, { n: v, s: 17 }),
                count(v) > 0 && React.createElement("i", { className: v === "inbox" ? "in-i" : "" }, count(v))))),
            canUndo && React.createElement("button", { onClick: onUndo, title: "Undo", "aria-label": "Undo" },
                React.createElement(Ico, { n: "undo", s: 16 })),
            React.createElement("button", { onClick: onClose, title: "Back to the main window", "aria-label": "Back to the main window" },
                React.createElement(Ico, { n: "expand", s: 15 }))),
        pomoBar,
        updateReady && (React.createElement("div", { className: "f-cap", style: { alignItems: "center", fontSize: 12 } },
            React.createElement("span", { style: { flex: 1 } }, "A new version is ready."),
            React.createElement("button", { onClick: onReload, className: "link", style: { minHeight: 0, fontSize: 12 } }, "Refresh"))),
        tab !== "chat" && React.createElement("div", { className: "f-cap" },
            React.createElement("input", { autoFocus: true, "data-capture": "", value: text, onChange: e => setText(e.target.value), onKeyDown: e => e.key === "Enter" && !e.nativeEvent.isComposing && fire(), placeholder: "Capture a thought\u2026", "aria-label": "Capture to Inbox", className: "in" }),
            onStartPomo && React.createElement("button", { className: "ibtn", onClick: () => onStartPomo({ id: null, title: META[tab].label }), title: "Start a pomodoro on " + META[tab].label, "aria-label": "Start a pomodoro on " + META[tab].label },
                React.createElement(Ico, { n: "timer", s: 17 }))),
        special ? React.createElement("div", { className: "f-body f-pad" }, special) : React.createElement("div", { className: "f-body" },
            card && React.createElement(FloatProcess, { key: card.id, item: card, total: rows.length, inbox: inbox, onSorted: () => setTab("chat") }),
            !card && rows.length === 0 && React.createElement("div", { style: { textAlign: "center", padding: 12 } }, waitingInbox
                ? React.createElement("button", { onClick: () => setTab("inbox"), className: "link", style: { fontSize: 13 } },
                    (items.inbox || []).length,
                    " in the Inbox. Turn them into next actions")
                : React.createElement("span", { className: "meta" }, "Nothing here.")),
            listed.map(i => {
                const foc = i._list === "next" && i.focusDate === todayISO;
                const late = i.dueDate && i.dueDate < todayISO && i._list !== "done";
                const pname = pnameOf(i);
                return (React.createElement("div", { key: i.id, className: "f-row" },
                    (i._list === "next" || i._list === "waiting") && React.createElement("button", { onClick: () => onComplete(i._list, i), title: "Mark done", "aria-label": "Mark done: " + i.title, className: "tick" }),
                    React.createElement("button", { className: "t" + (late ? " late" : ""), onClick: () => onOpen(i._list), title: (pname ? pname + " · " : "") + i.title + " (open in the main window)" }, i.title),
                    i.dueDate && React.createElement("small", { className: late ? "late" : "" }, dueLabel(i.dueDate, i.dueTime)),
                    pomoTotal(i) > 0 && React.createElement("small", { title: "Pomodoros so far" },
                        "\u00D7",
                        pomoTotal(i)),
                    i._list === "next" && onStartPomo && React.createElement("button", { className: "ibtn", onClick: () => onStartPomo(i), title: "Start a pomodoro", "aria-label": "Start a pomodoro: " + i.title },
                        React.createElement(Ico, { n: "timer", s: 16 })),
                    i._list === "next" && React.createElement("button", { className: "ibtn star" + (foc ? " on" : ""), onClick: () => onToggleFocus(i.id), title: foc ? "Unfocus" : "Focus for today", "aria-label": (foc ? "Unfocus: " : "Focus for today: ") + i.title },
                        React.createElement(Ico, { n: "star", s: 16, fill: foc }))));
            }))));
}
// One inbox item at a time, oldest first. Enter makes it a next action, so a run of them goes
// quickly; what needs more than a title (project, waiting, dates) goes to the full dialog.
function FloatProcess({ item, total, inbox, onSorted }) {
    const [title, setTitle] = useState(item.title);
    const t = title.trim();
    const small = (label, tip, fn) => React.createElement("button", { onClick: fn, title: tip, className: "btn btn-ghost" }, label);
    return (React.createElement("div", { className: "f-card" },
        React.createElement("div", { className: "meta", style: { fontSize: 12, marginBottom: 4 } },
            total,
            " to sort \u00B7 what's the next physical action?"),
        React.createElement("div", { style: { display: "flex", gap: 4, marginBottom: 5 } },
            React.createElement("input", { autoFocus: true, value: title, onChange: e => setTitle(e.target.value), onFocus: e => e.target.select(), "aria-label": "Next action", onKeyDown: e => { if (e.key === "Enter" && t && !e.nativeEvent.isComposing)
                    inbox.next(item, t); }, className: "in in-sm", style: { flex: 1, minWidth: 0 } }),
            React.createElement("button", { onClick: () => inbox.next(item, t), disabled: !t, title: "Make it a next action (Enter)", "aria-label": "Make it a next action", className: "btn btn-pri" },
                React.createElement(Ico, { n: "check", s: 15 })),
            inbox.start && React.createElement("button", { onClick: () => inbox.start(item, t), disabled: !t, title: "Make it a next action and start a pomodoro on it", "aria-label": "Make it a next action and start a pomodoro", className: "btn btn-ghost" },
                React.createElement(Ico, { n: "timer", s: 15 }))),
        React.createElement("div", { className: "acts", style: { gap: 4 } },
            small("Done", "Took under two minutes: already done", () => inbox.to(item, "done", { doneAt: ts() })),
            small("Someday", undefined, () => inbox.to(item, "someday", {})),
            small("Reference", undefined, () => inbox.to(item, "reference", {})),
            small("Trash", undefined, () => inbox.trash(item)),
            small("More…", "Project, waiting for, dates (opens the main window)", () => inbox.more(item)),
            inbox.sort && small("Sort all", "The Agent proposes for the whole inbox; nothing changes until you approve", () => { inbox.sort(); onSorted(); }))));
}
// ── DayGrid ───────────────────────────────────────────────────
// One day of Google's events by the hour: what overlaps stands side by side, and a gap looks like one.
const HOUR_PX = 60;
function DayGrid({ iso, events }) {
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => { const id = setInterval(() => setNow(Date.now()), 60000); return () => clearInterval(id); }, []);
    const box = React.useRef(null);
    const from = new Date(iso + "T00:00").getTime(), next = new Date(from);
    next.setDate(next.getDate() + 1);
    const to = next.getTime(), H = 3600000, whole = events.filter(v => v.allDay), rows = dayLanes(events, from, to);
    // It opens at the day's first start. A night that began the day before doesn't stretch it back to midnight.
    const starts = rows.filter(r => r.v.s >= from).map(r => r.s), first = starts.length ? Math.min(...starts) : Math.min(...rows.map(r => r.e)) - H;
    const h0 = Math.max(0, Math.floor((first - from) / H)), h1 = Math.max(h0 + 1, Math.ceil((Math.max(...rows.map(r => r.e)) - from) / H));
    const at = ms => (ms - from) / H * HOUR_PX - h0 * HOUR_PX, nowAt = at(now), live = now >= from && now < to && nowAt >= 0 && nowAt <= (h1 - h0) * HOUR_PX;
    useEffect(() => { if (box.current && live)
        box.current.scrollTop = nowAt - 90; }, []);
    return (React.createElement("div", { className: "panel dg", ref: box },
        whole.length > 0 && React.createElement("div", { className: "dg-all" }, whole.map((v, k) => React.createElement("span", { key: k, title: v.title }, v.title))),
        rows.length > 0 && React.createElement("div", { className: "dg-in", style: { height: (h1 - h0) * HOUR_PX } },
            Array.from({ length: h1 - h0 + 1 }, (_, k) => React.createElement("small", { key: k, style: { top: k * HOUR_PX } },
                String((h0 + k) % 24).padStart(2, "0"),
                ":00")),
            rows.filter(r => r.e > from + h0 * H).map((r, k) => {
                const top = Math.max(0, at(r.s)), tall = Math.max(at(Math.max(r.e, r.s + SLOT_MIN)) - top, 15);
                const time = r.v.s < from ? "until " + clock24(r.v.e) : r.v.e > to ? "from " + clock24(r.v.s) : clock24(r.v.s) + "–" + clock24(r.v.e);
                return React.createElement("div", { key: k, title: r.v.title + ", " + time, className: "dg-e" + (tall < 42 ? " one" : "") + (r.cols > 1 ? " tight" : "") + (r.v.free ? " free" : "") + (r.v.e <= now ? " past" : r.v.s <= now ? " on" : ""), style: { top, height: tall - 2, left: `calc(50px + (100% - 50px) * ${r.col / r.cols})`, width: `calc((100% - 50px) / ${r.cols} - 3px)`, "--lines": Math.max(1, Math.floor((tall - 24) / 17)) } },
                    React.createElement("b", null, r.v.title),
                    React.createElement("span", null, time));
            }),
            live && React.createElement("i", { className: "dg-now", style: { top: nowAt } }))));
}
// ── CalendarView ──────────────────────────────────────────────
// A cross-list month grid of every dated item (next/waiting/projects/someday).
// Read-mostly: click a day to inspect its items; complete or jump to the source
// list from the day panel. Not a stored list — derives entirely from `items`.
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function CalendarView({ compact, google: g, items, pnameOf, onComplete, onGoto, onEdit }) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayISO = isoDate(today);
    const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
    const [selected, setSelected] = useState(todayISO);
    const dots = compact || isPhone(); // no room for words in a day this narrow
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
    const events = eventsByDay(g.on && g.copy ? g.copy.events : []); // Google's, shown after the tasks and never mixed into them
    const month = isoDate(cursor).slice(0, 8);
    const usual = routines(Object.fromEntries(Object.entries(events).filter(([d]) => d.startsWith(month))));
    const y = cursor.getFullYear(), mo = cursor.getMonth();
    const startDow = (new Date(y, mo, 1).getDay() + 6) % 7; // Monday-first
    const daysInMonth = new Date(y, mo + 1, 0).getDate();
    const cells = [...Array(startDow).fill(null), ...Array.from({ length: daysInMonth }, (_, d) => new Date(y, mo, d + 1))];
    while (cells.length % 7)
        cells.push(null);
    const stepMonth = n => setCursor(new Date(y, mo + n, 1));
    const goToday = () => { setCursor(new Date(today.getFullYear(), today.getMonth(), 1)); setSelected(todayISO); };
    const selItems = byDate[selected] || [], selEvents = events[selected] || [];
    const unread = g.on && g.copy && (new Date(y, mo + 1, 1) <= g.copy.from || new Date(y, mo, 1) >= g.copy.to);
    const mark = (i, iso) => i._kind === "start" ? "start" : iso < todayISO ? "od" : i._list; // a start day in the past isn't overdue
    return (React.createElement("div", { className: compact ? undefined : "cal-wrap" },
        React.createElement("div", { className: "panel cal" + (dots ? " small" : "") },
            React.createElement("div", { className: "tcal-h" },
                React.createElement("strong", null, cursor.toLocaleDateString("en-US", { month: "long", year: "numeric" })),
                React.createElement("span", null,
                    (selected !== todayISO || cursor.getMonth() !== today.getMonth() || y !== today.getFullYear()) && React.createElement("button", { onClick: goToday, className: "link" }, "Today"),
                    React.createElement("button", { onClick: () => stepMonth(-1), className: "ibtn", title: "Previous month", "aria-label": "Previous month" },
                        React.createElement(Ico, { n: "back" })),
                    React.createElement("button", { onClick: () => stepMonth(1), className: "ibtn", title: "Next month", "aria-label": "Next month" },
                        React.createElement(Ico, { n: "chev" })))),
            React.createElement("div", { className: "cal-g", style: { "--weeks": cells.length / 7 } },
                WEEKDAYS.map(w => React.createElement("small", { key: w }, w)),
                cells.map((d, idx) => {
                    if (!d)
                        return React.createElement("div", { key: idx });
                    const iso = isoDate(d), list = byDate[iso] || [], evs = events[iso] || [];
                    const own = evs.filter(v => !usual.has(habit(v))), room = Math.max(0, 3 - list.length), over = list.length + own.length - 3;
                    return (React.createElement("button", { key: idx, onClick: () => setSelected(iso), "aria-pressed": iso === selected, className: "cal-d" + (iso === todayISO ? " today" : "") + (iso === selected ? " on" : "") + (list.length + own.length < 3 ? " airy" : ""), "aria-label": d.toLocaleDateString("en-GB", { day: "numeric", month: "long" }) + (list.length ? `, ${list.length} item${list.length > 1 ? "s" : ""}` : "") + (evs.length ? `, ${evs.length} event${evs.length > 1 ? "s" : ""}` : "") },
                        React.createElement("b", null, d.getDate()),
                        !dots && evs.length > 0 && React.createElement("small", null,
                            evs.length,
                            " event",
                            evs.length > 1 ? "s" : ""),
                        dots ? React.createElement("span", { className: "dots" },
                            list.slice(0, 3).map(i => React.createElement("i", { key: i.id + i._kind, className: mark(i, iso) })),
                            room > 0 && own.length > 0 && React.createElement("i", { className: "g" }))
                            : list.slice(0, 3).map(i => (React.createElement("span", { key: i.id + i._kind, title: (i._kind === "start" ? "Starts: " : "") + i.title, className: mark(i, iso) === "od" ? "late" : "" },
                                React.createElement("i", { className: mark(i, iso) }),
                                React.createElement("em", null,
                                    i._kind !== "start" && i.dueTime ? i.dueTime + " " : "",
                                    i.title)))),
                        !dots && own.slice(0, room).map((v, k) => React.createElement("span", { key: "g" + k, title: v.title, className: v.allDay ? "g whole" : "g" },
                            React.createElement("i", { className: "g" }),
                            React.createElement("em", null,
                                v.allDay || isoDate(v.s) !== iso ? "" : clock24(v.s) + " ",
                                v.title))),
                        !dots && over > 0 && React.createElement("span", { className: "meta", style: { fontSize: 12 } },
                            "+",
                            over,
                            " more")));
                })),
            !compact && usual.size > 0 && React.createElement("div", { className: "meta cal-note" }, "Events that repeat on most days are left out here. Pick a day to see them all.")),
        React.createElement("section", { className: "cal-day" },
            React.createElement("h2", null,
                selected === todayISO ? "Today, " : "",
                new Date(selected + "T00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }).replace(",", "")),
            selItems.length === 0 ? React.createElement("div", { className: "note-line", style: { paddingTop: 0 } }, selEvents.length ? "No tasks." : "Nothing scheduled.") : (React.createElement("div", { className: "panel" }, selItems.map(i => {
                const isStart = i._kind === "start", bits = [isStart ? "Starts" : i.dueTime, META[i._list].label, pnameOf(i), i.context && i.context !== "@anywhere" && i.context, i.waitingFor && "from " + i.waitingFor].filter(Boolean);
                return (React.createElement("div", { key: i.id + i._kind, className: "row" },
                    i._list !== "projects" ? React.createElement("button", { className: "tick", onClick: () => onComplete(i._list, { ...i }), title: "Mark done", "aria-label": "Mark done: " + i.title })
                        : React.createElement("span", { className: "tick", style: { cursor: "default", color: "var(--accent)" } },
                            React.createElement(Ico, { n: "projects" })),
                    React.createElement("button", { className: "row-main", onClick: () => onEdit(i._list, i), title: "Edit" },
                        React.createElement("span", { className: "item-title" }, i.title),
                        React.createElement("span", { className: "meta" },
                            mark(i, selected) === "od" && React.createElement("span", { className: "late" }, "Overdue \u00B7 "),
                            bits.join(" · "))),
                    React.createElement("button", { className: "ibtn", onClick: () => onGoto(i._list), title: "Open " + META[i._list].label, "aria-label": "Open " + META[i._list].label },
                        React.createElement(Ico, { n: "open" }))));
            }))),
            selEvents.length > 0 && !compact && React.createElement(DayGrid, { key: selected, iso: selected, events: selEvents }),
            selEvents.length > 0 && compact && React.createElement(React.Fragment, null,
                React.createElement("h2", { style: { marginTop: 22 } }, "Google Calendar"),
                React.createElement("div", { className: "panel agenda" }, selEvents.map((v, k) => {
                    const from = isoDate(v.s) < selected ? "…" : clock24(v.s), to = isoDate(v.e - 1) > selected ? "…" : clock24(v.e);
                    return React.createElement("div", { key: k, className: !v.allDay && !v.free && v.s <= Date.now() && v.e > Date.now() ? "on" : undefined },
                        React.createElement("span", null, v.allDay ? "All day" : from + "–" + to),
                        React.createElement("span", { title: v.title }, v.title));
                }))),
            unread && React.createElement("div", { className: "note-line" },
                "Google Calendar is read from last month to ",
                GCAL_MONTHS,
                " months ahead."),
            g.on && (g.copy ? React.createElement(GoogleFoot, { google: g, view: "calendar" }) : React.createElement(React.Fragment, null,
                React.createElement("button", { className: "btn btn-ghost wide", style: { marginTop: 14 }, disabled: g.busy, onClick: () => g.refresh("calendar") },
                    React.createElement(Ico, { n: "calendar" }),
                    g.busy ? "Waiting for Google…" : "Show Google Calendar here"),
                g.err && React.createElement("div", { className: "note-line late", role: "alert" }, g.err))))));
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
        { name: "1. Get clear", key: "clear", steps: [
                { k: "collect", label: "Collect loose papers & materials", hint: "Round up stray notes, receipts, cards — drop them in your Inbox." },
                { k: "inbox", label: "Sort your Inbox to zero", hint: "Decide what each item is and where it belongs — don't put anything back.", goto: "inbox", count: inbox, danger: inbox > 0, note: inbox === 0 ? "empty" : null },
                { k: "mind", label: "Empty your head", hint: "Capture any uncaptured commitments, ideas, or open loops." },
            ] },
        { name: "2. Get current", key: "current", steps: [
                { k: "next", label: "Review Next", hint: "Tick off completed ones; is each still the real next step?", goto: "next", count: nextC },
                { k: "cal", label: "Review Calendar — past & upcoming", hint: "Check last week for loose ends, the week ahead for commitments.", goto: "calendar", count: overdue + upcoming, danger: overdue > 0, note: overdue > 0 ? `${overdue} overdue` : null },
                { k: "waiting", label: "Review Waiting", hint: "Anyone to follow up on or nudge?", goto: "waiting", count: waiting.length, note: staleWait > 0 ? `${staleWait} over a week old` : null },
                { k: "projects", label: "Review Projects", hint: "Every active project needs a defined next action.", goto: "projects", count: projects.length, danger: stalled.length > 0, note: stalled.length > 0 ? `${stalled.length} stalled` : null },
                { k: "someday", label: "Review Someday", hint: "Anything ready to activate? Anything to let go?", goto: "someday", count: someC },
            ] },
        { name: "3. Get creative", key: "creative", steps: [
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
        ? (daysSinceReview === 0 ? "Last reviewed today." : `Last reviewed ${daysSinceReview} day${daysSinceReview === 1 ? "" : "s"} ago.`)
        : "You haven't run a weekly review yet.";
    return (React.createElement("div", null,
        React.createElement("div", { className: "note-line", style: { padding: "0 16px 12px", fontSize: 15 } },
            React.createElement("span", { style: daysSinceReview >= 7 || daysSinceReview === null ? { color: "var(--now)" } : undefined }, lastTxt),
            " Walk through each step, then finish.",
            pomoWeek > 0 && ` ${pomoWeek} focused sessions in the last 7 days.`),
        React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, padding: "0 16px 18px" } },
            React.createElement("div", { className: "bar" },
                React.createElement("i", { className: pct === 100 ? "full" : "", style: { width: pct + "%" } })),
            React.createElement("div", { className: "meta" },
                completed,
                "/",
                allSteps.length,
                " steps")),
        ai && (ai.active ? (React.createElement(AiOpsReview, { ops: ai.ops, results: ai.results, notes: ai.notes, busy: ai.busy, error: ai.error, applyLabel: "Apply", onApply: ai.onApply, onRetry: () => ai.onRun(facts), onCancel: ai.onClose })) : (React.createElement("div", { className: "panel form" },
            React.createElement(Choice, { icon: "spark", title: "Coach me through this review", onClick: () => ai.onRun(facts), disabled: !ai.online, sub: ai.online ? "Reads your lists and says what needs attention. Nothing changes without your OK." : "Offline. Claude needs a connection." })))),
        React.createElement("div", { className: "phases" }, phases.map(ph => (React.createElement("section", { key: ph.name },
            React.createElement("h2", null, ph.name),
            obsFor(ph.key).map((o, k) => React.createElement("div", { key: "obs" + k, className: "callout info", style: { marginBottom: 8 } }, o.text)),
            React.createElement("div", { className: "panel" }, ph.steps.map(s => {
                const on = !!done[s.k];
                return (React.createElement("div", { key: s.k, className: "row" + (on ? " done" : "") },
                    React.createElement("button", { className: "tick" + (on ? " on" : ""), onClick: () => toggle(s.k), "aria-pressed": on, title: on ? "Mark not done" : "Mark done", "aria-label": (on ? "Mark not done: " : "Mark done: ") + s.label }, on && React.createElement(Ico, { n: "done", s: 24 })),
                    React.createElement("div", { className: "row-main" },
                        React.createElement("span", { className: "item-title" }, s.label),
                        React.createElement("span", { className: "meta" }, s.hint),
                        s.note && React.createElement("span", { className: "meta" + (s.danger ? " late" : "") }, s.note)),
                    s.goto && React.createElement("button", { onClick: () => onGoto(s.goto), title: "Open " + META[s.goto].label, "aria-label": "Open " + META[s.goto].label, className: "btn btn-ghost btn-sm", style: { alignSelf: "center" } },
                        s.count || 0,
                        React.createElement(Ico, { n: "chev", s: 14 }))));
            })))))),
        React.createElement("button", { onClick: finish, className: "btn wide " + (pct === 100 ? "btn-ok" : "btn-pri") }, pct === 100 ? "Finish weekly review" : "Finish anyway"),
        onSetReviewDay && React.createElement("div", { className: "panel form", style: { marginTop: 18 } },
            React.createElement(Pick, { name: "Review day", value: reviewDay, onChange: v => onSetReviewDay(Number(v)), options: WD.map((d, i) => [i, d]) })),
        React.createElement("div", { className: "note-line", style: { paddingTop: 0 } }, "You get a reminder from this day each week until the review is finished.")));
}
// ── CompleteModal ─────────────────────────────────────────────
function CompleteModal({ item, list, pname, ctxs, onConfirm, onClose }) {
    const [phase, setPhase] = useState(pname ? "decide" : "simple");
    const [nextTitle, setNextTitle] = useState("");
    const [nextCtx, setNextCtx] = useState(item.context || "@anywhere");
    const [nextDue, setNextDue] = useState("");
    const [waitingFor, setWaitingFor] = useState("");
    const addNext = () => { if (nextTitle.trim())
        onConfirm("next", { ...mk(nextTitle.trim()), projectId: item.projectId, context: nextCtx, dueDate: nextDue }); };
    const addWait = () => { if (waitingFor.trim())
        onConfirm("waiting", { waitingFor: waitingFor.trim() }); };
    const back = () => setPhase("decide");
    if (phase === "simple")
        return (React.createElement(Sheet, { half: true, title: "Mark as done?", onClose: onClose },
            React.createElement("div", { className: "quote" }, item.title),
            React.createElement("button", { onClick: () => onConfirm("later", null), className: "btn btn-pri wide" }, "Done")));
    if (phase === "decide")
        return (React.createElement(Sheet, { title: "Done. What's next?", onClose: onClose },
            React.createElement("div", { className: "quote", style: { fontSize: 17, paddingBottom: 14 } },
                item.title,
                React.createElement("span", { className: "meta", style: { fontWeight: 400 } }, pname)),
            React.createElement("div", { className: "panel" },
                React.createElement(Choice, { icon: "next", title: "Define the next action now", sub: "Keeps the project moving", onClick: () => setPhase("define") }),
                React.createElement(Choice, { icon: "waiting", tone: "now", title: "Waiting for someone", sub: "The next step is theirs", onClick: () => setPhase("waiting") }),
                React.createElement(Choice, { icon: "review", title: "Decide at the next weekly review", sub: "The project shows as stalled until then", onClick: () => onConfirm("later", null) }),
                React.createElement(Choice, { icon: "someday", tone: "off", title: "Move to Someday/Maybe", sub: "Its other next actions are parked with it", onClick: () => onConfirm("someday", null) }),
                React.createElement(Choice, { icon: "done", tone: "ok", title: "The project is complete", sub: "Close it: the outcome is achieved", onClick: () => onConfirm("close", null) }))));
    if (phase === "define")
        return (React.createElement(Sheet, { title: "Next action", onClose: onClose, onBack: back, action: React.createElement("button", { className: "gbtn pri", onClick: addNext, disabled: !nextTitle.trim() }, "Add") },
            React.createElement("div", { className: "panel form" },
                React.createElement("div", { className: "frow" },
                    React.createElement("input", { autoFocus: true, className: "in whole", value: nextTitle, onChange: e => setNextTitle(e.target.value), onKeyDown: e => { if (e.key === "Enter" && !e.nativeEvent.isComposing)
                            addNext(); }, placeholder: "e.g. G\u1ECDi \u0111i\u1EC7n cho anh S\u01A1n v\u1EC1 ti\u1EBFn \u0111\u1ED9", "aria-label": "Next action" })),
                React.createElement(Pick, { name: "Context", value: nextCtx, onChange: setNextCtx, options: ctxs }),
                React.createElement(DateFields, { due: nextDue, setDue: setNextDue })),
            React.createElement("div", { className: "note-line", style: { paddingTop: 0 } },
                "The very next physical, visible step for ",
                pname,
                ".")));
    return (React.createElement(Sheet, { title: "Waiting for", onClose: onClose, onBack: back, action: React.createElement("button", { className: "gbtn pri", onClick: addWait, disabled: !waitingFor.trim() }, "Add") },
        React.createElement("div", { className: "panel form" },
            React.createElement("div", { className: "frow" },
                React.createElement("input", { autoFocus: true, className: "in whole", value: waitingFor, onChange: e => setWaitingFor(e.target.value), onKeyDown: e => { if (e.key === "Enter" && !e.nativeEvent.isComposing)
                        addWait(); }, placeholder: "e.g. John's approval on the proposal", "aria-label": "What or who are you waiting for?" }))),
        React.createElement("div", { className: "note-line", style: { paddingTop: 0 } },
            "What or who ",
            pname,
            " needs before it can move.")));
}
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
    if (busy)
        return (React.createElement("div", { className: "callout info" },
            React.createElement("b", null,
                "Asking Claude\u2026 ",
                secs > 2 ? `${secs}s` : ""),
            secs > 20 && React.createElement("div", null, "Longer than usual. It gives up at 60s \u2014 check DevTools \u2192 Network \u2192 \u201Cmessages\u201D if this repeats."),
            onCancel && React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm", style: { marginTop: 8 } }, "Cancel")));
    if (error)
        return (React.createElement("div", { className: "callout red" },
            error,
            React.createElement("div", { className: "acts", style: { marginTop: 8 } },
                onRetry && React.createElement("button", { onClick: onRetry, className: "btn btn-pri btn-sm" }, "Try again"),
                onCancel && React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm" }, "Dismiss"))));
    if (!rows.length && !(notes || []).length)
        return null;
    return (React.createElement("div", { className: "callout info" },
        (notes || []).map((n, k) => React.createElement("div", { key: k, style: { marginBottom: 6 } }, n)),
        rows.map(r => {
            const op = (ops || [])[r.i] || {};
            return (React.createElement("label", { key: r.i, style: { display: "flex", gap: 10, alignItems: "flex-start", padding: "7px 0", cursor: r.ok ? "pointer" : "default", opacity: r.ok ? 1 : .6 } },
                React.createElement("input", { type: "checkbox", disabled: !r.ok, checked: r.ok && !off[r.i], onChange: () => setOff(o => ({ ...o, [r.i]: !o[r.i] })), style: { width: 20, height: 20, flexShrink: 0, accentColor: "var(--accent)" } }),
                React.createElement("span", { style: { flex: 1, minWidth: 0 } },
                    r.effect || op.op,
                    !r.ok && React.createElement("span", { className: "late" },
                        " \u2014 skipped: ",
                        AI_REASON[r.reason] || r.reason),
                    op.why && React.createElement("span", { className: "meta" }, op.why),
                    r.ok && r.clamped && r.clamped.length > 0 && React.createElement("span", { className: "meta", style: { color: "var(--now)" } },
                        "ignored: ",
                        r.clamped.join(", ")))));
        }),
        React.createElement("div", { className: "acts", style: { marginTop: 9 } },
            rows.length ? React.createElement("button", { onClick: () => onApply(chosen), disabled: !chosen.length, className: "btn btn-pri btn-sm", style: { flex: 1 } },
                applyLabel || "Apply",
                " ",
                chosen.length ? `${chosen.length} of ${rows.length}` : "")
                : onRetry && React.createElement("button", { onClick: onRetry, className: "btn btn-ghost btn-sm" }, "Ask again"),
            onCancel && React.createElement("button", { onClick: onCancel, className: "btn btn-ghost btn-sm" }, rows.length ? "Discard" : "Dismiss"))));
}
// A proposal that has nowhere to live inline (project breakdown) gets a sheet.
const AiModal = ({ title, subtitle, ai }) => (React.createElement(Sheet, { title: title, onClose: ai.onClose },
    subtitle && React.createElement("div", { className: "quote", style: { fontSize: 17, paddingBottom: 14 } }, subtitle),
    React.createElement(AiOpsReview, { ops: ai.ops, results: ai.results, notes: ai.notes, busy: ai.busy, error: ai.error, applyLabel: "Add", onApply: ai.onApply, onRetry: ai.onRun, onCancel: ai.onClose })));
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
    return (React.createElement("select", { value: value, onChange: e => onChange(e.target.value), className: "in in-sm", "aria-label": "Claude model", title: "Model for the agent and every AI task. Prices are USD per million tokens, in/out.", style: { width: "auto", maxWidth: "100%", fontSize: compact ? 12 : 14 } }, AI_MODELS.map(m => React.createElement("option", { key: m.id, value: m.id }, compact ? m.name : `${m.name} · $${m.price.input}/$${m.price.output}`))));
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
    // The two flex:1 blocks around the box hold it in the middle until the conversation starts.
    // The box stays at the same place in the tree, so moving down doesn't lose focus.
    return (React.createElement("div", { className: "chat" },
        React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6, flexWrap: "wrap", marginBottom: compact ? 4 : 10 } },
            React.createElement(ModelSelect, { compact: compact, value: model, onChange: onModel }),
            canAttach && React.createElement(React.Fragment, null,
                React.createElement("input", { ref: filePick, type: "file", multiple: true, onChange: onPick, style: { display: "none" } }),
                React.createElement("input", { ref: dirPick, type: "file", webkitdirectory: "", onChange: onPick, style: { display: "none" } }),
                React.createElement("button", { onClick: () => filePick.current.click(), className: "btn btn-ghost btn-sm", title: "Let the agent read files" },
                    React.createElement(Ico, { n: "clip", s: 16 }),
                    "Files"),
                React.createElement("button", { onClick: () => dirPick.current.click(), className: "btn btn-ghost btn-sm", title: "Let the agent read a folder. Hidden files are left out." },
                    React.createElement(Ico, { n: "reference", s: 16 }),
                    "Folder")),
            React.createElement("button", { onClick: () => setCtxText(ctxText === null ? (items.agentContext || "") : null), className: "btn btn-ghost btn-sm", title: "What it knows", "aria-label": "What it knows" },
                React.createElement(Ico, { n: "person", s: 16 }),
                !compact && "What it knows"),
            started && React.createElement("button", { onClick: agent.clear, disabled: busy, className: "btn btn-ghost btn-sm" }, "New chat")),
        ctxText !== null && (React.createElement("div", { style: { marginBottom: 10 } },
            React.createElement("textarea", { value: ctxText, onChange: e => setCtxText(e.target.value), rows: compact ? 3 : 5, className: "in", style: { resize: "vertical" }, placeholder: "Who you are, what matters now, how you want it to help. Follows you to all your devices.", "aria-label": "What the agent knows about you" }),
            React.createElement("div", { className: "acts", style: { marginTop: 6 } },
                React.createElement("button", { onClick: () => { onSaveContext(ctxText); setCtxText(null); }, className: "btn btn-pri btn-sm" }, "Save"),
                React.createElement("button", { onClick: () => setCtxText(null), className: "btn btn-ghost btn-sm" }, "Cancel")))),
        React.createElement("div", { style: { flex: 1, minHeight: 0, overflowY: "auto", marginBottom: compact ? 5 : 12, display: "flex", flexDirection: "column", justifyContent: started ? "flex-start" : "flex-end" } },
            !started && React.createElement("div", { style: { textAlign: "center", fontSize: compact ? 15 : 24, fontWeight: 700, letterSpacing: "-.3px" } }, "What should we look at?"),
            msgs.map((m, k) => React.createElement("div", { key: k, className: "say" + (m.role === "user" ? " me" : ""), style: compact ? { fontSize: 13, padding: "6px 11px", marginBottom: 5 } : undefined }, m.content)),
            busy && React.createElement("div", { className: "meta", style: { marginBottom: 8 } }, step ? `reading: ${step}…` : "thinking…"),
            error && React.createElement("div", { className: "callout red" }, error),
            proposal && (React.createElement(AiOpsReview, { ops: proposal.ops, results: results, applyLabel: "Approve", onApply: chosen => {
                    const res = onApply(proposal.ops.filter((_, i) => chosen.indexOf(i) >= 0), proposal.refs);
                    const done = ((res && res.results) || []).filter(r => r.ok).length;
                    agent.note(`[Approved and applied ${done} of ${proposal.ops.length}: ${chosen.map(i => i + 1).join(", ")}]`);
                    agent.setProposal(null);
                }, onCancel: () => { agent.note("[Discarded, nothing changed]"); agent.setProposal(null); } })),
            React.createElement("div", { ref: foot })),
        agent.attached.length > 0 && (React.createElement("div", { className: "meta", style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0, marginBottom: 6, fontSize: 13 } },
            React.createElement("div", { style: { flex: 1, minWidth: 0 } },
                agent.attached.length,
                " file",
                agent.attached.length === 1 ? "" : "s",
                ", ",
                attachSize(agent.attached.reduce((n, e) => n + e.size, 0)),
                ". The names and whatever it reads go to Anthropic."),
            React.createElement("button", { onClick: agent.detach, disabled: busy, className: "btn btn-ghost btn-sm" }, "Remove"))),
        React.createElement("div", { className: "agent-box glass" },
            React.createElement("textarea", { ref: input, autoFocus: !window.matchMedia("(pointer:coarse)").matches, rows: 1, value: draft, placeholder: canAttach ? "Ask, or tell it what to do… (paste a screenshot to show it)" : "Ask, or tell it what to do…", "aria-label": "Message to the agent", onChange: e => setDraft(e.target.value), onPaste: onPaste, onKeyDown: e => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    submit();
                } } }),
            busy
                ? React.createElement("button", { onClick: agent.stop, className: "gbtn", "aria-label": "Stop", style: { height: 38, minWidth: 38, padding: 0 } },
                    React.createElement(Ico, { n: "stop" }))
                : React.createElement("button", { onClick: submit, disabled: !draft.trim(), className: "gbtn pri", "aria-label": "Send", style: { height: 38, minWidth: 38, padding: 0 } },
                    React.createElement(Ico, { n: "send" }))),
        !started && (React.createElement("div", { className: "meta", style: { flex: 1, minHeight: 0, overflow: "hidden", paddingTop: 14, textAlign: "center", lineHeight: 1.7 } }, !compact && React.createElement(React.Fragment, null,
            "It reads your whole system and proposes changes. Nothing changes until you approve.",
            React.createElement("br", null),
            "Try: \u201Cwhat should I do in the next hour?\u201D \u00B7 \u201Cturn my inbox into next actions\u201D \u00B7 \u201Cwhich projects haven't moved?\u201D"))),
        cost > 0 && React.createElement("div", { className: "meta", style: { fontSize: 13, marginTop: compact ? 2 : 6, textAlign: "right" } },
            "\u2248 $",
            cost.toFixed(3),
            " this session")));
}
// ── PromoteModal — turn a single next action into a project ───
function PromoteModal({ item, onConfirm, onClose }) {
    const [outcome, setOutcome] = useState("");
    const can = outcome.trim();
    const confirm = () => { if (can)
        onConfirm(can); };
    return (React.createElement(Sheet, { title: "Make into a project", onClose: onClose, action: React.createElement("button", { className: "gbtn pri", onClick: confirm, disabled: !can }, "Create") },
        React.createElement("h2", null, "What does \u201Cdone\u201D look like?"),
        React.createElement("div", { className: "panel form" },
            React.createElement("div", { className: "frow" },
                React.createElement("input", { autoFocus: true, className: "in whole", value: outcome, onChange: e => setOutcome(e.target.value), onKeyDown: e => e.key === "Enter" && !e.nativeEvent.isComposing && confirm(), placeholder: "e.g. Bathroom leak fully fixed", "aria-label": "Project outcome" }))),
        React.createElement("div", { className: "note-line", style: { paddingTop: 0 } },
            "\u201C",
            item.title,
            "\u201D stays on as its first next action.")));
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
    return (React.createElement(Sheet, { title: "Edit " + (META[list]?.label || "item"), onClose: onClose, action: React.createElement("button", { className: "gbtn pri", onClick: confirm, disabled: !can }, "Save") },
        React.createElement("div", { className: "panel form" },
            React.createElement("div", { className: "frow" },
                React.createElement("input", { autoFocus: !window.matchMedia("(pointer:coarse)").matches, className: "in whole", style: { fontWeight: 600 }, "aria-label": list === "projects" ? "Project outcome" : "Title", value: title, onChange: e => setTitle(e.target.value), onKeyDown: e => e.key === "Enter" && !e.nativeEvent.isComposing && can && confirm() })),
            React.createElement("div", { className: "frow" },
                React.createElement("textarea", { className: "in whole", rows: list === "reference" ? 6 : 3, style: { resize: "vertical", borderRadius: 0 }, placeholder: "Note: details, links, what was agreed", "aria-label": "Note", value: note, onChange: e => setNote(e.target.value) }))),
        showWait && React.createElement("div", { className: "panel form" },
            React.createElement(Field, { name: "Waiting for whom?" },
                React.createElement("input", { className: "in", value: waitingFor, placeholder: "Person or source", onChange: e => setWaitingFor(e.target.value) }))),
        (showProj || showCtx) && React.createElement("div", { className: "panel form" },
            showProj && React.createElement(Pick, { name: "Project", none: "None", value: projectId, onChange: setProjectId, options: [...(projects || []).map(p => [p.id, p.title]),
                    ...(projectId && !(projects || []).some(p => String(p.id) === String(projectId)) ? [[projectId, "(current link)"]] : [])] }),
            showCtx && React.createElement(React.Fragment, null,
                React.createElement(Pick, { name: "Context", value: context, onChange: setContext, options: ctxs }),
                React.createElement(Pick, { name: "Energy", none: "Not set", value: energy, onChange: setEnergy, options: ENERGIES }),
                React.createElement(Pick, { name: "Time needed", none: "Not set", value: time, onChange: setTime, options: TIMES }))),
        showDue && React.createElement("div", { className: "panel form" },
            React.createElement(DateFields, { start: startDate, setStart: setStartDate, due: dueDate, setDue: setDueDate, time: dueTime, setTime: setDueTime }))));
}
// ── InboxFocus ────────────────────────────────────────────────
function InboxFocus({ item, total, rest, onProcess, onSkip, onPick, onEdit, onSort }) {
    return (React.createElement("div", null,
        React.createElement("div", { className: "panel", style: { padding: "22px 18px 18px", marginBottom: 26 } },
            React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" } },
                React.createElement("span", { className: "meta" },
                    total,
                    " to sort \u00B7 captured ",
                    fmtDate(item.created)),
                onEdit && React.createElement("button", { onClick: onEdit, title: "Fix the wording", "aria-label": "Edit this item", className: "ibtn" },
                    React.createElement(Ico, { n: "edit", s: 18 }))),
            React.createElement("div", { className: "quote", style: { textAlign: "left", fontSize: 22, padding: "10px 0 24px" } }, item.title),
            React.createElement("button", { onClick: onProcess, className: "btn btn-pri wide" }, "Sort this"),
            onSkip && React.createElement("button", { onClick: onSkip, className: "btn btn-ghost wide", style: { marginTop: 8 }, title: "It stays in the Inbox; the next one comes up" }, "Not now, show the next one")),
        onSort && React.createElement("div", { className: "panel", style: { marginBottom: 26 } },
            React.createElement(Choice, { icon: "spark", title: "Sort them all with the Agent", sub: "It proposes, you approve", onClick: onSort })),
        rest && rest.length > 0 && (React.createElement(Fold, { title: "Also in the Inbox", count: rest.length, start: rest.length < 8 }, rest.slice().reverse().map(i => React.createElement("button", { key: i.id, className: "row choice", onClick: () => onPick(i), title: "Bring this one up" },
            React.createElement("span", { className: "row-main item-title" }, i.title)))))));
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
    const [phase, setPhase] = useState("main"); // "main" | "next" | "project" | "waiting" | "doit"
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
    const back = () => setPhase("main");
    const open = (to, first) => { setNaTitle(first); setNaCtx("@anywhere"); setNaDue(""); setNaDueTime(""); setNaStart(""); setPhase(to); };
    const dates = React.createElement(DateFields, { start: naStart, setStart: setNaStart, due: naDue, setDue: setNaDue, time: naDueTime, setTime: setNaDueTime });
    if (phase === "doit") {
        const over = secsLeft === 0;
        return (React.createElement(Sheet, { half: true, title: "Do it now", onClose: back, onBack: back },
            React.createElement("div", { className: "quote", style: { paddingBottom: 6 } }, item.title),
            React.createElement("div", { role: "timer", style: { textAlign: "center", fontSize: 64, fontWeight: 700, letterSpacing: "-2px", color: over ? "var(--red)" : secsLeft <= 30 ? "var(--now)" : "var(--ink)", fontVariantNumeric: "tabular-nums" } },
                Math.floor(secsLeft / 60),
                ":",
                String(secsLeft % 60).padStart(2, "0")),
            React.createElement("div", { className: "meta", style: { textAlign: "center", marginBottom: 20 } }, over ? "Time's up. Did you finish?" : "Two minutes, then back to the Inbox"),
            React.createElement("button", { onClick: () => onMove("done", { doneAt: ts() }), className: "btn btn-pri wide", style: { marginBottom: 8 } }, "Done"),
            React.createElement("button", { onClick: back, className: "btn btn-ghost wide" }, "It takes longer. Defer it instead")));
    }
    if (phase === "next") {
        const can = naTitle.trim() && !datesClash(naStart, naDue);
        const proj = (projects || []).find(p => String(p.id) === naProj); // <option> values are strings, ids are numbers
        const confirm = () => { if (can)
            onMove("next", { title: naTitle.trim(), projectId: proj ? proj.id : "", context: naCtx, energy: naEnergy, time: naTime, dueDate: naDue, dueTime: naDue ? naDueTime : "", startDate: naStart }); };
        return (React.createElement(Sheet, { title: "Define the next action", onClose: onClose, onBack: back },
            React.createElement("div", { className: "panel form" },
                React.createElement("div", { className: "frow" },
                    React.createElement("input", { autoFocus: true, className: "in whole", value: naTitle, onChange: e => setNaTitle(e.target.value), onKeyDown: e => e.key === "Enter" && !e.nativeEvent.isComposing && can && confirm(), placeholder: "What is the very next physical action?", "aria-label": "Next action" }))),
            React.createElement("div", { className: "panel form" },
                (projects || []).length > 0 && React.createElement(Pick, { name: "Project", none: "None", value: naProj, onChange: setNaProj, options: projects.map(p => [p.id, p.title]) }),
                React.createElement(Pick, { name: "Context", value: naCtx, onChange: setNaCtx, options: ctxs }),
                React.createElement(Pick, { name: "Energy needed", none: "Not set", value: naEnergy, onChange: setNaEnergy, options: ENERGIES }),
                React.createElement(Pick, { name: "Time needed", none: "Not set", value: naTime, onChange: setNaTime, options: TIMES })),
            React.createElement("div", { className: "panel form" }, dates),
            React.createElement("button", { onClick: confirm, disabled: !can, className: "btn btn-pri wide" }, "Add to Next Actions")));
    }
    if (phase === "project") {
        const canConfirm = firstType === "next" ? naTitle.trim() && !datesClash(naStart, naDue) : waitTxt.trim();
        const confirm = () => {
            if (!canConfirm)
                return;
            const first = firstType === "next"
                ? { type: "next", title: naTitle.trim(), context: naCtx, dueDate: naDue, dueTime: naDue ? naDueTime : "", startDate: naStart }
                : { type: "waiting", waitingFor: waitTxt.trim() };
            onMoveAsProject({ title: kept, dueDate: due }, first);
        };
        return (React.createElement(Sheet, { title: "New project", onClose: onClose, onBack: back },
            React.createElement("h2", null, "What does done look like?"),
            React.createElement("div", { className: "panel form" },
                React.createElement("div", { className: "frow" },
                    React.createElement("input", { className: "in whole", value: title, onChange: e => setTitle(e.target.value), "aria-label": "Outcome" }))),
            React.createElement("h2", null, "What moves it first?"),
            React.createElement("div", { className: "seg", style: { marginBottom: 12 } }, [["next", "Next action"], ["waiting", "Waiting for"]].map(([v, t]) => React.createElement("button", { key: v, className: firstType === v ? "on" : "", "aria-pressed": firstType === v, onClick: () => setFirstType(v) }, t))),
            React.createElement("div", { className: "panel form" }, firstType === "next" ? React.createElement(React.Fragment, null,
                React.createElement("div", { className: "frow" },
                    React.createElement("input", { autoFocus: true, className: "in whole", value: naTitle, onChange: e => setNaTitle(e.target.value), onKeyDown: e => e.key === "Enter" && !e.nativeEvent.isComposing && confirm(), placeholder: "What is the very next physical action?", "aria-label": "First next action" })),
                React.createElement(Pick, { name: "Context", value: naCtx, onChange: setNaCtx, options: ctxs }),
                dates) : React.createElement("div", { className: "frow" },
                React.createElement("input", { autoFocus: true, className: "in whole", value: waitTxt, onChange: e => setWaitTxt(e.target.value), onKeyDown: e => e.key === "Enter" && !e.nativeEvent.isComposing && confirm(), placeholder: "Waiting for whom or what?", "aria-label": "Waiting for whom or what?" }))),
            React.createElement("button", { onClick: confirm, disabled: !canConfirm, className: "btn btn-pri wide" }, "Create project")));
    }
    if (phase === "waiting")
        return (React.createElement(Sheet, { title: "Waiting for", onClose: onClose, onBack: back },
            React.createElement("div", { className: "quote", style: { fontSize: 17, paddingBottom: 14 } }, kept),
            React.createElement("div", { className: "panel form" },
                React.createElement(Field, { name: "From whom" },
                    React.createElement("input", { autoFocus: true, className: "in", value: from, onChange: e => setFrom(e.target.value), placeholder: "Person or source" })),
                React.createElement(Field, { name: "Follow up by" },
                    React.createElement("input", { className: "in", type: "date", value: due, onChange: e => setDue(e.target.value) }))),
            React.createElement("button", { onClick: () => onMove("waiting", { title: kept, waitingFor: from.trim(), dueDate: due }), className: "btn btn-pri wide" }, "Add to Waiting")));
    return (React.createElement(Sheet, { title: "Clarify this item", onClose: onClose },
        React.createElement("div", { className: "panel form" },
            React.createElement("div", { className: "frow" },
                React.createElement("input", { className: "in whole", style: { fontWeight: 600 }, value: title, onChange: e => setTitle(e.target.value), "aria-label": "Wording", title: "Reword it here if the capture was rough" }))),
        ai && (ai.active ? (React.createElement(AiOpsReview, { ops: ai.ops, results: ai.results, notes: ai.notes, busy: ai.busy, error: ai.error, applyLabel: "Apply", onApply: ai.onApply, onRetry: ai.onRun, onCancel: ai.onClose })) : (React.createElement("div", { className: "panel form" },
            React.createElement(Choice, { icon: "spark", title: "Ask Claude to clarify this", onClick: ai.onRun, disabled: !ai.online, sub: ai.online ? "Suggests where it belongs. You approve before anything changes." : "Offline. Claude needs a connection." })))),
        React.createElement("h2", null, "It needs doing"),
        React.createElement("div", { className: "panel form" },
            React.createElement(Choice, { icon: "bolt", tone: "ok", title: "Do it now", sub: "Under two minutes, with a timer", onClick: () => setPhase("doit") }),
            React.createElement(Choice, { icon: "next", title: "Next Action", sub: "One step, and you do it", onClick: () => open("next", kept) }),
            React.createElement(Choice, { icon: "projects", title: "Project", sub: "It takes more than one step", onClick: () => open("project", "") }),
            React.createElement(Choice, { icon: "waiting", tone: "now", title: "Waiting For", sub: "Someone else does it", onClick: () => setPhase("waiting") })),
        React.createElement("h2", null, "Nothing to do"),
        React.createElement("div", { className: "panel" },
            React.createElement(Choice, { icon: "someday", tone: "off", title: "Someday/Maybe", sub: "Revisit when the time is right", onClick: () => onMove("someday", { title: kept }) }),
            React.createElement(Choice, { icon: "reference", tone: "off", title: "Reference", sub: "Keep it to look up later", onClick: () => onMove("reference", { title: kept }) }),
            React.createElement(Choice, { icon: "trash", tone: "red", title: "Trash", sub: "Not needed", onClick: onTrash }))));
}
// Each field saves when it is left, so half-typed numbers neither clamp nor sync.
function PomoSettings({ config, onChange }) {
    const [draft, setDraft] = useState({});
    const fields = [["work", "Pomodoro", "minutes"], ["short", "Short break", "minutes"], ["long", "Long break", "minutes"], ["every", "Long break after", "sessions"]];
    const save = k => {
        if (draft[k] == null)
            return;
        if (draft[k] !== "")
            onChange(pomoSettings({ ...config, [k]: draft[k] }));
        setDraft(d => ({ ...d, [k]: null }));
    };
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { className: "panel" },
            fields.map(([k, label, unit]) => (React.createElement(Field, { key: k, name: label },
                React.createElement("input", { type: "number", min: POMO_LIMITS[k][0], max: POMO_LIMITS[k][1], className: "in", style: { flex: "0 0 56px" }, "aria-label": label + ", " + unit, value: draft[k] != null ? draft[k] : config[k], onChange: e => setDraft({ ...draft, [k]: e.target.value }), onBlur: () => save(k), onKeyDown: e => { if (e.key === "Enter")
                        e.target.blur(); } }),
                React.createElement("span", { className: "meta", style: { flex: "0 0 62px" } }, unit)))),
            React.createElement(Field, { name: "No long break in office hours", hint: "Mon\u2013Fri 8:00\u201311:30, 13:00\u201317:00" },
                React.createElement("input", { type: "checkbox", role: "switch", className: "sw", checked: !!config.atWork, onChange: e => onChange(pomoSettings({ ...config, atWork: e.target.checked })) }))),
        React.createElement("div", { className: "note-line form" }, "Syncs to your other devices. A session already running keeps its length.")));
}
// Clear glass is the default; this device can have solid bars instead: easier to read, and lighter on a slow phone.
const SOLID_LS = "gtd_solid_v1";
const applySolid = () => document.documentElement.classList.toggle("solid", localStorage.getItem(SOLID_LS) === "1");
try {
    applySolid();
}
catch { }
function LookSettings() {
    const [solid, setSolid] = useState(() => document.documentElement.classList.contains("solid"));
    const set = on => { try {
        on ? localStorage.setItem(SOLID_LS, "1") : localStorage.removeItem(SOLID_LS);
    }
    catch { } applySolid(); setSolid(on); };
    return (React.createElement("div", { className: "panel form" },
        React.createElement(Field, { name: "Reduce transparency", hint: "Solid bars on this device: easier to read, and smoother on a slow phone" },
            React.createElement("input", { type: "checkbox", role: "switch", className: "sw", checked: solid, onChange: e => set(e.target.checked) }))));
}
// ── DataModal: cloud sync + offline export / import ──────────
function DataModal({ counts, archiveCount, pomoConfig, onPomoConfig, contexts, onAddContext, onDelContext, onExport, onImport, cloud, google, view, ai, onClose }) {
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
    const c = cloud || {};
    return (React.createElement(Sheet, { title: "Settings", onClose: onClose },
        React.createElement("h2", null, "Cloud sync"),
        !c.configured ? (React.createElement("div", { className: "callout" },
            "Not set up yet. Register a free Azure app, paste its ",
            React.createElement("strong", null, "client ID"),
            " into ",
            React.createElement("code", null, "MS_CLIENT_ID"),
            " in ",
            React.createElement("code", null, "adapters.js"),
            ", then reload. See the README \u2192 \u201CCloud sync (OneDrive)\u201D.")) : !c.account ? (React.createElement("div", { className: "panel form" },
            React.createElement(Choice, { icon: "cloud", title: "Connect OneDrive", sub: "Sign in with your Microsoft account. Syncs every device, no server.", onClick: c.onConnect }))) : (React.createElement("div", { className: "panel form" },
            React.createElement("div", { className: "frow" },
                React.createElement("span", null,
                    "OneDrive",
                    React.createElement("small", { style: { wordBreak: "break-all" } }, c.account.username || "Connected")),
                React.createElement("button", { onClick: c.onSyncNow, disabled: c.syncing, className: "btn btn-ghost btn-sm" }, c.syncing ? "Syncing…" : "Sync now")),
            React.createElement("div", { className: "frow" },
                React.createElement("span", null, c.syncing ? React.createElement("small", null, "Syncing\u2026")
                    : c.failed ? React.createElement("small", { className: "late" },
                        "The last sync failed",
                        c.lastSynced ? `, last good one ${relTime(c.lastSynced)}` : "",
                        ". If Sync now fails too, sign in again.")
                        : React.createElement("small", null, c.lastSynced ? `Last synced ${relTime(c.lastSynced)}` : "Not synced yet")),
                c.failed && !c.syncing && React.createElement("button", { onClick: c.onConnect, className: "btn btn-pri btn-sm" }, "Sign in again"),
                React.createElement("button", { onClick: c.onDisconnect, className: "btn btn-red btn-sm" }, "Disconnect")))),
        React.createElement(GoogleSettings, { google: google, view: view }),
        React.createElement("h2", null, "Look"),
        React.createElement(LookSettings, null),
        React.createElement("h2", null, "Pomodoro"),
        React.createElement(PomoSettings, { config: pomoConfig, onChange: onPomoConfig }),
        React.createElement("h2", null, "Contexts"),
        React.createElement("div", { className: "panel", style: { padding: "14px 16px" } },
            React.createElement("div", { className: "acts", style: { marginBottom: 12 } }, (contexts || []).map(c2 => (React.createElement("span", { key: c2, className: "chip", style: { display: "inline-flex", alignItems: "center", gap: 4, cursor: "default", paddingRight: c2 === "@anywhere" ? undefined : 4 } },
                c2,
                c2 !== "@anywhere" && React.createElement("button", { onClick: () => onDelContext(c2), title: `Remove ${c2}`, "aria-label": `Remove ${c2}`, className: "ibtn", style: { minWidth: 32, minHeight: 32 } },
                    React.createElement(Ico, { n: "x", s: 15 })))))),
            React.createElement("div", { style: { display: "flex", gap: 8 } },
                React.createElement("input", { className: "in", style: { flex: 1, minWidth: 0, background: "var(--fill)" }, value: newCtx, placeholder: "@new-context", "aria-label": "New context", onChange: e => setNewCtx(e.target.value), onKeyDown: e => e.key === "Enter" && fireAddCtx() }),
                React.createElement("button", { onClick: fireAddCtx, className: "btn btn-ghost" }, "Add"))),
        React.createElement("div", { className: "note-line form" }, "Contexts live in your data and sync everywhere. Removing one doesn't touch existing items."),
        React.createElement("h2", null, "Claude"),
        !a.hasKey ? (React.createElement(React.Fragment, null,
            React.createElement("div", { className: "panel", style: { padding: "14px 16px" } },
                React.createElement("div", { className: "meta", style: { marginBottom: 10 } }, "An Anthropic API key turns on Clarify, project breakdowns, the weekly review coach and the Agent. Without one the app works as it does now."),
                React.createElement("div", { style: { display: "flex", gap: 8 } },
                    React.createElement("input", { className: "in", style: { flex: 1, minWidth: 0, background: "var(--fill)" }, type: "password", value: key, "aria-label": "Anthropic API key", autoComplete: "off", spellCheck: false, placeholder: "sk-ant-\u2026", onChange: e => setKey(e.target.value), onKeyDown: e => e.key === "Enter" && saveKey() }),
                    React.createElement("button", { onClick: saveKey, className: "btn btn-ghost" }, "Save"))),
            keyWarn && React.createElement("div", { className: "note-line", style: { color: "var(--now)" } }, keyWarn),
            React.createElement("div", { className: "note-line form" }, "Get one at console.anthropic.com. Each device needs its own: the key is never synced."))) : (React.createElement("div", { className: "panel form" },
            React.createElement("div", { className: "frow" },
                React.createElement("span", null,
                    "Key saved",
                    React.createElement("small", { style: { wordBreak: "break-all" } }, a.masked)),
                React.createElement("button", { onClick: a.onTest, disabled: a.test === "…", className: "btn btn-ghost btn-sm" }, a.test === "…" ? "Testing…" : "Test key"),
                React.createElement("button", { onClick: a.onClear, className: "btn btn-red btn-sm" }, "Remove")),
            React.createElement("div", { className: "frow" },
                React.createElement("span", null,
                    "Model",
                    !a.online && React.createElement("small", null, "offline")),
                React.createElement(ModelSelect, { value: a.model, onChange: a.onModel })),
            a.test && a.test !== "…" && React.createElement("div", { className: "frow", role: "status" },
                React.createElement("span", { style: { color: a.test.ok ? "var(--ok)" : "var(--red)" } }, a.test.ok ? "The key works." : a.test.msg)))),
        React.createElement("div", { className: "callout" },
            "The key is stored unencrypted in this device's browser storage. It is never synced to OneDrive and never written into a backup file, but any script running on this page could read it. Use a key with a ",
            React.createElement("strong", null, "spend limit"),
            " set in the Anthropic Console, and revoke it if you lose the device."),
        React.createElement("h2", null, "Backup"),
        window.AndroidWidget ? (React.createElement("div", { className: "note-line form", style: { paddingTop: 0 } }, "Backup files can't be saved or opened inside the Android app. Use the desktop app or a browser; OneDrive already holds this phone's data.")) : (React.createElement(React.Fragment, null,
            React.createElement("div", { className: "panel" },
                React.createElement(Choice, { icon: "down2", title: "Save backup file", sub: "Downloads gtd-backup-\u2026.json (uses the share sheet on phones)", onClick: onExport }),
                React.createElement(Choice, { icon: "plus", tone: "ok", title: "Import and merge", sub: "Adds the file's items to this device. Nothing is duplicated.", onClick: () => onImport("merge") }),
                React.createElement(Choice, { icon: "review", tone: "red", title: "Import and replace", sub: "Discards what's here and loads the file exactly", onClick: () => onImport("replace") })),
            React.createElement("div", { className: "note-line form" },
                total,
                " item",
                total !== 1 ? "s" : "",
                " on this device",
                archiveCount ? `, and ${archiveCount} archived` : "",
                "."))),
        React.createElement(ApkLink, null),
        React.createElement(UpdateCheck, null)));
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
    return (React.createElement("div", { className: "form" },
        React.createElement("a", { className: "btn btn-ghost wide", href: "cadence.apk", download: true, style: { textDecoration: "none" } }, "Download the Android app"),
        React.createElement("div", { className: "note-line" }, "Adds the home-screen widget and alarms that ring with the screen off. Android will ask you to allow installs from this browser. The app starts empty: connect the same OneDrive there to bring your data over.")));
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
    return (React.createElement("div", { className: "panel" },
        React.createElement("div", { className: "frow" },
            React.createElement("span", null,
                "Cadence ",
                APP_VERSION,
                React.createElement("small", { role: "status" }, msg)),
            React.createElement("button", { onClick: check, disabled: msg === "Checking…", className: "btn btn-ghost btn-sm" }, "Check for updates"))));
}
// ── Misc ──────────────────────────────────────────────────────
function EmptyState({ list, ctx }) {
    const [title, sub] = {
        inbox: ["Inbox zero", "Everything's captured and sorted."],
        next: ["No next actions", "Sort your Inbox to find some."],
        projects: ["No projects yet", "Add outcomes that need more than one step."],
        waiting: ["Nothing waiting", "Track what you've handed to others."],
        someday: ["Nothing for someday", "Capture ideas to come back to."],
        reference: ["No reference material", "Keep things here that need no action."],
        done: ["Nothing completed yet", "Mark items done and they appear here."],
    }[list];
    return React.createElement("div", { className: "empty" },
        React.createElement(Ico, { n: list, s: 44 }),
        React.createElement("b", null, title),
        list === "next" && ctx !== "all" ? `No actions in ${ctx}.` : sub);
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App, null));
