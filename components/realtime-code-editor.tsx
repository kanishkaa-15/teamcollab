"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { GlowPanel } from "@/components/glow-panel"
import { Badge } from "@/components/ui/badge"
import { LinkIcon, Users } from "lucide-react"

// CodeMirror + languages
import CodeMirror from "@uiw/react-codemirror"
import { javascript } from "@codemirror/lang-javascript"
import { python } from "@codemirror/lang-python"
import { cpp } from "@codemirror/lang-cpp"

// Yjs CRDT + WebRTC provider + CM6 binding
import * as Y from "yjs"
import { WebrtcProvider } from "y-webrtc"
import { yCollab } from "y-codemirror.next"

type Lang = "javascript" | "python" | "c"

const templates: Record<Lang, string> = {
  javascript: `// JavaScript
function greet(name) {
  return \`Hello, \${name}!\`
}
console.log(greet("World"))
`,
  python: `# Python
def greet(name: str) -> str:
    return f"Hello, {name}!"

print(greet("World"))
`,
  c: `// C (C/C++)
#include <stdio.h>

int main(void) {
    printf("Hello, World!\\n");
    return 0;
}
`,
}

function randomRoom() {
  return "room_" + Math.random().toString(36).slice(2, 8)
}

function randomColor() {
  const palette = ["#10b981", "#8b5cf6", "#f43f5e", "#f59e0b", "#06b6d4", "#84cc16"]
  return palette[Math.floor(Math.random() * palette.length)]
}

export function RealtimeCodeEditor({
  defaultRoom,
  defaultLang = "javascript",
  height = 420,
}: {
  defaultRoom?: string
  defaultLang?: Lang
  height?: number
}) {
  const [room, setRoom] = useState<string>(() => defaultRoom || randomRoom())
  const [lang, setLang] = useState<Lang>(defaultLang)
  const [peers, setPeers] = useState(1)

  const ydocRef = useRef<Y.Doc | null>(null)
  const providerRef = useRef<WebrtcProvider | null>(null)
  const ytextRef = useRef<Y.Text | null>(null)

  const me = useMemo(() => {
    // lightweight "me" identity
    const name = typeof window !== "undefined" ? localStorage.getItem("me:name") : null
    if (!name && typeof window !== "undefined") {
      const newName = "User-" + Math.random().toString(36).slice(2, 6).toUpperCase()
      localStorage.setItem("me:name", newName)
      return { name: newName, color: randomColor() }
    }
    return { name: name || "User", color: randomColor() }
  }, [])

  // Initialize Yjs room
  useEffect(() => {
    // cleanup previous
    if (providerRef.current) {
      providerRef.current.destroy()
      providerRef.current = null
    }
    if (ydocRef.current) {
      ydocRef.current.destroy()
      ydocRef.current = null
    }

    const doc = new Y.Doc()
    const provider = new WebrtcProvider(room, doc, {
      // default public signaling servers; no server config needed
      // can add custom servers later if desired
    })
    const ytext = doc.getText("codemirror")

    ydocRef.current = doc
    providerRef.current = provider
    ytextRef.current = ytext

    // Seed content on first writer
    if (ytext.length === 0) {
      ytext.insert(0, templates[lang])
    }

    // Awareness: set my state (name/color)
    provider.awareness.setLocalStateField("user", {
      name: me.name,
      color: me.color,
    })

    function onAwarenessChange() {
      const states = Array.from(provider.awareness.getStates().values())
      setPeers(states.length)
    }
    provider.awareness.on("change", onAwarenessChange)
    onAwarenessChange()

    return () => {
      provider.awareness.off("change", onAwarenessChange)
      provider.destroy()
      doc.destroy()
    }
  }, [room]) // re-create when room changes

  // Changing language does not destroy the doc; just (optionally) seed when empty
  useEffect(() => {
    const ytext = ytextRef.current
    if (ytext && ytext.length === 0) {
      ytext.insert(0, templates[lang])
    }
  }, [lang])

  // CodeMirror extensions
  const languageExt = useMemo(() => {
    if (lang === "javascript") return javascript({ jsx: true, typescript: true })
    if (lang === "python") return python()
    return cpp() // C/C++
  }, [lang])

  const collabExt = useMemo(() => {
    if (!ydocRef.current || !providerRef.current || !ytextRef.current) return []
    return [
      yCollab(ytextRef.current, providerRef.current.awareness, {
        // y-codemirror.next options could go here
      }),
    ]
  }, [room, ydocRef.current, providerRef.current, ytextRef.current])

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(room)}`
      : `?room=${encodeURIComponent(room)}`

  function copyShare() {
    if (typeof navigator !== "undefined" && "clipboard" in navigator) {
      navigator.clipboard.writeText(shareUrl).catch(() => {})
    }
  }

  return (
    <GlowPanel intensity="soft" className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid w-full gap-2 sm:max-w-md sm:grid-cols-[160px_1fr]">
          <div className="space-y-1">
            <Label>Language</Label>
            <Select value={lang} onValueChange={(v: Lang) => setLang(v)}>
              <SelectTrigger className="h-9">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="javascript">JavaScript</SelectItem>
                <SelectItem value="python">Python</SelectItem>
                <SelectItem value="c">C / C++</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label>Room</Label>
            <div className="flex gap-2">
              <Input value={room} onChange={(e) => setRoom(e.target.value || randomRoom())} />
              <Button variant="outline" onClick={() => setRoom(randomRoom())}>
                New
              </Button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="secondary" title="Active collaborators">
            <Users className="mr-1 h-3.5 w-3.5" />
            {peers}
          </Badge>
          <Button variant="outline" onClick={copyShare} title="Copy share link">
            <LinkIcon className="mr-2 h-4 w-4" />
            Copy link
          </Button>
        </div>
      </div>

      <div className="rounded-md border border-white/10 bg-background/80">
        <CodeMirror
          height={`${height}px`}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLine: true,
            foldGutter: true,
          }}
          theme={"dark"}
          // value is managed by yjs via yCollab
          extensions={[languageExt, ...collabExt]}
          editable={true}
        />
      </div>

      <p className="text-xs text-muted-foreground">
        Backed by a CRDT (Yjs) over WebRTC for real-time, multi-user collaboration with conflict resolution.
      </p>
    </GlowPanel>
  )
}
