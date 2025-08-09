import { NextResponse } from "next/server"
import { addProject, getProjects } from "@/lib/mock-db"

export async function GET() {
  const data = await getProjects()
  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const body = await req.json()
  if (!body.name) {
    return NextResponse.json({ error: "name is required" }, { status: 400 })
  }
  const created = await addProject({ name: String(body.name), description: String(body.description ?? "") })
  return NextResponse.json(created, { status: 201 })
}
