"use client"

import type React from "react"
import Link from "next/link"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { ShieldAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useMe } from "@/hooks/use-me"

export function AccessGuard({
  allowedRoles = ["user", "admin"],
  children,
}: {
  allowedRoles?: Array<"user" | "admin">
  children: React.ReactNode
}) {
  const { me, loading } = useMe()

  if (loading) {
    return <div className="text-sm text-muted-foreground">Loading...</div>
  }

  // If not logged in at all, suggest sign in
  if (!me) {
    return (
      <div className="mx-auto max-w-2xl py-6">
        <Alert variant="destructive">
          <ShieldAlert className="h-4 w-4" />
          <AlertTitle>Not signed in</AlertTitle>
          <AlertDescription>Please sign in to access this page.</AlertDescription>
        </Alert>
        <div className="mt-4 flex gap-2">
          <Button asChild variant="outline">
            <Link href="/">Back to Home</Link>
          </Button>
          <Button asChild>
            <Link href="/login">Sign in</Link>
          </Button>
        </div>
      </div>
    )
  }

  if (!allowedRoles.includes(me.role)) {
    return (
      <div className="mx-auto max-w-2xl py-6">
        <Alert variant="destructive">
          <ShieldAlert className="h-4 w-4" />
          <AlertTitle>Insufficient permissions</AlertTitle>
          <AlertDescription>
            Your current role is "{me.role}". Switch accounts or use the correct dashboard.
          </AlertDescription>
        </Alert>
        <div className="mt-4 flex gap-2">
          <Button asChild variant="outline">
            <Link href="/">Back to Home</Link>
          </Button>
          <Button asChild>
            <Link href={me.role === "admin" ? "/admin" : "/user"}>
              Go to {me.role === "admin" ? "Admin" : "User"} dashboard
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
