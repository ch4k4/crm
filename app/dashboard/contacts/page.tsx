import { getContacts, getCompanies } from '@/lib/data-actions'
import { ContactsTable } from '@/components/contacts/contacts-table'

export default async function ContactsPage() {
  const [contacts, companies] = await Promise.all([
    getContacts(),
    getCompanies(),
  ])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Contacts</h1>
        <p className="text-muted-foreground">
          Manage your patient and client contacts
        </p>
      </div>

      <ContactsTable contacts={contacts} companies={companies} />
    </div>
  )
}
