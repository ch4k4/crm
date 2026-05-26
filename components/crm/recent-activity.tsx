'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { activities } from '@/lib/data'
import { Phone, Mail, Calendar, FileText } from 'lucide-react'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'

const activityIcons = {
  call: Phone,
  email: Mail,
  meeting: Calendar,
  note: FileText,
}

const activityColors = {
  call: 'bg-chart-1/10 text-chart-1',
  email: 'bg-chart-2/10 text-chart-2',
  meeting: 'bg-chart-3/10 text-chart-3',
  note: 'bg-chart-4/10 text-chart-4',
}

export function RecentActivity() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.slice(0, 5).map((activity) => {
            const Icon = activityIcons[activity.type]
            return (
              <div key={activity.id} className="flex items-start gap-4">
                <div
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
                    activityColors[activity.type]
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-card-foreground truncate">
                    {activity.title}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {activity.description}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground whitespace-nowrap">
                  {format(activity.date, 'MMM d')}
                </p>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
