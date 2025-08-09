"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { getUserById } from "@/lib/user-store"

const SESSION_COOKIE = "session_user_id"
const ONE_WEEK = 60 * 60 * 24 * 7

export async function createSession(userId: string) {
  const c = await cookies()
  c.set(SESSION_COOKIE, userId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    // Use secure: false for local/preview; set true when deployed on HTTPS
    secure: false,
    maxAge: ONE_WEEK,
  })
  return userId
}

export async function destroySession() {
  const c = await cookies()
  c.delete(SESSION_COOKIE)
}

export async function getSession() {
  const c = await cookies()
  const userId = c.get(SESSION_COOKIE)?.value
  if (!userId) return null
  return { userId, createdAt: 0 }
}

export async function getCurrentUser() {
  const s = await getSession()
  if (!s) return null
  const user = await getUserById(s.userId)
  if (!user) return null
  return { id: user.id, name: user.name, email: user.email, role: user.role }
}

export async function requireUser() {
  const u = await getCurrentUser()
  if (!u) redirect("/login")
  return u
}

export async function requireAdmin() {
  const u = await requireUser()
  if (u.role !== "admin") redirect("/user")
  return u
}
