// Puts a version of Cadence live. This repo is the live app, so everything that may change it is here,
// and only the owner can change or start it. The source, its tests and its developers are in another repo.
//
//   node .github/publish.js release <folder> <source commit> [true]    the built site becomes the next version
//   node .github/publish.js back [version]                      an earlier version comes back (blank: the one before)
//   node .github/publish.js live                                waits until the live site is what this repo holds
//
// Versions only go up, since a device takes an update only when the number is new: going back to v62 from v63
// publishes v64 with v62's files. `release` and `back` commit; the workflow pushes. Plain Node, no dependencies.
const fs = require("fs"), path = require("path");
const { execFileSync } = require("child_process");

// All that may ever be on the site. The source's tools/build_site.js has the same list.
const FILES = [".nojekyll", "README.md", "adapters.js", "app.js", "core.js", "feed.js", "index.html", "manifest.webmanifest",
  "static/icons/icon-192.png", "static/icons/icon-512.png", "static/icons/icon-maskable-512.png", "static/icons/icon.svg", "sw.js", "workout.js"];
const CACHE = /const CACHE = "gtd-v(\d+)"/, APP = /const APP_VERSION = "[^"]*"/;
const SECRET = /-----BEGIN [A-Z ]*PRIVATE KEY|\bsk-[A-Za-z0-9_-]{20,}|\bgh[pousr]_[A-Za-z0-9]{30,}|\bgithub_pat_\w{30,}|\bAKIA[0-9A-Z]{16}\b|\bAIza[0-9A-Za-z_-]{35}|\bGOCSPX-[A-Za-z0-9_-]{20,}|\bya29\.[A-Za-z0-9_-]{20,}|\bsb_secret_\w{10,}/;
const EMAIL = /[\w.+-]+@(?!(?:[\w-]+\.)*(?:example\.(?:com|org|net)|calendar\.google\.com)\b)(?:[\w-]+\.)+(?:com|vn|net|org|edu|au|io|me)\b/i;

const git = (...a) => execFileSync("git", a, { maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "inherit"] });
const say = s => { console.log(s); if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, s + "\n\n"); };
const versionOf = site => { const m = site.get("sw.js")?.toString().match(CACHE); if (!m) throw new Error("No version in sw.js."); return +m[1]; };

