import { NextResponse } from "next/server"
import { addMeeting, getMeetings, updateMeetingStatus } from "@/lib/meetings"
import { getCurrentUser } from "@/lib/session"

export async function GET() {
  const list = await getMeetings()
  return NextResponse.json(list)
}

export async function POST(req: Request) {
  const me = await getCurrentUser()
  if (!me) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  const body = await req.json()
  if (!body.title || !body.when) {
    return NextResponse.json({ error: "title and when are required" }, { status: 400 })
  }
  const created = await addMeeting({
    title: String(body.title),
    when: Number(body.when),
    participants: Array.isArray(body.participants) ? body.participants.map(String) : [],
    link: body.link ? String(body.link) : undefined,
    createdBy: me.name || "User",
  })
  return NextResponse.json(created, { status: 201 })
}

export async function PATCH(req: Request) {
  const me = await getCurrentUser()
  if (!me) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  const body = await req.json()
  if (!body.id || !body.status) {
    return NextResponse.json({ error: "id and status are required" }, { status: 400 })
  }
  const updated = await updateMeetingStatus({ id: String(body.id), status: String(body.status) as any })
  return NextResponse.json(updated ?? { error: "not found" }, { status: updated ? 200 : 404 })
}
