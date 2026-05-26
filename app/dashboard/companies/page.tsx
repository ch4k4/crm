import { getCompanies } from '@/lib/data-actions'
import { CompaniesTable } from '@/components/companies/companies-table'

export default async function CompaniesPage() {
  const companies = await getCompanies()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Companies</h1>
        <p className="text-muted-foreground">
          Manage healthcare organizations and businesses
        </p>
      </div>

      <CompaniesTable companies={companies} />
    </div>
  )
}
