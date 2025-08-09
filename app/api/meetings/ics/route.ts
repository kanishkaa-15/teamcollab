import { NextResponse } from "next/server"
import { getMeetings } from "@/lib/meetings"

function pad(n: number) {
  return n.toString().padStart(2, "0")
}
function toICSDate(ms: number) {
  const d = new Date(ms)
  const y = d.getUTCFullYear()
  const mo = pad(d.getUTCMonth() + 1)
  const da = pad(d.getUTCDate())
  const h = pad(d.getUTCHours())
  const mi = pad(d.getUTCMinutes())
  const s = pad(d.getUTCSeconds())
  return `${y}${mo}${da}T${h}${mi}${s}Z`
}
function esc(x: string) {
  return x.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n")
}

export async function GET() {
  const list = await getMeetings()
  const now = toICSDate(Date.now())
  const events = list
    .filter((m) => m.status !== "cancelled")
    .map((m) => {
      const start = toICSDate(m.when)
      const end = toICSDate(m.when + 60 * 60 * 1000) // default 60 min
      const summary = esc(m.title)
      const descParts = [
        m.link ? `Join: ${m.link}` : "",
        m.participants?.length ? `Participants: ${m.participants.join(", ")}` : "",
      ].filter(Boolean)
      const description = descParts.length ? `DESCRIPTION:${esc(descParts.join("\n"))}` : ""
      const url = m.link ? `URL:${esc(m.link)}` : ""
      return [
        "BEGIN:VEVENT",
        `UID:${m.id}@collab.local`,
        `DTSTAMP:${now}`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        `SUMMARY:${summary}`,
        description,
        url,
        "END:VEVENT",
      ]
        .filter(Boolean)
        .join("\r\n")
    })

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Collab App//Calendar//EN",
    "CALSCALE:GREGORIAN",
    ...events,
    "END:VCALENDAR",
  ].join("\r\n")

  return new NextResponse(ics, {
    status: 200,
    headers: {
      "content-type": "text/calendar; charset=utf-8",
      "content-disposition": 'inline; filename="meetings.ics"',
    },
  })
}
