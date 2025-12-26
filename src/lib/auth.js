export async function login(usr, pwd) {
  const body = new URLSearchParams({ usr, pwd });

  const res = await fetch("/api/frappe/api/method/login", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
    credentials: "include",
  });

  const data = await res.json();
  if (!res.ok || data?.exception) throw new Error(data?.message || "Login failed");
  return data;
}

export async function logout() {
  await fetch("/api/frappe/api/method/logout", { credentials: "include" });
}
