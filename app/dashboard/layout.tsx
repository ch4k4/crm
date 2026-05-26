import { redirect } from 'next/navigation'
import { getCurrentProfile } from '@/lib/auth-actions'
import { AppLayout } from '@/components/layout/app-layout'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const profile = await getCurrentProfile()

  if (!profile) {
    redirect('/auth/login')
  }

  return <AppLayout profile={profile}>{children}</AppLayout>
}
