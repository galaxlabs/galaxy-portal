"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { frappeMethod } from "@/lib/frappe";

export default function DocsPage() {
  const [items, setItems] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    frappeMethod("frappe_galaxy.api.list_content", { content_type: "Doc", limit: 50, start: 0 })
      .then((r) => setItems(r.message?.items || r.items || []))
      .catch((e) => setErr(e?.message || "Failed to load"));
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: "30px auto", padding: 16 }}>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>Docs</h1>
      {err ? <div style={{ color: "crimson" }}>{err}</div> : null}

      <div style={{ marginTop: 16, display: "grid", gap: 12 }}>
        {items.map((d) => (
          <Link
            key={d.name}
            href={`/docs/${d.slug}`}
            style={{ padding: 12, border: "1px solid #333", borderRadius: 10, display: "block" }}
          >
            <div style={{ fontWeight: 700 }}>{d.title}</div>
            {d.summary ? <div style={{ opacity: 0.8, marginTop: 6 }}>{d.summary}</div> : null}
          </Link>
        ))}
      </div>
    </div>
  );
}