const walk = (dir, base = dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? walk(p, base) : [path.relative(base, p).split(path.sep).join("/")];
});
const fromFolder = dir => new Map(walk(dir).map(f => [f, fs.readFileSync(path.join(dir, f))]));
const fromCommit = c => { const there = git("ls-tree", "-r", "--name-only", c).toString().split("\n"); return new Map(FILES.filter(f => there.includes(f)).map(f => [f, git("show", `${c}:${f}`)])); };
// The same files with the version taken out or put in, so that two builds can be compared.
const stamp = (site, n) => {
  const out = new Map(site);
  for (const [f, re, v] of [["sw.js", /const CACHE = "gtd-[^"]*"/, `const CACHE = "gtd-v${n}"`], ["app.js", APP, `const APP_VERSION = "v${n}"`]]) {
    const text = out.get(f)?.toString() ?? "";
    if (!re.test(text)) throw new Error(`No version line in ${f}.`);
    out.set(f, Buffer.from(text.replace(re, v)));
  }
  return out;
};
const same = (a, b) => { const x = stamp(a, 0), y = stamp(b, 0); return x.size === y.size && [...x].every(([f, buf]) => y.get(f)?.equals(buf)); };

function check(site) {
  const extra = [...site.keys()].filter(f => !FILES.includes(f)), missing = FILES.filter(f => !site.has(f));
  if (extra.length) throw new Error(`Not on the list of files that may go live: ${extra.join(", ")}. If the app needs it, add it to FILES in .github/publish.js.`);
  if (missing.length) throw new Error("Missing from the build: " + missing.join(", "));
  const stray = git("ls-files").toString().trim().split("\n").filter(f => !FILES.includes(f) && !f.startsWith(".github/") && f !== "cadence.apk");
  if (stray.length) throw new Error("This repo holds files that don't belong on the live site: " + stray.join(", "));
  for (const [f, buf] of site) if (!f.endsWith(".png")) {
    if (SECRET.test(buf)) throw new Error(`${f} holds what looks like a key. Nothing was published.`);
    if (EMAIL.test(buf)) throw new Error(`${f} holds an email address. Nothing was published.`);
  }
  for (const [tag] of site.get("index.html").toString().matchAll(/<script\b[^>]*\bsrc\s*=\s*["']?(?:https?:)?\/\/[^>]*>/gi))
    if (!/src="https:\/\/unpkg\.com\/[^"]*@\d+\.\d+\.\d+\/[^"]*"/.test(tag) || !/integrity="sha384-/.test(tag)) throw new Error("index.html loads a script from elsewhere that isn't pinned to one exact file.");
}
function commit(site, n, message) {
  FILES.forEach(f => fs.rmSync(f, { force: true }));
  for (const [f, buf] of stamp(site, n)) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, buf); }
  git("add", "-A", "--", ...FILES.filter(f => site.has(f) || git("ls-files", f).length));
  git("-c", "user.name=Cadence release", "-c", "user.email=41898282+github-actions[bot]@users.noreply.github.com", "commit", "-q", "-m", message);
}

// The versions taken back since the last release, newest first. Empty when the live version is a release.
const TAKEN_BACK = /^Taken-back: ([0-9a-f]{40})$/m;
function takenBack() {
  const out = [];
  for (let c = "HEAD"; ; c += "^") {
    const m = git("log", "-1", "--format=%B", c).toString().match(TAKEN_BACK);
    if (!m) return out;
    out.push(fromCommit(m[1]));
  }
}
function release(dir, source, undone) {
  const site = fromFolder(dir), now = fromCommit("HEAD"), n = versionOf(now), taken = takenBack();
  check(site);
  if (same(site, now)) return say(`Nothing to publish: v${n} already is this build.`);
  const bad = taken.find(t => same(site, t));
  if (bad) throw new Error(`This is the build that was taken back (v${versionOf(bad)}). Undo or fix the change in the source first.`);
  if (taken.length && undone !== "true") throw new Error(`v${versionOf(taken[taken.length - 1])} was taken back. Undo or fix that change in the source, then release again with "The change that was taken back is undone" ticked.`);
  commit(site, n + 1, `v${n + 1}, from source ${String(source).slice(0, 7)}`);
  say(`v${n + 1} goes live, replacing v${n}. Built from source commit ${String(source).slice(0, 7)}.`);
}
function back(want) {
  const n = versionOf(fromCommit("HEAD")), target = want ? +String(want).replace(/^v/i, "") : 0;
  if (want && !(target > 0 && target <= n)) throw new Error(`Give a version up to the live v${n}.`);
  const passed = [fromCommit("HEAD"), ...takenBack()];   // blank steps further back each time, never to one already left
  for (const c of git("log", "--first-parent", "--format=%H", "--", "sw.js").toString().trim().split("\n")) {
    let site, v; try { site = fromCommit(c); v = versionOf(site); } catch { continue; }
    if (want ? v !== target : v >= n || passed.some(p => same(site, p))) continue;
    if (v === n) { commit(site, n + 1, `v${n + 1}: v${n} again`); return say(`v${n + 1} goes live, the same as v${n}.`); }   // to publish it once more
    commit(site, n + 1, `v${n + 1}: back to v${v}\n\nTaken-back: ${git("rev-parse", "HEAD").toString().trim()}`);
    return say(`v${n + 1} goes live with the files of v${v}, replacing v${n}. Now undo the change in the source, or it comes back with a later release.`);
  }
  throw new Error(want ? `No v${target} in this repo's history.` : "No earlier version found.");
}

async function live() {
  const [owner, repo] = process.env.GITHUB_REPOSITORY.split("/"), url = `https://${owner.toLowerCase()}.github.io/${repo}/`;
  const site = fromCommit("HEAD"), n = versionOf(site), until = Date.now() + 15 * 60e3;
  site.delete(".nojekyll"); site.delete("README.md");
  for (let wrong = "no answer"; ; await new Promise(r => setTimeout(r, 10e3))) {
    try {
      wrong = "";
      for (const [f, buf] of site) {
        const r = await fetch(url + f, { cache: "no-store" });
        if (!r.ok || !Buffer.from(await r.arrayBuffer()).equals(buf)) { wrong = f; break; }
      }
    } catch (e) { wrong = e.message; }
    if (!wrong) return say(`Checked: ${url} serves v${n}, every file as published.`);
    if (Date.now() > until) throw new Error(`After 15 minutes the live site still isn't v${n} (${wrong}). See the "pages build and deployment" run.`);
  }
}

const [cmd, ...args] = process.argv.slice(2), run = { release, back, live }[cmd];
if (!run) { console.error("release <folder> <commit> [true] | back [version] | live"); process.exit(1); }
Promise.resolve().then(() => run(...args)).catch(e => { console.error(e.message); if (process.env.GITHUB_ACTIONS) console.log("::error::" + e.message); process.exit(1); });
