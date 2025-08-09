import { NextResponse } from "next/server"
import { addInteraction, getInteractions } from "@/lib/interactions"
import { getCurrentUser } from "@/lib/session"

export async function GET() {
  const list = await getInteractions(100)
  return NextResponse.json(list)
}

export async function POST(req: Request) {
  const me = await getCurrentUser()
  if (!me) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  const body = await req.json()
  if (!body.text) return NextResponse.json({ error: "text is required" }, { status: 400 })
  const created = await addInteraction({
    author: me.name || "User",
    text: String(body.text),
    relatedType: body.relatedType ? (String(body.relatedType) as any) : undefined,
    relatedId: body.relatedId ? String(body.relatedId) : undefined,
  })
  return NextResponse.json(created, { status: 201 })
}
