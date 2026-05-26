import { getCurrentProfile, getUserSessions } from '@/lib/data-actions'
import { redirect } from 'next/navigation'
import { SettingsForm } from '@/components/settings/settings-form'

export default async function SettingsPage() {
  const profile = await getCurrentProfile()
  const sessions = await getUserSessions()

  if (!profile) {
    redirect('/auth/login')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account and security preferences
        </p>
      </div>

      <SettingsForm profile={profile} sessions={sessions} />
    </div>
  )
}
