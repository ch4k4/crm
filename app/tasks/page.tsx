import { Sidebar, Header } from '@/components/crm/sidebar'
import { TasksList } from '@/components/crm/tasks-list'

export default function TasksPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col lg:ml-0">
        <Header title="Tasks" />
        <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-auto">
          <TasksList />
        </main>
      </div>
    </div>
  )
}
