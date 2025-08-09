"use server"

import { redirect } from "next/navigation"
import { createSession, destroySession } from "@/lib/session"
import { createUser, verifyUser, getUserByEmail } from "@/lib/user-store"

type ActionState = { ok?: boolean; error?: string }

export async function signup(_: ActionState, formData: FormData): Promise<ActionState> {
  const name = String(formData.get("name") ?? "").trim()
  const email = String(formData.get("email") ?? "")
    .toLowerCase()
    .trim()
  const password = String(formData.get("password") ?? "")
  const rawRole = String(formData.get("role") ?? "user").toLowerCase()
  const role = rawRole === "admin" ? "admin" : "user"

  if (!name || !email || !password || password.length < 8) {
    return { error: "Please fill all fields. Password must be at least 8 characters." }
  }

  if (await getUserByEmail(email)) {
    return { error: "Email already in use." }
  }

  const user = await createUser({ name, email, password, role })
  await createSession(user.id)
  redirect(role === "admin" ? "/admin" : "/user")
}

export async function login(_: ActionState, formData: FormData): Promise<ActionState> {
  const email = String(formData.get("email") ?? "")
    .toLowerCase()
    .trim()
  const password = String(formData.get("password") ?? "")

  const user = await verifyUser(email, password)
  if (!user) {
    return { error: "Invalid email or password." }
  }

  await createSession(user.id)
  redirect(user.role === "admin" ? "/admin" : "/user")
}

export async function logout() {
  await destroySession()
  redirect("/")
}
