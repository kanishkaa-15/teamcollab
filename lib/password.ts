"use server"

// Uses Web Crypto API for hashing and salts, which works reliably in Server Actions.
function toHex(buf: ArrayBuffer) {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
}

// Must be async for Next.js Server Actions
export async function generateSalt(bytes = 16) {
  const arr = new Uint8Array(bytes)
  // Web Crypto for secure random bytes
  globalThis.crypto.getRandomValues(arr)
  return Array.from(arr)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
}

export async function hashPassword(password: string, salt: string) {
  const data = new TextEncoder().encode(`${salt}|${password}`)
  const digest = await globalThis.crypto.subtle.digest("SHA-256", data)
  return toHex(digest)
}

export async function verifyPassword(password: string, salt: string, hash: string) {
  const computed = await hashPassword(password, salt)
  return computed === hash
}
