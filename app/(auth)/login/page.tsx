"use client"

import { useActionState, useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { LogIn, Eye, EyeOff, Mail, Lock, UserRound } from "lucide-react"
import { login } from "@/app/actions/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

type State = { ok?: boolean; error?: string }

export default function LoginPage() {
  const params = useSearchParams()
  const chosenRole = useMemo(() => (params.get("role") === "admin" ? "admin" : "user"), [params])
  const [state, action, isPending] = useActionState<State, FormData>(login, {})
  const [show, setShow] = useState(false)

  return (
    <main className="flex min-h-svh items-center justify-center bg-gradient-to-b from-muted/40 via-background to-background px-4 py-8">
      <Card className="w-full max-w-md border-foreground/10 shadow-sm">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs text-muted-foreground">
              <LogIn className="h-3.5 w-3.5" />
              Welcome back
            </div>
            <Badge variant="secondary" className="capitalize">
              {chosenRole}
            </Badge>
          </div>
          <CardTitle className="text-2xl">Sign in</CardTitle>
          <CardDescription>Access your dashboards and continue collaborating.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={action} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <span className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                </span>
                <Input id="email" name="email" type="email" placeholder="you@example.com" className="pl-8" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <span className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <Lock className="h-4 w-4" />
                </span>
                <Input
                  id="password"
                  name="password"
                  type={show ? "text" : "password"}
                  placeholder="Your password"
                  className="pl-8 pr-8"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                  aria-label="Toggle password visibility"
                  onClick={() => setShow((s) => !s)}
                >
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {state?.error && (
              <p role="alert" className="text-sm text-destructive">
                {state.error}
              </p>
            )}

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-600 via-violet-600 to-fuchsia-600 text-white hover:opacity-95"
              disabled={isPending}
            >
              {isPending ? "Signing in..." : "Sign in"}
            </Button>
            <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
              <UserRound className="h-3.5 w-3.5" />
              You picked {chosenRole}. We’ll take you to the correct dashboard after sign in.
            </div>
          </form>
          <div className="mt-4 rounded-md border border-white/10 bg-muted/40 p-3 text-xs text-muted-foreground">
            <p className="font-medium text-foreground">Demo credentials</p>
            <p>Email: admin@example.com</p>
            <p>Password: admin123</p>
          </div>
        </CardContent>
        <CardFooter>
          <p className="text-sm text-muted-foreground">
            Don{"'"}t have an account?{" "}
            <Link
              href={`/signup?role=${chosenRole}`}
              className="font-medium text-foreground underline underline-offset-4"
            >
              Create one
            </Link>
          </p>
        </CardFooter>
      </Card>
    </main>
  )
}
