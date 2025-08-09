"use client"

import { useEffect, useState } from "react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { logout } from "@/app/actions/auth"

type Me = { id: string; name: string; email: string; role: "admin" | "user" } | null

export function UserMenu() {
  const [me, setMe] = useState<Me>(null)

  useEffect(() => {
    fetch("/api/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((u) => setMe(u))
      .catch(() => setMe(null))
  }, [])

  const initials = (me?.name || me?.email || "U").slice(0, 2).toUpperCase()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button aria-label="Open profile menu">
          <Avatar>
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          {me ? (
            <div className="space-y-0.5">
              <p className="font-medium">{me.name || "User"}</p>
              <p className="text-xs text-muted-foreground">{me.email}</p>
              <p className="text-xs capitalize text-muted-foreground">Role: {me.role}</p>
            </div>
          ) : (
            "Account"
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <a href="/user">User Dashboard</a>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <a href="/admin">Admin Dashboard</a>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <form action={logout}>
          <Button type="submit" variant="ghost" className="w-full justify-start">
            Sign out
          </Button>
        </form>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
