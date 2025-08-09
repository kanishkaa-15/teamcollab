import { NextResponse } from "next/server"
import { addMessage, getMessages } from "@/lib/mock-db"

export async function GET() {
  const data = await getMessages(50)
  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const body = await req.json()
  if (!body.text) {
    return NextResponse.json({ error: "text is required" }, { status: 400 })
  }
  const created = await addMessage({ text: String(body.text), author: String(body.author ?? "User") })
  return NextResponse.json(created, { status: 201 })
}
