"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { Shield, Users, UserRound, LogIn, UserPlus } from "lucide-react"

export function GetStartedFlow({
  triggerClassName = "",
  defaultOpen = false,
}: {
  triggerClassName?: string
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  const [step, setStep] = useState<1 | 2>(1)
  const [role, setRole] = useState<"admin" | "user">("user")

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          className={
            triggerClassName ||
            "bg-gradient-to-r from-emerald-600 via-violet-600 to-fuchsia-600 text-white shadow hover:opacity-95"
          }
          onClick={() => {
            setStep(1)
          }}
        >
          Get started
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {step === 1 ? "Choose your role" : "Sign up or Sign in"}
            <Badge variant="secondary" className="ml-1 capitalize">
              {role}
            </Badge>
          </DialogTitle>
          <DialogDescription>
            {step === 1
              ? "Pick a role to personalize your setup."
              : "Continue to create an account or sign in to your workspace."}
          </DialogDescription>
        </DialogHeader>

        {step === 1 ? (
          <div className="space-y-3">
            <RadioGroup
              value={role}
              onValueChange={(v: "admin" | "user") => setRole(v)}
              className="grid gap-3 sm:grid-cols-2"
            >
              <label
                htmlFor="role-admin"
                className="flex cursor-pointer items-start gap-3 rounded-lg border border-white/10 bg-gradient-to-b from-muted/40 to-background p-3 hover:border-foreground/20"
              >
                <RadioGroupItem id="role-admin" value="admin" />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-violet-600" />
                    <p className="font-medium">Admin</p>
                  </div>
                  <p className="text-sm text-muted-foreground">Manage projects, tasks, and your team.</p>
                </div>
              </label>

              <label
                htmlFor="role-user"
                className="flex cursor-pointer items-start gap-3 rounded-lg border border-white/10 bg-gradient-to-b from-muted/40 to-background p-3 hover:border-foreground/20"
              >
                <RadioGroupItem id="role-user" value="user" />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-emerald-600" />
                    <p className="font-medium">User</p>
                  </div>
                  <p className="text-sm text-muted-foreground">Focus on your tasks and collaborate in chat.</p>
                </div>
              </label>
            </RadioGroup>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <Link href={`/signup?role=${role}`} className="col-span-2 sm:col-span-1">
              <Button className="w-full bg-gradient-to-r from-emerald-600 via-violet-600 to-fuchsia-600 text-white hover:opacity-95">
                <UserPlus className="mr-2 h-4 w-4" />
                Sign up
              </Button>
            </Link>
            <Link href={`/login?role=${role}`} className="col-span-2 sm:col-span-1">
              <Button variant="outline" className="w-full bg-transparent">
                <LogIn className="mr-2 h-4 w-4" />
                Sign in
              </Button>
            </Link>
          </div>
        )}

        <DialogFooter className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <UserRound className="h-3.5 w-3.5" />
            <span>{role === "admin" ? "Admin" : "User"} workspace</span>
          </div>
          {step === 1 ? (
            <Button
              onClick={() => setStep(2)}
              className="bg-gradient-to-r from-emerald-600 via-violet-600 to-fuchsia-600 text-white hover:opacity-95"
            >
              Continue
            </Button>
          ) : (
            <Button variant="ghost" onClick={() => setStep(1)}>
              Back
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
