// Database types for HIPAA CRM

export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'MANAGER' | 'STAFF' | 'AUDITOR'
export type ContactStatus = 'ACTIVE' | 'INACTIVE' | 'LEAD' | 'CUSTOMER' | 'PROSPECT'
export type AuditAction = 'CREATE' | 'READ' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'LOGOUT' | 'FAILED_LOGIN' | 'EXPORT' | 'PASSWORD_CHANGE' | 'PHI_ACCESS'

export interface Tenant {
  id: string
  name: string
  slug: string
  settings: Record<string, unknown>
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  tenant_id: string
  email: string
  first_name: string | null
  last_name: string | null
  avatar_url: string | null
  role: UserRole
  phone: string | null
  is_active: boolean
  mfa_enabled: boolean
  last_login_at: string | null
  created_at: string
  updated_at: string
}

export interface Company {
  id: string
  tenant_id: string
  name: string
  industry: string | null
  website: string | null
  phone: string | null
  address: string | null
  city: string | null
  country: string | null
  notes: string | null
  owner_id: string | null
  is_deleted: boolean
  created_by: string | null
  updated_by: string | null
  created_at: string
  updated_at: string
  owner?: Profile
}

export interface Contact {
  id: string
  tenant_id: string
  company_id: string | null
  first_name: string
  last_name: string
  email: string | null
  phone: string | null
  job_title: string | null
  status: ContactStatus
  source: string | null
  notes: string | null
  // PHI Fields
  date_of_birth: string | null
  insurance_id: string | null
  medical_record: string | null
  owner_id: string | null
  is_deleted: boolean
  created_by: string | null
  updated_by: string | null
  created_at: string
  updated_at: string
  company?: Company
  owner?: Profile
}

export interface AuditLog {
  id: string
  tenant_id: string | null
  user_id: string | null
  entity_type: string
  entity_id: string | null
  action: AuditAction
  old_values: Record<string, unknown> | null
  new_values: Record<string, unknown> | null
  ip_address: string | null
  user_agent: string | null
  metadata: Record<string, unknown>
  created_at: string
  user?: Profile
}

export interface UserSession {
  id: string
  user_id: string
  device_info: string | null
  ip_address: string | null
  user_agent: string | null
  last_active_at: string
  expires_at: string
  is_revoked: boolean
  created_at: string
}

export interface Activity {
  id: string
  tenant_id: string
  contact_id: string | null
  company_id: string | null
  user_id: string | null
  type: string
  title: string
  description: string | null
  metadata: Record<string, unknown>
  created_at: string
  user?: Profile
  contact?: Contact
  company?: Company
}

// Auth types
export interface AuthUser {
  id: string
  email: string
  profile: Profile | null
}

// Permission types
export type Permission = {
  resource: string
  action: 'create' | 'read' | 'update' | 'delete'
  scope: 'OWN' | 'TEAM' | 'TENANT' | 'GLOBAL'
}

// Role permissions mapping
export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  SUPER_ADMIN: [
    { resource: '*', action: 'create', scope: 'GLOBAL' },
    { resource: '*', action: 'read', scope: 'GLOBAL' },
    { resource: '*', action: 'update', scope: 'GLOBAL' },
    { resource: '*', action: 'delete', scope: 'GLOBAL' },
  ],
  ADMIN: [
    { resource: 'contacts', action: 'create', scope: 'TENANT' },
    { resource: 'contacts', action: 'read', scope: 'TENANT' },
    { resource: 'contacts', action: 'update', scope: 'TENANT' },
    { resource: 'contacts', action: 'delete', scope: 'TENANT' },
    { resource: 'companies', action: 'create', scope: 'TENANT' },
    { resource: 'companies', action: 'read', scope: 'TENANT' },
    { resource: 'companies', action: 'update', scope: 'TENANT' },
    { resource: 'companies', action: 'delete', scope: 'TENANT' },
    { resource: 'users', action: 'create', scope: 'TENANT' },
    { resource: 'users', action: 'read', scope: 'TENANT' },
    { resource: 'users', action: 'update', scope: 'TENANT' },
    { resource: 'audit_logs', action: 'read', scope: 'TENANT' },
  ],
  MANAGER: [
    { resource: 'contacts', action: 'create', scope: 'TEAM' },
    { resource: 'contacts', action: 'read', scope: 'TEAM' },
    { resource: 'contacts', action: 'update', scope: 'TEAM' },
    { resource: 'companies', action: 'create', scope: 'TEAM' },
    { resource: 'companies', action: 'read', scope: 'TEAM' },
    { resource: 'companies', action: 'update', scope: 'TEAM' },
  ],
  STAFF: [
    { resource: 'contacts', action: 'create', scope: 'OWN' },
    { resource: 'contacts', action: 'read', scope: 'OWN' },
    { resource: 'contacts', action: 'update', scope: 'OWN' },
    { resource: 'companies', action: 'read', scope: 'TENANT' },
  ],
  AUDITOR: [
    { resource: 'contacts', action: 'read', scope: 'TENANT' },
    { resource: 'companies', action: 'read', scope: 'TENANT' },
    { resource: 'audit_logs', action: 'read', scope: 'TENANT' },
  ],
}
