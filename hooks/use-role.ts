"use client"

import { useEffect, useState } from "react"

export function useRole() {
  const [role, setRoleState] = useState<"admin" | "user">("user")

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("demo:role")
      if (stored === "admin" || stored === "user") {
        setRoleState(stored)
      }
    } catch {
      // ignore
    }
  }, [])

  function setRole(next: "admin" | "user") {
    try {
      window.localStorage.setItem("demo:role", next)
    } catch {
      // ignore
    }
    setRoleState(next)
  }

  return { role, setRole }
}
