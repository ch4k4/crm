export interface Contact {
  id: string
  name: string
  email: string
  phone: string
  company: string
  status: 'active' | 'inactive' | 'lead'
  avatar?: string
  createdAt: Date
}

export interface Deal {
  id: string
  title: string
  value: number
  stage: 'lead' | 'qualified' | 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost'
  contactId: string
  contactName: string
  probability: number
  expectedCloseDate: Date
  createdAt: Date
}

export interface Task {
  id: string
  title: string
  description: string
  dueDate: Date
  priority: 'low' | 'medium' | 'high'
  status: 'todo' | 'in-progress' | 'completed'
  assignedTo: string
  relatedTo?: string
  relatedType?: 'contact' | 'deal'
}

export interface Activity {
  id: string
  type: 'call' | 'email' | 'meeting' | 'note'
  title: string
  description: string
  date: Date
  contactId?: string
  dealId?: string
}

// Sample data
export const contacts: Contact[] = [
  { id: '1', name: 'Sarah Johnson', email: 'sarah@techcorp.com', phone: '+1 555-0101', company: 'TechCorp Inc.', status: 'active', createdAt: new Date('2024-01-15') },
  { id: '2', name: 'Michael Chen', email: 'michael@innovate.io', phone: '+1 555-0102', company: 'Innovate.io', status: 'active', createdAt: new Date('2024-02-20') },
  { id: '3', name: 'Emily Davis', email: 'emily@startupx.com', phone: '+1 555-0103', company: 'StartupX', status: 'lead', createdAt: new Date('2024-03-10') },
  { id: '4', name: 'James Wilson', email: 'james@enterprise.co', phone: '+1 555-0104', company: 'Enterprise Co.', status: 'active', createdAt: new Date('2024-01-25') },
  { id: '5', name: 'Lisa Anderson', email: 'lisa@globaltech.com', phone: '+1 555-0105', company: 'GlobalTech', status: 'inactive', createdAt: new Date('2024-02-05') },
  { id: '6', name: 'Robert Martinez', email: 'robert@cloudbase.io', phone: '+1 555-0106', company: 'CloudBase', status: 'lead', createdAt: new Date('2024-03-22') },
  { id: '7', name: 'Amanda Taylor', email: 'amanda@datadrive.com', phone: '+1 555-0107', company: 'DataDrive', status: 'active', createdAt: new Date('2024-01-30') },
  { id: '8', name: 'David Brown', email: 'david@nextsol.co', phone: '+1 555-0108', company: 'NextSolutions', status: 'lead', createdAt: new Date('2024-03-05') },
]

export const deals: Deal[] = [
  { id: '1', title: 'Enterprise License Deal', value: 125000, stage: 'negotiation', contactId: '1', contactName: 'Sarah Johnson', probability: 75, expectedCloseDate: new Date('2024-04-30'), createdAt: new Date('2024-02-01') },
  { id: '2', title: 'Cloud Migration Project', value: 85000, stage: 'proposal', contactId: '2', contactName: 'Michael Chen', probability: 50, expectedCloseDate: new Date('2024-05-15'), createdAt: new Date('2024-02-15') },
  { id: '3', title: 'Annual SaaS Subscription', value: 45000, stage: 'qualified', contactId: '3', contactName: 'Emily Davis', probability: 30, expectedCloseDate: new Date('2024-06-01'), createdAt: new Date('2024-03-01') },
  { id: '4', title: 'Consulting Services', value: 65000, stage: 'closed-won', contactId: '4', contactName: 'James Wilson', probability: 100, expectedCloseDate: new Date('2024-03-15'), createdAt: new Date('2024-01-20') },
  { id: '5', title: 'Hardware Upgrade', value: 32000, stage: 'lead', contactId: '6', contactName: 'Robert Martinez', probability: 10, expectedCloseDate: new Date('2024-07-01'), createdAt: new Date('2024-03-20') },
  { id: '6', title: 'API Integration', value: 78000, stage: 'proposal', contactId: '7', contactName: 'Amanda Taylor', probability: 45, expectedCloseDate: new Date('2024-05-30'), createdAt: new Date('2024-02-28') },
  { id: '7', title: 'Security Audit', value: 28000, stage: 'closed-lost', contactId: '5', contactName: 'Lisa Anderson', probability: 0, expectedCloseDate: new Date('2024-03-01'), createdAt: new Date('2024-02-10') },
  { id: '8', title: 'Data Analytics Platform', value: 92000, stage: 'negotiation', contactId: '8', contactName: 'David Brown', probability: 65, expectedCloseDate: new Date('2024-04-20'), createdAt: new Date('2024-03-08') },
]

