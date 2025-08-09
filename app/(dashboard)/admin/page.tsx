import { Suspense } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ProjectsSummary } from "@/components/projects-summary"
import { TaskBoard } from "@/components/task-board"
import { ChatPanel } from "@/components/chat-panel"
import { AccessGuard } from "@/components/access-guard"
import { getCounts } from "@/lib/mock-db"
import { MetricsGrid } from "@/components/metrics-grid"
import { OverviewChart } from "@/components/overview-chart"
import { requireAdmin } from "@/lib/session"
import { MeetingsPanel } from "@/components/meetings-panel"
import { InteractionsPanel } from "@/components/interactions-panel"
import { RealtimeCodeEditor } from "@/components/realtime-code-editor"

export default async function AdminPage() {
  await requireAdmin()
  const counts = await getCounts()

  return (
    <AccessGuard allowedRoles={["admin"]}>
      <div className="space-y-6">
        <MetricsGrid counts={counts} />

        <div className="grid gap-6 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle>Activity Overview</CardTitle>
              <CardDescription>Tasks by status and weekly trend.</CardDescription>
            </CardHeader>
            <CardContent>
              <OverviewChart />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Team Chat</CardTitle>
              <CardDescription>Recent messages and quick replies.</CardDescription>
            </CardHeader>
            <CardContent>
              <ChatPanel defaultParticipantName="Admin" />
            </CardContent>
          </Card>
        </div>

        <Card id="projects">
          <CardHeader>
            <CardTitle>Projects</CardTitle>
            <CardDescription>Manage and review all projects.</CardDescription>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<div className="text-sm text-muted-foreground">Loading projects...</div>}>
              <ProjectsSummary />
            </Suspense>
          </CardContent>
        </Card>

        <Card id="tasks">
          <CardHeader>
            <CardTitle>Task Board</CardTitle>
            <CardDescription>Create and move tasks across statuses.</CardDescription>
          </CardHeader>
          <CardContent>
            <TaskBoard />
          </CardContent>
        </Card>

        <Card id="meetings">
          <CardHeader>
            <CardTitle>Meetings</CardTitle>
            <CardDescription>Schedule and manage team meetings.</CardDescription>
          </CardHeader>
          <CardContent>
            <MeetingsPanel />
          </CardContent>
        </Card>

        <Card id="interactions">
          <CardHeader>
            <CardTitle>Interactions</CardTitle>
            <CardDescription>Log notes and important collaboration updates.</CardDescription>
          </CardHeader>
          <CardContent>
            <InteractionsPanel />
          </CardContent>
        </Card>

        <Card id="code">
          <CardHeader>
            <CardTitle>Realtime Code Editor</CardTitle>
            <CardDescription>Edit code together with your team. Share the room link to collaborate.</CardDescription>
          </CardHeader>
          <CardContent>
            <RealtimeCodeEditor />
          </CardContent>
        </Card>
      </div>
    </AccessGuard>
  )
}
