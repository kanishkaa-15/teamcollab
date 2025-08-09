"use client"

import { useRole } from "@/hooks/use-role"
import { BrandShell } from "@/components/brand-shell"
import { GetStartedFlow } from "@/components/get-started-flow"
import { Sparkles } from "lucide-react"

export default function Page() {
  const { role } = useRole()

  return (
    <main className="min-h-svh w-full">
      <BrandShell>
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex flex-col items-start gap-6 text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-background/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              Colorful Pro UI
            </div>
            <h1 className="bg-gradient-to-r from-emerald-600 via-violet-600 to-fuchsia-600 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl">
              Collab
            </h1>
            <p className="max-w-2xl text-base text-foreground/80">
              Plan projects, manage tasks, and chat with your team — now with a vibrant, professional interface.
            </p>

            <div className="mt-2">
              <GetStartedFlow />
            </div>

            <p className="mt-2 text-xs text-muted-foreground">
              Current preview role: <span className="capitalize">{role}</span>
            </p>
          </div>
        </section>
      </BrandShell>
    </main>
  )
}