export const tasks: Task[] = [
  { id: '1', title: 'Follow up with Sarah Johnson', description: 'Discuss enterprise license terms', dueDate: new Date('2024-04-05'), priority: 'high', status: 'todo', assignedTo: 'You', relatedTo: '1', relatedType: 'contact' },
  { id: '2', title: 'Prepare proposal for Innovate.io', description: 'Create detailed cloud migration proposal', dueDate: new Date('2024-04-08'), priority: 'high', status: 'in-progress', assignedTo: 'You', relatedTo: '2', relatedType: 'deal' },
  { id: '3', title: 'Schedule demo with StartupX', description: 'Product demonstration for Emily', dueDate: new Date('2024-04-10'), priority: 'medium', status: 'todo', assignedTo: 'You', relatedTo: '3', relatedType: 'contact' },
  { id: '4', title: 'Send contract to James Wilson', description: 'Final contract for consulting services', dueDate: new Date('2024-04-03'), priority: 'high', status: 'completed', assignedTo: 'You', relatedTo: '4', relatedType: 'contact' },
  { id: '5', title: 'Review pricing with Amanda Taylor', description: 'Discuss API integration pricing', dueDate: new Date('2024-04-12'), priority: 'medium', status: 'todo', assignedTo: 'You', relatedTo: '6', relatedType: 'deal' },
  { id: '6', title: 'Update CRM records', description: 'Clean up old contact information', dueDate: new Date('2024-04-15'), priority: 'low', status: 'todo', assignedTo: 'You' },
]

export const activities: Activity[] = [
  { id: '1', type: 'call', title: 'Call with Sarah Johnson', description: 'Discussed enterprise requirements', date: new Date('2024-03-28'), contactId: '1', dealId: '1' },
  { id: '2', type: 'email', title: 'Sent proposal to Michael Chen', description: 'Cloud migration proposal v2', date: new Date('2024-03-27'), contactId: '2', dealId: '2' },
  { id: '3', type: 'meeting', title: 'Meeting with Emily Davis', description: 'Initial discovery meeting', date: new Date('2024-03-26'), contactId: '3' },
  { id: '4', type: 'note', title: 'Note on Enterprise Co. deal', description: 'Contract signed and deal closed', date: new Date('2024-03-15'), contactId: '4', dealId: '4' },
  { id: '5', type: 'call', title: 'Follow-up call with David Brown', description: 'Addressed concerns about data security', date: new Date('2024-03-25'), contactId: '8', dealId: '8' },
]

export const revenueData = [
  { month: 'Jan', revenue: 45000, deals: 3 },
  { month: 'Feb', revenue: 62000, deals: 4 },
  { month: 'Mar', revenue: 78000, deals: 5 },
  { month: 'Apr', revenue: 95000, deals: 6 },
  { month: 'May', revenue: 110000, deals: 7 },
  { month: 'Jun', revenue: 125000, deals: 8 },
]

export const pipelineData = [
  { stage: 'Lead', value: 32000, count: 1 },
  { stage: 'Qualified', value: 45000, count: 1 },
  { stage: 'Proposal', value: 163000, count: 2 },
  { stage: 'Negotiation', value: 217000, count: 2 },
  { stage: 'Closed Won', value: 65000, count: 1 },
]
