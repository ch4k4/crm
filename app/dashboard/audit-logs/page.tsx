import { getAuditLogs } from '@/lib/data-actions'
import { formatDistanceToNow } from 'date-fns'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const actionColors: Record<string, string> = {
  CREATE: 'bg-emerald-500/10 text-emerald-500',
  READ: 'bg-blue-500/10 text-blue-500',
  UPDATE: 'bg-amber-500/10 text-amber-500',
  DELETE: 'bg-red-500/10 text-red-500',
  LOGIN: 'bg-primary/10 text-primary',
  LOGOUT: 'bg-zinc-500/10 text-zinc-400',
  FAILED_LOGIN: 'bg-red-500/10 text-red-500',
  EXPORT: 'bg-violet-500/10 text-violet-500',
  PASSWORD_CHANGE: 'bg-amber-500/10 text-amber-500',
  PHI_ACCESS: 'bg-red-500/20 text-red-400',
}

export default async function AuditLogsPage() {
  const logs = await getAuditLogs(100)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Audit Logs</h1>
        <p className="text-muted-foreground">
          HIPAA-compliant activity tracking and compliance monitoring
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Activity History</CardTitle>
          <CardDescription>
            All system activities are logged for HIPAA compliance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Resource</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                      No audit logs yet
                    </TableCell>
                  </TableRow>
                ) : (
                  logs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell>
                        <p className="font-medium">
                          {log.user?.first_name} {log.user?.last_name}
                        </p>
                        <p className="text-sm text-muted-foreground">{log.user?.email}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={actionColors[log.action] || ''}>
                          {log.action}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className="capitalize">{log.entity_type}</span>
                        {log.entity_id && (
                          <span className="text-muted-foreground text-sm ml-1">
                            ({log.entity_id.slice(0, 8)}...)
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDistanceToNow(new Date(log.created_at), { addSuffix: true })}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
