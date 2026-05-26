'use client'

import { Sidebar, Header } from '@/components/crm/sidebar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col lg:ml-0">
        <Header title="Settings" />
        <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-auto">
          {/* Profile Settings */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Profile</CardTitle>
              <CardDescription className="text-muted-foreground">
                Manage your personal information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                    JD
                  </AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline" size="sm">
                    Change Avatar
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">
                    JPG, GIF or PNG. Max size 2MB.
                  </p>
                </div>
              </div>
              <Separator className="bg-border" />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-card-foreground">First Name</Label>
                  <Input id="firstName" defaultValue="John" className="bg-secondary border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-card-foreground">Last Name</Label>
                  <Input id="lastName" defaultValue="Doe" className="bg-secondary border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-card-foreground">Email</Label>
                  <Input id="email" type="email" defaultValue="john@company.com" className="bg-secondary border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-card-foreground">Phone</Label>
                  <Input id="phone" defaultValue="+1 555-0123" className="bg-secondary border-border" />
                </div>
              </div>
              <div className="flex justify-end">
                <Button className="bg-primary text-primary-foreground">
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Notifications</CardTitle>
              <CardDescription className="text-muted-foreground">
                Configure how you receive notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-card-foreground">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">
                    Receive email updates about your deals and tasks
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-border" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-card-foreground">Deal Updates</p>
                  <p className="text-sm text-muted-foreground">
                    Get notified when deals change stages
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-border" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-card-foreground">Task Reminders</p>
                  <p className="text-sm text-muted-foreground">
                    Receive reminders for upcoming tasks
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-border" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-card-foreground">Weekly Reports</p>
                  <p className="text-sm text-muted-foreground">
                    Get weekly summary of your CRM activity
                  </p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Security</CardTitle>
              <CardDescription className="text-muted-foreground">
                Manage your account security
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="currentPassword" className="text-card-foreground">Current Password</Label>
                <Input id="currentPassword" type="password" className="bg-secondary border-border" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="newPassword" className="text-card-foreground">New Password</Label>
                  <Input id="newPassword" type="password" className="bg-secondary border-border" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-card-foreground">Confirm Password</Label>
                  <Input id="confirmPassword" type="password" className="bg-secondary border-border" />
                </div>
              </div>
              <div className="flex justify-end">
                <Button className="bg-primary text-primary-foreground">
                  Update Password
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Danger Zone */}
          <Card className="bg-card border-destructive/30">
            <CardHeader>
              <CardTitle className="text-destructive">Danger Zone</CardTitle>
              <CardDescription className="text-muted-foreground">
                Irreversible and destructive actions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-card-foreground">Delete Account</p>
                  <p className="text-sm text-muted-foreground">
                    Permanently delete your account and all associated data
                  </p>
                </div>
                <Button variant="destructive">
                  Delete Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
