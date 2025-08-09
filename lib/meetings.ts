"use server"

export type Meeting = {
  id: string
  title: string
  when: number
  participants: string[]
  link?: string
  status: "upcoming" | "completed" | "cancelled"
  createdBy: string
}

const meetings: Meeting[] = [
  {
    id: "mtn_1",
    title: "Kickoff",
    when: Date.now() + 1000 * 60 * 60 * 24,
    participants: ["Admin", "User", "Sofia"],
    link: "",
    status: "upcoming",
    createdBy: "Admin",
  },
]

function id(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`
}

export async function getMeetings(): Promise<Meeting[]> {
  return meetings
}

export async function addMeeting(input: {
  title: string
  when: number
  participants: string[]
  link?: string
  createdBy: string
}) {
  const m: Meeting = {
    id: id("mt"),
    title: input.title,
    when: input.when,
    participants: input.participants,
    link: input.link,
    status: "upcoming",
    createdBy: input.createdBy,
  }
  meetings.push(m)
  return m
}

export async function updateMeetingStatus(input: { id: string; status: Meeting["status"] }) {
  const m = meetings.find((x) => x.id === input.id)
  if (m) {
    m.status = input.status
    return m
  }
  return null
}

export async function getMeetingById(id: string) {
  return meetings.find((m) => m.id === id) ?? null
}
