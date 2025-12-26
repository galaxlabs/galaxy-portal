"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: 24 }}>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>Galaxy Portal</h1>

      <p>Welcome 👋</p>

      <ul>
        <li><Link href="/docs">Docs</Link></li>
        <li><Link href="/login">Login</Link></li>
      </ul>
    </main>
  );
}
