"use server"

export type User = { id: string; name: string; role: "admin" | "user" }
export type Project = {
  id: string
  name: string
  description: string
  status: "active" | "paused" | "completed"
  members: string[]
  tasksCount: number
  updatedAt: number
}
export type Task = {
  id: string
  title: string
  description?: string
  status: "todo" | "in_progress" | "done"
  assignee?: string
}
export type Message = {
  id: string
  text: string
  author: string
  createdAt: number
}

// Simple in-memory store (resets on refresh)
const users: User[] = [
  { id: "u1", name: "Admin", role: "admin" },
  { id: "u2", name: "User", role: "user" },
  { id: "u3", name: "Sofia", role: "user" },
  { id: "u4", name: "Liam", role: "user" },
]

const projects: Project[] = [
  {
    id: "p1",
    name: "Website Redesign",
    description: "Refresh brand and improve performance.",
    status: "active",
    members: ["Admin", "User", "Sofia"],
    tasksCount: 6,
    updatedAt: Date.now() - 1000 * 60 * 60 * 18,
  },
  {
    id: "p2",
    name: "Mobile App",
    description: "MVP for iOS and Android.",
    status: "active",
    members: ["Admin", "User", "Liam"],
    tasksCount: 4,
    updatedAt: Date.now() - 1000 * 60 * 60 * 36,
  },
]

const tasks: Task[] = [
  { id: "t1", title: "Design header", description: "Hero, nav, CTA", status: "in_progress", assignee: "User" },
  { id: "t2", title: "Setup CI", description: "Lint, tests, build", status: "todo", assignee: "Admin" },
  { id: "t3", title: "Implement auth", description: "Email OTP", status: "todo", assignee: "User" },
  { id: "t4", title: "Analytics events", description: "", status: "done", assignee: "Admin" },
]

const messages: Message[] = [
  { id: "m1", text: "Welcome to the team channel!", author: "Admin", createdAt: Date.now() - 1000 * 60 * 30 },
  { id: "m2", text: "I'll take the header design.", author: "User", createdAt: Date.now() - 1000 * 60 * 20 },
]

function id(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`
}

// Selectors
export async function getCounts() {
  return {
    projects: projects.length,
    tasks: tasks.length,
    users: users.length,
    messages: messages.length,
  }
}

export async function getProjects(): Promise<Project[]> {
  return projects.sort((a, b) => b.updatedAt - a.updatedAt)
}

export async function addProject(input: { name: string; description: string }) {
  const p: Project = {
    id: id("p"),
    name: input.name,
    description: input.description,
    status: "active",
    members: ["Admin", "User"],
    tasksCount: 0,
    updatedAt: Date.now(),
  }
  projects.unshift(p)
  return p
}

export async function getTasks(): Promise<Task[]> {
  return tasks
}

export async function addTask(input: { title: string; description?: string; assignee?: string }) {
  const t: Task = {
    id: id("t"),
    title: input.title,
    description: input.description,
    status: "todo",
    assignee: input.assignee,
  }
  tasks.unshift(t)
  // bump a project's tasksCount
  if (projects[0]) {
    projects[0].tasksCount += 1
    projects[0].updatedAt = Date.now()
  }
  return t
}

export async function updateTaskStatus(input: { id: string; status: Task["status"] }) {
  const t = tasks.find((x) => x.id === input.id)
  if (t) t.status = input.status
  return t
}

export async function getMessages(limit = 50): Promise<Message[]> {
  return messages.slice(-limit)
}

export async function addMessage(input: { text: string; author: string }) {
  const m: Message = { id: id("m"), text: input.text, author: input.author, createdAt: Date.now() }
  messages.push(m)
  return m
}
