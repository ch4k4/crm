import { Sidebar, Header } from '@/components/crm/sidebar'
import { DealsPipeline } from '@/components/crm/deals-pipeline'

export default function DealsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col lg:ml-0">
        <Header title="Deals" />
        <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-auto">
          <DealsPipeline />
        </main>
      </div>
    </div>
  )
}
