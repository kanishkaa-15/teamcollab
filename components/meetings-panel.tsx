"use client"

import { useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { GlowPanel } from "@/components/glow-panel"
import { CalendarDays, LinkIcon, Users, Video, CalendarPlus, CloudDownload } from "lucide-react"
import { useMe } from "@/hooks/use-me"

type Meeting = {
  id: string
  title: string
  when: number
  participants: string[]
  link?: string
  status: "upcoming" | "completed" | "cancelled"
  createdBy: string
}

async function fetchMeetings(): Promise<Meeting[]> {
  const res = await fetch("/api/meetings", { cache: "no-store" })
  return res.json()
}

export function MeetingsPanel() {
  const { me } = useMe()
  const [title, setTitle] = useState("")
  const [when, setWhen] = useState<string>("")
  const [participants, setParticipants] = useState("")
  const [link, setLink] = useState("")
  const [meetings, setMeetings] = useState<Meeting[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState<"all" | Meeting["status"]>("all")

  const display = useMemo(() => {
    return meetings
      .filter((m) => (statusFilter === "all" ? true : m.status === statusFilter))
      .sort((a, b) => a.when - b.when)
  }, [meetings, statusFilter])

  async function load() {
    setLoading(true)
    try {
      const data = await fetchMeetings()
      setMeetings(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function schedule() {
    if (!title.trim() || !when) return
    const payload = {
      title,
      when: new Date(when).getTime(),
      participants: participants
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      link: link.trim() || undefined,
    }
    await fetch("/api/meetings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    })
    setTitle("")
    setWhen("")
    setParticipants("")
    setLink("")
    await load()
  }

  async function setStatus(id: string, status: Meeting["status"]) {
    await fetch("/api/meetings", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id, status }),
    })
    await load()
  }

  function pad(n: number) {
    return n.toString().padStart(2, "0")
  }
  function toUTCDate(ms: number) {
    const d = new Date(ms)
    const y = d.getUTCFullYear()
    const mo = pad(d.getUTCMonth() + 1)
    const da = pad(d.getUTCDate())
    const h = pad(d.getUTCHours())
    const mi = pad(d.getUTCMinutes())
    const s = pad(d.getUTCSeconds())
    return `${y}${mo}${da}T${h}${mi}${s}Z`
  }
  function gcalUrl(m: Meeting) {
    const start = toUTCDate(m.when)
    const end = toUTCDate(m.when + 60 * 60 * 1000) // default 60 min
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: m.title,
      dates: `${start}/${end}`,
      details: m.link ? `Join: ${m.link}` : "",
    })
    return `https://calendar.google.com/calendar/render?${params.toString()}`
  }
  function outlookUrl(m: Meeting) {
    // Outlook uses ISO timestamps with Z
    const start = new Date(m.when).toISOString().replace(".000", "")
    const end = new Date(m.when + 60 * 60 * 1000).toISOString().replace(".000", "")
    const params = new URLSearchParams({
      path: "/calendar/action/compose",
      rru: "addevent",
      subject: m.title,
      startdt: start,
      enddt: end,
      body: m.link ? `Join: ${m.link}` : "",
    })
    return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`
  }
  function icsUrl(m: Meeting) {
    return `/api/meetings/${m.id}/ics`
  }

  return (
    <div className="space-y-4">
      <GlowPanel intensity="soft">
        <div className="grid gap-3 md:grid-cols-5">
          <div className="md:col-span-2 space-y-1">
            <Label htmlFor="meeting-title">Title</Label>
            <Input
              id="meeting-title"
              placeholder="Sprint Planning"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="meeting-when">Date & time</Label>
            <Input id="meeting-when" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label htmlFor="meeting-participants">Participants</Label>
            <Input
              id="meeting-participants"
              placeholder="Admin, Sofia, Liam"
              value={participants}
              onChange={(e) => setParticipants(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="meeting-link">Link (optional)</Label>
            <Input
              id="meeting-link"
              placeholder="https://meet.example.com/abc"
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            <span>
              Organizer: <span className="font-medium text-foreground">{me?.name ?? "You"}</span>
            </span>
          </div>
          <Button
            onClick={schedule}
            className="bg-gradient-to-r from-emerald-600 via-violet-600 to-fuchsia-600 text-white hover:opacity-95"
          >
            Schedule
          </Button>
        </div>
      </GlowPanel>

      <GlowPanel intensity="soft">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium">
            <CalendarDays className="h-4 w-4 text-emerald-600" />
            Upcoming meetings
          </div>
          <a
            href="/api/meetings/ics"
            className="text-xs underline text-emerald-700 dark:text-emerald-400 hover:opacity-90"
            aria-label="Subscribe to meetings calendar (ICS)"
          >
            Subscribe (ICS)
          </a>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Filter</span>
            <Select value={statusFilter} onValueChange={(v: "all" | Meeting["status"]) => setStatusFilter(v)}>
              <SelectTrigger className="h-8 w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="upcoming">Upcoming</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-3 space-y-3">
          {loading && <div className="text-sm text-muted-foreground">Loading meetings...</div>}
          {!loading && display.length === 0 && <div className="text-sm text-muted-foreground">No meetings yet.</div>}
          {display.map((m) => {
            const dt = new Date(m.when)
            const subtitle = `${dt.toLocaleDateString()} • ${dt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
            return (
              <div
                key={m.id}
                className="rounded-md border border-white/10 bg-gradient-to-b from-muted/30 to-background p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-medium">{m.title}</p>
                    <p className="text-xs text-muted-foreground">{subtitle}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Participants:{" "}
                      <span className="text-foreground">{m.participants.length ? m.participants.join(", ") : "—"}</span>
                    </p>
                    <div className="mt-2 flex sm:hidden flex-wrap items-center gap-2">
                      <a href={gcalUrl(m)} target="_blank" rel="noreferrer" className="text-xs underline">
                        Google
                      </a>
                      <a href={outlookUrl(m)} target="_blank" rel="noreferrer" className="text-xs underline">
                        Outlook
                      </a>
                      <a href={icsUrl(m)} className="text-xs underline">
                        .ics
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="hidden sm:flex items-center gap-1">
                      <a
                        href={gcalUrl(m)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-background/60 px-2 py-1 text-xs hover:opacity-90"
                        aria-label="Add to Google Calendar"
                        title="Add to Google Calendar"
                      >
                        <CalendarPlus className="h-3.5 w-3.5" />
                        Google
                      </a>
                      <a
                        href={outlookUrl(m)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-background/60 px-2 py-1 text-xs hover:opacity-90"
                        aria-label="Add to Outlook"
                        title="Add to Outlook"
                      >
                        <CalendarPlus className="h-3.5 w-3.5" />
                        Outlook
                      </a>
                      <a
                        href={icsUrl(m)}
                        className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-background/60 px-2 py-1 text-xs hover:opacity-90"
                        aria-label="Download ICS"
                        title="Download ICS"
                      >
                        <CloudDownload className="h-3.5 w-3.5" />
                        .ics
                      </a>
                    </div>
                    {m.link ? (
                      <a
                        href={m.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-background/60 px-2 py-1 text-xs hover:opacity-90"
                      >
                        <Video className="h-3.5 w-3.5" />
                        Join
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-background/60 px-2 py-1 text-xs text-muted-foreground">
                        <LinkIcon className="h-3.5 w-3.5" />
                        No link
                      </span>
                    )}
                    <Select defaultValue={m.status} onValueChange={(v: Meeting["status"]) => setStatus(m.id, v)}>
                      <SelectTrigger className="h-8 w-[138px]">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="upcoming">Upcoming</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </GlowPanel>
    </div>
  )
}
