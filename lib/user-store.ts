"use server"

import { cookies } from "next/headers"
import { generateSalt, hashPassword, verifyPassword } from "@/lib/password"

export type StoredUser = {
  id: string
  name: string
  email: string
  role: "admin" | "user"
  salt: string
  passwordHash: string
}

const COOKIE_USERS = "demo_users"
const ONE_YEAR = 60 * 60 * 24 * 365

function id(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`
}

async function readUsers(): Promise<StoredUser[] | null> {
  const c = await cookies()
  const raw = c.get(COOKIE_USERS)?.value
  if (!raw) return null
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as StoredUser[]
    return Array.isArray(parsed) ? parsed : null
  } catch {
    return null
  }
}

async function writeUsers(users: StoredUser[]) {
  const c = await cookies()
  c.set(COOKIE_USERS, encodeURIComponent(JSON.stringify(users)), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    // Use secure: false for local/preview; set true when deployed on HTTPS
    secure: false,
    maxAge: ONE_YEAR,
  })
}

async function ensureStore(): Promise<StoredUser[]> {
  const existing = await readUsers()
  if (existing && existing.length > 0) return existing

  // Seed an admin user into the cookie store
  const seedEmail = "admin@example.com"
  const seedPassword = "admin123"
  const salt = generateSalt()
  const passwordHash = await hashPassword(seedPassword, salt)

  const admin: StoredUser = {
    id: id("u"),
    name: "Admin",
    email: seedEmail,
    role: "admin",
    salt,
    passwordHash,
  }
  const store = [admin]
  await writeUsers(store)
  return store
}

export async function createUser(input: { name: string; email: string; password: string; role?: "admin" | "user" }) {
  const users = await ensureStore()
  const email = input.email.toLowerCase().trim()
  if (users.find((u) => u.email === email)) {
    throw new Error("Email already in use")
  }
  const salt = generateSalt()
  const passwordHash = await hashPassword(input.password, salt)
  const user: StoredUser = {
    id: id("u"),
    name: input.name,
    email,
    role: input.role ?? "user",
    salt,
    passwordHash,
  }
  users.push(user)
  await writeUsers(users)
  return user
}

export async function getUserByEmail(email: string) {
  const users = await ensureStore()
  const e = email.toLowerCase().trim()
  return users.find((u) => u.email === e) ?? null
}

export async function getUserById(id: string) {
  const users = await ensureStore()
  return users.find((u) => u.id === id) ?? null
}

export async function verifyUser(email: string, password: string) {
  const users = await ensureStore()
  const e = email.toLowerCase().trim()
  const user = users.find((u) => u.email === e)
  if (!user) return null
  const ok = await verifyPassword(password, user.salt, user.passwordHash)
  if (!ok) return null
  return user
}
