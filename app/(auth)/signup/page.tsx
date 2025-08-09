"use client"

import { useActionState, useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { UserPlus, Eye, EyeOff, Mail, Lock, Shield } from "lucide-react"
import { signup } from "@/app/actions/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

type State = { ok?: boolean; error?: string }

export default function SignupPage() {
  const params = useSearchParams()
  const initialRole = useMemo(() => (params.get("role") === "admin" ? "admin" : "user"), [params])
  const [state, action, isPending] = useActionState<State, FormData>(signup, {})
  const [show, setShow] = useState(false)

  return (
    <main className="flex min-h-svh items-center justify-center bg-gradient-to-b from-muted/40 via-background to-background px-4 py-8">
      <Card className="w-full max-w-md border-foreground/10 shadow-sm">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs text-muted-foreground">
              <UserPlus className="h-3.5 w-3.5" />
              Create your account
            </div>
            <Badge variant="secondary" className="capitalize">
              {initialRole}
            </Badge>
          </div>
          <CardTitle className="text-2xl">Sign up</CardTitle>
          <CardDescription>Collaborate with your team. It takes less than a minute.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={action} className="space-y-4">
            <input type="hidden" name="role" value={initialRole} />
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <div className="relative">
                <Input id="name" name="name" placeholder="Ada Lovelace" required />
              </div>
            </div>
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
                  placeholder="At least 8 characters"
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
              {isPending ? "Creating account..." : "Create account"}
            </Button>
            {initialRole === "admin" && (
              <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                <Shield className="h-4 w-4 text-violet-600" />
                You are creating an Admin account for demo purposes.
              </div>
            )}
          </form>
        </CardContent>
        <CardFooter className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href={`/login?role=${initialRole}`}
              className="font-medium text-foreground underline underline-offset-4"
            >
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </main>
  )
}
