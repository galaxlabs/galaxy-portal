const FRAPPE_BASE_URL = process.env.NEXT_PUBLIC_FRAPPE_BASE_URL; // e.g. https://galaxylabs.online

function cleanHeaders(headers) {
  // Node fetch often auto-decompresses but headers may still include content-encoding/length
  const h = new Headers(headers);
  h.delete("content-encoding");
  h.delete("content-length");
  h.delete("transfer-encoding");
  return h;
}

async function proxy(req, ctx) {
  // Next 15+ can give params as a Promise (your error)
  const p = await ctx.params;
  const parts = p?.path || [];
  const path = Array.isArray(parts) ? parts.join("/") : String(parts || "");
  const target = new URL(`${FRAPPE_BASE_URL}/${path}`);

  // Copy query string
  const reqUrl = new URL(req.url);
  reqUrl.searchParams.forEach((v, k) => target.searchParams.set(k, v));

  // Forward method + headers (keep cookies!)
  const headers = new Headers(req.headers);
  headers.set("host", new URL(FRAPPE_BASE_URL).host);

  // Body only for non-GET/HEAD
  const method = req.method || "GET";
  const body = method === "GET" || method === "HEAD" ? undefined : await req.arrayBuffer();

  const r = await fetch(target, {
    method,
    headers,
    body,
    redirect: "manual",
  });

  // Build response
  const outHeaders = cleanHeaders(r.headers);

  // Important: forward set-cookie so login works through proxy
  const setCookie = r.headers.get("set-cookie");
  if (setCookie) outHeaders.set("set-cookie", setCookie);

  const buf = await r.arrayBuffer();
  return new Response(buf, { status: r.status, headers: outHeaders });
}

export async function GET(req, ctx) { return proxy(req, ctx); }
export async function POST(req, ctx) { return proxy(req, ctx); }
export async function PUT(req, ctx) { return proxy(req, ctx); }
export async function PATCH(req, ctx) { return proxy(req, ctx); }
export async function DELETE(req, ctx) { return proxy(req, ctx); }

// import { NextResponse } from "next/server";

// const FRAPPE_BASE_URL = process.env.FRAPPE_BASE_URL;
// const FRAPPE_SITE = process.env.FRAPPE_SITE;

// async function proxy(req, ctx) {
//   if (!FRAPPE_BASE_URL) {
//     return NextResponse.json({ error: "FRAPPE_BASE_URL not set" }, { status: 500 });
//   }

//   // Next.js may provide params as a Promise in some versions
//   const p = ctx?.params ? await ctx.params : {};
//   const path = ((p?.path) || []).join("/");

//   const target = new URL(`${FRAPPE_BASE_URL}/${path}`);

//   // Copy query string
//   const inUrl = new URL(req.url);
//   inUrl.searchParams.forEach((v, k) => target.searchParams.set(k, v));

//   // Forward headers (avoid gzip/br mismatch)
//   const headers = new Headers(req.headers);
//   headers.delete("accept-encoding");

//   // Multi-tenant routing
//   if (FRAPPE_SITE) headers.set("X-Frappe-Site-Name", FRAPPE_SITE);

//   // Keep host correct
//   headers.set("Host", new URL(FRAPPE_BASE_URL).host);

//   const body = ["GET", "HEAD"].includes(req.method) ? undefined : await req.arrayBuffer();

//   const res = await fetch(target.toString(), {
//     method: req.method,
//     headers,
//     body,
//     redirect: "manual",
//   });

//   const buf = await res.arrayBuffer();

//   // Strip encoding headers because we are returning raw bytes
//   const outHeaders = new Headers(res.headers);
//   outHeaders.delete("content-encoding");
//   outHeaders.delete("content-length");

//   return new NextResponse(buf, { status: res.status, headers: outHeaders });
// }

// export async function GET(req, ctx) { return proxy(req, ctx); }
// export async function POST(req, ctx) { return proxy(req, ctx); }
// export async function PUT(req, ctx) { return proxy(req, ctx); }
// export async function PATCH(req, ctx) { return proxy(req, ctx); }
// export async function DELETE(req, ctx) { return proxy(req, ctx); }
