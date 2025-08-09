import { NextResponse } from "next/server"
import { addTask, getTasks, updateTaskStatus } from "@/lib/mock-db"

export async function GET() {
  const data = await getTasks()
  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const body = await req.json()
  const created = await addTask({
    title: String(body.title ?? ""),
    description: body.description ? String(body.description) : undefined,
    assignee: body.assignee ? String(body.assignee) : undefined,
  })
  return NextResponse.json(created, { status: 201 })
}

export async function PATCH(req: Request) {
  const body = await req.json()
  if (!body.id || !body.status) {
    return NextResponse.json({ error: "id and status are required" }, { status: 400 })
  }
  const updated = await updateTaskStatus({ id: String(body.id), status: body.status })
  return NextResponse.json(updated ?? { error: "not found" }, { status: updated ? 200 : 404 })
}
