import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ProjectsSummary } from "@/components/projects-summary"
import { TaskBoard } from "@/components/task-board"
import { ChatPanel } from "@/components/chat-panel"
import { AccessGuard } from "@/components/access-guard"
import { requireUser } from "@/lib/session"
import { MeetingsPanel } from "@/components/meetings-panel"
import { InteractionsPanel } from "@/components/interactions-panel"
import { RealtimeCodeEditor } from "@/components/realtime-code-editor"

export default async function UserPage() {
  await requireUser()

  return (
    <AccessGuard allowedRoles={["user"]}>
      <div className="space-y-6">
        <div className="grid gap-6 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle>My Tasks</CardTitle>
              <CardDescription>Create and manage your tasks.</CardDescription>
            </CardHeader>
            <CardContent>
              <TaskBoard filterByAssignee="me" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Team Chat</CardTitle>
              <CardDescription>Collaborate with your teammates.</CardDescription>
            </CardHeader>
            <CardContent>
              <ChatPanel defaultParticipantName="User" />
            </CardContent>
          </Card>
        </div>

        <Card id="projects">
          <CardHeader>
            <CardTitle>Projects Overview</CardTitle>
            <CardDescription>Quick look at active projects.</CardDescription>
          </CardHeader>
          <CardContent>
            <ProjectsSummary compact />
          </CardContent>
        </Card>

        <Card id="code">
          <CardHeader>
            <CardTitle>Realtime Code Editor</CardTitle>
            <CardDescription>Collaborate with your team live. Choose a room and share the link.</CardDescription>
          </CardHeader>
          <CardContent>
            <RealtimeCodeEditor />
          </CardContent>
        </Card>

        <Card id="meetings">
          <CardHeader>
            <CardTitle>Meetings</CardTitle>
            <CardDescription>Your scheduled meetings.</CardDescription>
          </CardHeader>
          <CardContent>
            <MeetingsPanel />
          </CardContent>
        </Card>

        <Card id="interactions">
          <CardHeader>
            <CardTitle>Interactions</CardTitle>
            <CardDescription>Recent collaboration notes.</CardDescription>
          </CardHeader>
          <CardContent>
            <InteractionsPanel />
          </CardContent>
        </Card>
      </div>
    </AccessGuard>
  )
}
