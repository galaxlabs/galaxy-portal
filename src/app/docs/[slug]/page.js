"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { frappeMethod, frappeFetch } from "@/lib/frappe";
import MarkdownRenderer from "@/components/MarkdownRenderer";

export default function DocDetail() {
  const { slug } = useParams();
  const [doc, setDoc] = useState(null);
  const [me, setMe] = useState(null);
  const [err, setErr] = useState("");

  const [comment, setComment] = useState("");
  const [proposed, setProposed] = useState("");

  useEffect(() => {
    frappeMethod("frappe_galaxy.api.get_content_by_slug", { slug })
      .then((r) => setDoc(r.message || r))
      .catch((e) => setErr(e?.message || "Not found"));

    // session (optional)
    frappeFetch("/api/me").then(setMe).catch(() => setMe(null));
  }, [slug]);

  async function submitComment() {
    if (!doc?.name) return;
    setErr("");
    try {
      await frappeMethod("frappe_galaxy.api.create_contribution", {
        content: doc.name,
        contribution_type: "Comment",
        comment_text: comment,
      });
      setComment("");
      alert("Comment submitted for review ✅");
    } catch (e) {
      setErr(e?.message || "Failed");
    }
  }

  async function submitEdit() {
    if (!doc?.name) return;
    setErr("");
    try {
      await frappeMethod("frappe_galaxy.api.create_contribution", {
        content: doc.name,
        contribution_type: "Suggest Edit",
        proposed_md: proposed,
      });
      setProposed("");
      alert("Edit suggestion submitted for review ✅");
    } catch (e) {
      setErr(e?.message || "Failed");
    }
  }

  if (err && !doc) {
    return <div style={{ padding: 20, color: "crimson" }}>{err}</div>;
  }

  if (!doc) return <div style={{ padding: 20 }}>Loading...</div>;

  const loggedIn = me?.message && me.message !== "Guest";

  return (
    <div style={{ maxWidth: 900, margin: "30px auto", padding: 16 }}>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>{doc.title}</h1>
      {doc.summary ? <p style={{ opacity: 0.8 }}>{doc.summary}</p> : null}

      <div style={{ marginTop: 16, padding: 14, border: "1px solid #333", borderRadius: 10 }}>
        <MarkdownRenderer content={doc.body_md || ""} />
      </div>

      <div style={{ marginTop: 20 }}>
        <div style={{ fontWeight: 800, marginBottom: 8 }}>Contribute</div>

        {!loggedIn ? (
          <div style={{ opacity: 0.8 }}>Login to comment or suggest edits.</div>
        ) : (
          <>
            <div style={{ marginTop: 10 }}>
              <div style={{ fontWeight: 700 }}>Comment</div>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
                style={{ width: "100%", padding: 10, marginTop: 8 }}
              />
              <button onClick={submitComment} style={{ marginTop: 8, padding: 10 }}>
                Submit Comment
              </button>
            </div>

            <div style={{ marginTop: 16 }}>
              <div style={{ fontWeight: 700 }}>Suggest Edit (Markdown)</div>
              <textarea
                value={proposed}
                onChange={(e) => setProposed(e.target.value)}
                rows={10}
                style={{ width: "100%", padding: 10, marginTop: 8 }}
                placeholder="Paste improved markdown here..."
              />
              <button onClick={submitEdit} style={{ marginTop: 8, padding: 10 }}>
                Submit Edit Suggestion
              </button>
            </div>
          </>
        )}

        {err ? <div style={{ color: "crimson", marginTop: 10 }}>{err}</div> : null}
      </div>
    </div>
  );
}
