"use client";

import { useRouter } from "next/navigation";
import { login } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();

  async function onSubmit(e) {
    e.preventDefault();
    const usr = e.target.usr.value;
    const pwd = e.target.pwd.value;

    await login(usr, pwd);
    router.push("/docs");   // or /dashboard
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit}>
      <input name="usr" placeholder="Email/User" />
      <input name="pwd" type="password" placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  );
}
