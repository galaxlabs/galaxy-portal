"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ padding: 12, borderBottom: "1px solid #333" }}>
      <Link href="/" style={{ marginRight: 12 }}>Home</Link>
      <Link href="/docs" style={{ marginRight: 12 }}>Docs</Link>
      <Link href="/login">Login</Link>
    </nav>
  );
}
