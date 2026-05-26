'use client'

import { useState } from 'react'
import { deals, type Deal } from '@/lib/data'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, Plus, Calendar, User, ArrowRight } from 'lucide-react'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'

const stages = [
  { id: 'lead', name: 'Lead', color: 'bg-chart-5' },
  { id: 'qualified', name: 'Qualified', color: 'bg-chart-3' },
  { id: 'proposal', name: 'Proposal', color: 'bg-chart-2' },
  { id: 'negotiation', name: 'Negotiation', color: 'bg-chart-4' },
  { id: 'closed-won', name: 'Closed Won', color: 'bg-chart-1' },
  { id: 'closed-lost', name: 'Closed Lost', color: 'bg-muted-foreground' },
]

export function DealsPipeline() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [view, setView] = useState<'pipeline' | 'list'>('pipeline')

  const filteredDeals = deals.filter((deal) =>
    deal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    deal.contactName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getStageDeals = (stageId: string) =>
    filteredDeals.filter((deal) => deal.stage === stageId)

  const getStageTotal = (stageId: string) =>
    getStageDeals(stageId).reduce((sum, deal) => sum + deal.value, 0)

  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle className="text-card-foreground">Deals Pipeline</CardTitle>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search deals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 w-full sm:w-64 bg-secondary border-border"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={view === 'pipeline' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setView('pipeline')}
              className={view === 'pipeline' ? 'bg-primary text-primary-foreground' : ''}
            >
              Pipeline
            </Button>
            <Button
              variant={view === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setView('list')}
              className={view === 'list' ? 'bg-primary text-primary-foreground' : ''}
            >
              List
            </Button>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Plus className="h-4 w-4 mr-2" />
                Add Deal
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-card-foreground">Add New Deal</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Create a new deal in your pipeline.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title" className="text-card-foreground">Deal Title</Label>
                  <Input id="title" placeholder="Enter deal title" className="bg-secondary border-border" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="value" className="text-card-foreground">Value ($)</Label>
                  <Input id="value" type="number" placeholder="Enter value" className="bg-secondary border-border" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="contact" className="text-card-foreground">Contact</Label>
                  <Select>
                    <SelectTrigger className="bg-secondary border-border">
                      <SelectValue placeholder="Select contact" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Sarah Johnson</SelectItem>
                      <SelectItem value="2">Michael Chen</SelectItem>
                      <SelectItem value="3">Emily Davis</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="stage" className="text-card-foreground">Stage</Label>
                  <Select>
                    <SelectTrigger className="bg-secondary border-border">
                      <SelectValue placeholder="Select stage" />
                    </SelectTrigger>
                    <SelectContent>
                      {stages.map((stage) => (
                        <SelectItem key={stage.id} value={stage.id}>
                          {stage.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button className="bg-primary text-primary-foreground" onClick={() => setIsAddDialogOpen(false)}>
                  Add Deal
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {view === 'pipeline' ? (
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-4 min-w-max">
              {stages.slice(0, 5).map((stage, index) => (
                <div key={stage.id} className="flex items-center">
                  <div className="w-72">
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={cn('h-2 w-2 rounded-full', stage.color)} />
                        <span className="text-sm font-medium text-card-foreground">{stage.name}</span>
                        <Badge variant="secondary" className="text-xs">
                          {getStageDeals(stage.id).length}
                        </Badge>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        ${getStageTotal(stage.id).toLocaleString()}
                      </span>
                    </div>
                    <div className="space-y-3">
                      {getStageDeals(stage.id).map((deal) => (
                        <DealCard key={deal.id} deal={deal} />
                      ))}
                      {getStageDeals(stage.id).length === 0 && (
                        <div className="py-8 text-center text-sm text-muted-foreground border border-dashed border-border rounded-lg">
                          No deals
                        </div>
                      )}
                    </div>
                  </div>
                  {index < 4 && (
                    <ArrowRight className="h-4 w-4 mx-2 text-muted-foreground shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 px-4 text-left text-xs font-medium text-muted-foreground uppercase">Deal</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-muted-foreground uppercase">Value</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-muted-foreground uppercase">Stage</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-muted-foreground uppercase hidden md:table-cell">Contact</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-muted-foreground uppercase hidden lg:table-cell">Close Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredDeals.map((deal) => {
                  const stage = stages.find((s) => s.id === deal.stage)
                  return (
                    <tr key={deal.id} className="border-b border-border last:border-0 hover:bg-secondary/50 transition-colors">
                      <td className="py-4 px-4 font-medium text-card-foreground">{deal.title}</td>
                      <td className="py-4 px-4 text-card-foreground">${deal.value.toLocaleString()}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div className={cn('h-2 w-2 rounded-full', stage?.color)} />
                          <span className="text-sm text-card-foreground">{stage?.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-card-foreground hidden md:table-cell">{deal.contactName}</td>
                      <td className="py-4 px-4 text-muted-foreground hidden lg:table-cell">
                        {format(deal.expectedCloseDate, 'MMM d, yyyy')}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function DealCard({ deal }: { deal: Deal }) {
  return (
    <div className="p-4 bg-secondary/50 border border-border rounded-lg hover:border-primary/50 transition-colors cursor-pointer">
      <h4 className="font-medium text-card-foreground mb-2 line-clamp-1">{deal.title}</h4>
      <p className="text-lg font-semibold text-primary mb-3">${deal.value.toLocaleString()}</p>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <User className="h-3 w-3" />
          <span className="truncate max-w-[100px]">{deal.contactName}</span>
        </div>
        <div className="flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          <span>{format(deal.expectedCloseDate, 'MMM d')}</span>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all"
            style={{ width: `${deal.probability}%` }}
          />
        </div>
        <span className="text-xs text-muted-foreground">{deal.probability}%</span>
      </div>
    </div>
  )
}
