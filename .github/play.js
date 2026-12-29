// Sends a signed bundle to the internal testing track of Google Play.
//
//   node .github/play.js <bundle.aab>
//
// No key is stored for this: GitHub vouches for this run, and Google gives it a pass that lasts ten minutes (.github/play_identity.sh
// sets that up). Needs ACCOUNT and PROVIDER in the environment. Plain Node, no dependencies.
const fs = require("fs");
const PACKAGE = "com.haianh.gtd";
const { ACCOUNT, PROVIDER, ACTIONS_ID_TOKEN_REQUEST_URL, ACTIONS_ID_TOKEN_REQUEST_TOKEN } = process.env;

const say = s => { console.log(s); if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, s + "\n\n"); };

async function call(what, url, { json, ...o } = {}) {
  const r = await fetch(url, json ? { ...o, method: o.method || "POST", body: JSON.stringify(json), headers: { ...o.headers, "Content-Type": "application/json" } } : o);
  const text = await r.text();
  if (!r.ok) {
    let why = text; try { const e = JSON.parse(text); why = e.error_description || e.error.message || text; } catch {}
    throw Object.assign(new Error(`${what}: ${r.status} ${String(why).slice(0, 400)}`), { why: String(why) });
  }
  return text ? JSON.parse(text) : {};
}

async function pass() {
  const id = await call("GitHub's word for this run", `${ACTIONS_ID_TOKEN_REQUEST_URL}&audience=${encodeURIComponent("https://iam.googleapis.com/" + PROVIDER)}`,
    { headers: { Authorization: `Bearer ${ACTIONS_ID_TOKEN_REQUEST_TOKEN}` } });
  const sts = await call("Google's check of this run", "https://sts.googleapis.com/v1/token", { json: {
    grantType: "urn:ietf:params:oauth:grant-type:token-exchange", audience: "//iam.googleapis.com/" + PROVIDER,
    scope: "https://www.googleapis.com/auth/cloud-platform", requestedTokenType: "urn:ietf:params:oauth:token-type:access_token",
    subjectTokenType: "urn:ietf:params:oauth:token-type:jwt", subjectToken: id.value } });
  const t = await call("The pass for Google Play", `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${ACCOUNT}:generateAccessToken`,
    { headers: { Authorization: `Bearer ${sts.access_token}` }, json: { scope: ["https://www.googleapis.com/auth/androidpublisher"], lifetime: "600s" } });
  return { Authorization: `Bearer ${t.accessToken}` };
}

// One edit: open, upload, put on the track, commit. Nothing changes on Google Play before the commit.
async function send(headers, file, status) {
  const app = `androidpublisher/v3/applications/${PACKAGE}/edits`, api = `https://androidpublisher.googleapis.com/${app}`;
  const { id } = await call("Opening an edit", api, { headers, json: {} });
  const { versionCode } = await call("Uploading the bundle", `https://androidpublisher.googleapis.com/upload/${app}/${id}/bundles?uploadType=media`,
    { method: "POST", headers: { ...headers, "Content-Type": "application/octet-stream" }, body: fs.readFileSync(file) });
  await call("Internal testing", `${api}/${id}/tracks/internal`, { method: "PUT", headers, json: { track: "internal", releases: [{ versionCodes: [String(versionCode)], status }] } });
  await call("Committing", `${api}/${id}:commit`, { method: "POST", headers });
  return versionCode;
}

(async () => {
  const file = process.argv[2];
  if (!file || !ACCOUNT || !PROVIDER) throw new Error("Google Play isn't set up yet. See DEVELOPING.md in the source, 'Google Play'.");
  const headers = await pass();
  try { say(`Version ${await send(headers, file, "completed")} is on internal testing. Phones take it by themselves within a day or so.`); }
  catch (e) {
    // until the first release has been started by hand, Google Play takes drafts only
    if (!/draft app/i.test(e.why || "")) throw e;
    say(`Version ${await send(headers, file, "draft")} is on internal testing as a draft. Start it by hand this once: Play Console > Cadence > Internal testing > the draft > Start rollout.`);
  }
})().catch(e => { console.error(e.message); if (process.env.GITHUB_ACTIONS) console.log("::error::" + e.message.replace(/\n/g, " ")); process.exit(1); });
