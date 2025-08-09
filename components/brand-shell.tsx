import type React from "react"

export function BrandShell({ children }: { children: React.ReactNode }) {
  // Colorful, accessible backdrop with layered gradients and subtle noise
  return (
    <div className="relative">
      {/* Background gradients */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Top radial glow */}
        <div
          className="absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background: "radial-gradient(closest-side, hsl(142 76% 45% / 0.35), transparent 70%)",
          }}
        />
        {/* Left conic sweep */}
        <div
          className="absolute -left-40 top-24 h-[520px] w-[520px] rotate-12 rounded-full blur-3xl"
          style={{
            background:
              "conic-gradient(from 110deg at 50% 50%, hsl(276 72% 55% / 0.35), hsl(316 80% 50% / 0.35), transparent 60%)",
          }}
        />
        {/* Right radial glow */}
        <div
          className="absolute -right-40 top-48 h-[520px] w-[520px] -rotate-6 rounded-full blur-3xl"
          style={{
            background: "radial-gradient(closest-side, hsl(38 92% 50% / 0.25), transparent 70%)",
          }}
        />
        {/* Subtle vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,transparent_55%,hsl(0_0%_0%/_0.05)_100%)]" />
      </div>

      {/* Content */}
      {children}
    </div>
  )
}
