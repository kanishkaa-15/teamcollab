"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useRole } from "@/hooks/use-role"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { GlowPanel } from "@/components/glow-panel"

type Message = {
  id: string
  text: string
  author: string
  createdAt: string
}

async function getMessages(): Promise<Message[]> {
  const res = await fetch("/api/messages", { cache: "no-store" })
  return res.json()
}

export function ChatPanel({ defaultParticipantName = "User" }: { defaultParticipantName?: string }) {
  const { role } = useRole()
  const [name, setName] = useState(defaultParticipantName)
  const [text, setText] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [typing, setTyping] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)

  async function load() {
    setLoading(true)
    try {
      const data = await getMessages()
      setMessages(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    const id = setInterval(load, 2000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" })
  }, [messages])

  async function send() {
    if (!text.trim()) return
    await fetch("/api/messages", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text, author: name || (role === "admin" ? "Admin" : "User") }),
    })
    setText("")
    setTyping(false)
    await load()
  }

  return (
    <GlowPanel intensity="soft" className="h-[380px]">
      <div ref={listRef} className="flex-1 overflow-auto rounded-md border border-white/10 bg-background/70 p-2">
        {loading && <div className="text-sm text-muted-foreground">Loading messages...</div>}
        {!loading && messages.length === 0 && (
          <div className="text-sm text-muted-foreground">No messages yet. Say hi!</div>
        )}
        <div className="space-y-2">
          {messages.map((m) => {
            const isMe = m.author?.toLowerCase() === name.toLowerCase()
            return (
              <div key={m.id} className={`flex items-start gap-2 ${isMe ? "justify-end" : "justify-start"}`}>
                {!isMe && (
                  <Avatar className="h-7 w-7">
                    <AvatarFallback className="text-[10px]">{m.author.slice(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm shadow ${
                    isMe ? "bg-gradient-to-r from-emerald-600 to-violet-600 text-white" : "bg-muted/60 text-foreground"
                  }`}
                >
                  <p className={`font-medium ${isMe ? "opacity-90" : "text-foreground/80"}`}>{m.author}</p>
                  <p>{m.text}</p>
                  <p className={`mt-1 text-xs ${isMe ? "opacity-90" : "text-muted-foreground"}`}>
                    {new Date(m.createdAt).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
        {typing && <div className="mt-2 text-xs text-muted-foreground">Typing...</div>}
      </div>
      <div className="mt-2 grid grid-cols-5 gap-2">
        <Input
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label="Your name"
          className="col-span-2"
        />
        <Input
          placeholder="Type a message"
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            setTyping(e.target.value.length > 0)
          }}
          aria-label="Chat message"
          className="col-span-2"
          onKeyDown={(e) => {
            if (e.key === "Enter") send()
          }}
        />
        <Button
          onClick={send}
          className="col-span-1 bg-gradient-to-r from-emerald-600 via-violet-600 to-fuchsia-600 text-white hover:opacity-95"
        >
          Send
        </Button>
      </div>
    </GlowPanel>
  )
}
