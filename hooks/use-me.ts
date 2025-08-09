"use client"

import { useEffect, useState } from "react"

export type Me = { id: string; name: string; email: string; role: "admin" | "user" } | null

export function useMe() {
  const [me, setMe] = useState<Me>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch("/api/me", { cache: "no-store" })
      .then(async (r) => {
        if (!r.ok) throw new Error("Failed to load current user")
        return r.json()
      })
      .then((u) => mounted && setMe(u))
      .catch((e) => mounted && setError(e.message))
      .finally(() => mounted && setLoading(false))
    return () => {
      mounted = false
    }
  }, [])

  return { me, loading, error }
}
