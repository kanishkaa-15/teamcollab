"use server"

export type Interaction = {
  id: string
  author: string
  text: string
  createdAt: number
  relatedType?: "meeting" | "task" | "project"
  relatedId?: string
}

const interactions: Interaction[] = [
  {
    id: "int_1",
    author: "Admin",
    text: "Created the project 'Website Redesign'.",
    createdAt: Date.now() - 1000 * 60 * 50,
  },
  {
    id: "int_2",
    author: "User",
    text: "Shared draft header design.",
    createdAt: Date.now() - 1000 * 60 * 35,
  },
]

function id(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`
}

export async function getInteractions(limit = 100): Promise<Interaction[]> {
  return interactions.slice(-limit)
}

export async function addInteraction(input: {
  author: string
  text: string
  relatedType?: Interaction["relatedType"]
  relatedId?: string
}) {
  const item: Interaction = {
    id: id("in"),
    author: input.author,
    text: input.text,
    relatedType: input.relatedType,
    relatedId: input.relatedId,
    createdAt: Date.now(),
  }
  interactions.push(item)
  return item
}
