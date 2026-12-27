// Social Training Feed client. Plain script (no JSX), loaded after workout.js and before app.js.
// Talks to the Cadence API via Auth._req; GTD tasks, notes and calendar are never shared here.

// Rows come from other athletes, so drop anything malformed before rendering.
const feedClean = rows => (Array.isArray(rows) ? rows : []).filter(r => r && r.workout && Array.isArray(r.workout.ex) && r.workout.ex.length
  && r.workout.ex.every(e => e && typeof e.n === "string" && Array.isArray(e.sets) && e.sets.length && e.sets.every(Boolean)));

const Feed = {
  available() { return typeof Auth !== "undefined" && Auth.available(); },
  _emit() {
    if (typeof window !== "undefined" && window.dispatchEvent && typeof Event !== "undefined") {
      window.dispatchEvent(new Event("gtd:feed"));
    }
  },
  // Legacy hook kept as a safe no-op until app.jsx switches to explicit share-on-finish publishing.
  async push() {},

  // ── Athlete profiles ────────────────────────────────────────
  getProfile(handle) {
    return Auth._req("/api/profiles/" + encodeURIComponent(handle));
  },
  async upsertProfile({ handle, displayName, bio }) {
    const res = await Auth._req("/api/profiles/me", {
      method: "PUT",
      body: JSON.stringify({ handle, displayName, bio }),
    });
    if (res && res.profile) Auth.updateStoredProfile(res.profile);
    return res;
  },
  searchProfiles(q) {
    return Auth._req("/api/profiles/search?q=" + encodeURIComponent(q || ""));
  },

  // ── Follow graph ────────────────────────────────────────────
  follow(userId) {
    return Auth._req("/api/follows/" + encodeURIComponent(userId), { method: "POST" });
  },
  unfollow(userId) {
    return Auth._req("/api/follows/" + encodeURIComponent(userId), { method: "DELETE" });
  },
  listFollowing() {
    return Auth._req("/api/follows");
  },

  // ── Training posts & newsfeed ───────────────────────────────
  async publishWorkout({ clientItemId, title, caption, visibility, doneAt, durationMin, totalVolume, totalSets, prCount, workout, prs }) {
    const res = await Auth._req("/api/posts", {
      method: "POST",
      body: JSON.stringify({ clientItemId, title, caption, visibility, doneAt, durationMin, totalVolume, totalSets, prCount, workout, prs }),
    });
    this._emit();
    return res;
  },
  async updateVisibility(postId, visibility, caption) {
    const body = { visibility };
    if (caption !== undefined) body.caption = caption;
    const res = await Auth._req("/api/posts/" + encodeURIComponent(postId), {
      method: "PATCH",
      body: JSON.stringify(body),
    });
    this._emit();
    return res;
  },
  async deletePost(postId) {
    const res = await Auth._req("/api/posts/" + encodeURIComponent(postId), { method: "DELETE" });
    this._emit();
    return res;
  },
  listFeed({ tab = "following", limit = 30, before = "" } = {}) {
    const q = ["tab=" + encodeURIComponent(tab), "limit=" + encodeURIComponent(limit)];
    if (before) q.push("before=" + encodeURIComponent(before));
    return Auth._req("/api/feed?" + q.join("&"));
  },

  // ── Kudos & comments ────────────────────────────────────────
  toggleKudo(postId) {
    return Auth._req("/api/posts/" + encodeURIComponent(postId) + "/kudos", { method: "POST" });
  },
  listComments(postId) {
    return Auth._req("/api/posts/" + encodeURIComponent(postId) + "/comments");
  },
  addComment(postId, body) {
    return Auth._req("/api/posts/" + encodeURIComponent(postId) + "/comments", {
      method: "POST",
      body: JSON.stringify({ body }),
    });
  },
  deleteComment(commentId) {
    return Auth._req("/api/comments/" + encodeURIComponent(commentId), { method: "DELETE" });
  },
};

// Stub kept until Wave 2 replaces the inline Training feed section with the dedicated FeedView.
function FeedSection() { return null; }
