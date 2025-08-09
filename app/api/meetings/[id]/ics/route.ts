import { NextResponse } from "next/server"
import { getMeetingById } from "@/lib/meetings"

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

export async function GET(_req: Request, ctx: { params: { id: string } }) {
  const meeting = await getMeetingById(ctx.params.id)
  if (!meeting) {
    return NextResponse.json({ error: "not found" }, { status: 404 })
  }

  const start = toICSDate(meeting.when)
  const end = toICSDate(meeting.when + 60 * 60 * 1000) // default 60 min
  const now = toICSDate(Date.now())

  const summary = esc(meeting.title)
  const descParts = [
    meeting.link ? `Join: ${meeting.link}` : "",
    meeting.participants?.length ? `Participants: ${meeting.participants.join(", ")}` : "",
  ].filter(Boolean)
  const description = esc(descParts.join("\n"))

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Collab App//Meetings//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${meeting.id}@collab.local`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${summary}`,
    description ? `DESCRIPTION:${description}` : "",
    meeting.link ? `URL:${esc(meeting.link)}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ]
    .filter(Boolean)
    .join("\r\n")

  return new NextResponse(ics, {
    status: 200,
    headers: {
      "content-type": "text/calendar; charset=utf-8",
      "content-disposition": `attachment; filename="meeting-${meeting.id}.ics"`,
    },
  })
}
