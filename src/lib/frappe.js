export async function frappeFetch(path, options = {}) {
  const url = path.startsWith("/api/") ? path : `/api/frappe${path}`;

  const res = await fetch(url, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.headers || {}),
    },
  });

  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json") ? await res.json() : await res.text();

  if (!res.ok) {
    const msg =
      (data && data.message) ||
      (typeof data === "string" ? data : null) ||
      `Request failed: ${res.status}`;
    throw new Error(msg);
  }

  return data;
}

// convenience helpers
export const frappeMethod = (method, args = {}, options = {}) =>
  frappeFetch(`/api/method/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    body: JSON.stringify(args),
    ...options,
  });

export const frappeGet = (path) => frappeFetch(path, { method: "GET" });
