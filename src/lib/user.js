import { frappeFetch, frappeMethod } from "@/lib/frappe";

export async function getSessionUser() {
  // uses your /api/me route
  return frappeFetch("/api/me", { method: "GET" });
}

export async function getUserRoles() {
  // Frappe has this whitelisted; returns roles for current user
  // If your server blocks it, we’ll replace with a custom method.
  const res = await frappeMethod("frappe.core.doctype.user.user.get_roles", {});
  return res;
}
