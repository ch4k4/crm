import { Sidebar, Header } from '@/components/crm/sidebar'
import { ContactsTable } from '@/components/crm/contacts-table'

export default function ContactsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col lg:ml-0">
        <Header title="Contacts" />
        <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-auto">
          <ContactsTable />
        </main>
      </div>
    </div>
  )
}
