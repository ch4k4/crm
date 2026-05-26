'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { ContactFormData, CompanyFormData, ProfileFormData } from './validations'
import type { AuditAction } from './types'

// Helper to log audit events
async function logAudit(
  action: AuditAction,
  entityType: string,
  entityId: string | null,
  oldValues?: Record<string, unknown> | null,
  newValues?: Record<string, unknown> | null
) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return

  const { data: profile } = await supabase
    .from('profiles')
    .select('tenant_id')
    .eq('id', user.id)
    .single()

  // Sanitize PHI data from audit logs
  const sanitize = (values: Record<string, unknown> | null | undefined) => {
    if (!values) return null
    const sanitized = { ...values }
    const phiFields = ['date_of_birth', 'insurance_id', 'medical_record']
    phiFields.forEach(field => {
      if (field in sanitized) {
        sanitized[field] = '[REDACTED]'
      }
    })
    return sanitized
  }

  await supabase.from('audit_logs').insert({
    tenant_id: profile?.tenant_id,
    user_id: user.id,
    entity_type: entityType,
    entity_id: entityId,
    action,
    old_values: sanitize(oldValues),
    new_values: sanitize(newValues),
  })
}

// CONTACTS CRUD
export async function getContacts() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('contacts')
    .select('*, company:companies(*), owner:profiles!contacts_owner_id_fkey(*)')
    .eq('is_deleted', false)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function getContact(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data, error } = await supabase
    .from('contacts')
    .select('*, company:companies(*), owner:profiles!contacts_owner_id_fkey(*)')
    .eq('id', id)
    .single()

  if (error) throw error

  // Log PHI access for HIPAA compliance
  if (data.date_of_birth || data.insurance_id || data.medical_record) {
    await logAudit('PHI_ACCESS', 'contacts', id, null, { accessed_by: user?.id })
  }

  return data
}

export async function createContact(formData: ContactFormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) throw new Error('Unauthorized')

  const { data: profile } = await supabase
    .from('profiles')
    .select('tenant_id')
    .eq('id', user.id)
    .single()

  const { data, error } = await supabase
    .from('contacts')
    .insert({
      ...formData,
      tenant_id: profile?.tenant_id,
      owner_id: user.id,
      created_by: user.id,
    })
    .select()
    .single()

  if (error) throw error

  await logAudit('CREATE', 'contacts', data.id, null, formData as Record<string, unknown>)
  revalidatePath('/contacts')
  return data
}

export async function updateContact(id: string, formData: ContactFormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) throw new Error('Unauthorized')

  // Get old values for audit
  const { data: oldData } = await supabase
    .from('contacts')
    .select('*')
    .eq('id', id)
    .single()

  const { data, error } = await supabase
    .from('contacts')
    .update({
      ...formData,
      updated_by: user.id,
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error

  await logAudit('UPDATE', 'contacts', id, oldData as Record<string, unknown>, formData as Record<string, unknown>)
  revalidatePath('/contacts')
  return data
}

export async function deleteContact(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) throw new Error('Unauthorized')

  // Soft delete only per HIPAA requirements
  const { error } = await supabase
    .from('contacts')
    .update({ is_deleted: true, updated_by: user.id })
    .eq('id', id)

  if (error) throw error

  await logAudit('DELETE', 'contacts', id)
  revalidatePath('/contacts')
}

// COMPANIES CRUD
export async function getCompanies() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('companies')
    .select('*, owner:profiles!companies_owner_id_fkey(*)')
    .eq('is_deleted', false)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function getCompany(id: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('companies')
    .select('*, owner:profiles!companies_owner_id_fkey(*)')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export async function createCompany(formData: CompanyFormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) throw new Error('Unauthorized')

  const { data: profile } = await supabase
    .from('profiles')
    .select('tenant_id')
    .eq('id', user.id)
    .single()

  const { data, error } = await supabase
    .from('companies')
    .insert({
      ...formData,
      tenant_id: profile?.tenant_id,
      owner_id: user.id,
      created_by: user.id,
    })
    .select()
    .single()

  if (error) throw error

  await logAudit('CREATE', 'companies', data.id, null, formData as Record<string, unknown>)
  revalidatePath('/companies')
  return data
}

export async function updateCompany(id: string, formData: CompanyFormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) throw new Error('Unauthorized')

  const { data: oldData } = await supabase
    .from('companies')
    .select('*')
    .eq('id', id)
    .single()

  const { data, error } = await supabase
    .from('companies')
    .update({
      ...formData,
      updated_by: user.id,
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error

  await logAudit('UPDATE', 'companies', id, oldData as Record<string, unknown>, formData as Record<string, unknown>)
  revalidatePath('/companies')
  return data
}

export async function deleteCompany(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) throw new Error('Unauthorized')

  const { error } = await supabase
    .from('companies')
    .update({ is_deleted: true, updated_by: user.id })
    .eq('id', id)

  if (error) throw error

  await logAudit('DELETE', 'companies', id)
  revalidatePath('/companies')
}

// PROFILE
export async function updateProfile(formData: ProfileFormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) throw new Error('Unauthorized')

  const { data, error } = await supabase
    .from('profiles')
    .update(formData)
    .eq('id', user.id)
    .select()
    .single()

  if (error) throw error

  revalidatePath('/settings')
  return data
}

export async function changePassword(currentPassword: string, newPassword: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) throw new Error('Unauthorized')

  // Verify current password
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email: user.email!,
    password: currentPassword,
  })

  if (signInError) {
    throw new Error('Current password is incorrect')
  }

  // Update password
  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  })

  if (error) throw error

  await logAudit('PASSWORD_CHANGE', 'profiles', user.id)
  return { success: true }
}

// SESSIONS
export async function getUserSessions() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return []

  const { data, error } = await supabase
    .from('user_sessions')
    .select('*')
    .eq('user_id', user.id)
    .eq('is_revoked', false)
    .order('last_active_at', { ascending: false })

  if (error) return []
  return data
}

export async function revokeSession(sessionId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) throw new Error('Unauthorized')

  const { error } = await supabase
    .from('user_sessions')
    .update({ is_revoked: true })
    .eq('id', sessionId)
    .eq('user_id', user.id)

  if (error) throw error

  revalidatePath('/settings')
}

// AUDIT LOGS
export async function getAuditLogs(limit = 50, offset = 0) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('audit_logs')
    .select('*, user:profiles(*)')
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) throw error
  return data
}

// DASHBOARD STATS
export async function getDashboardStats() {
  const supabase = await createClient()

  const [contacts, companies, recentContacts, recentActivities] = await Promise.all([
    supabase.from('contacts').select('id, status', { count: 'exact' }).eq('is_deleted', false),
    supabase.from('companies').select('id', { count: 'exact' }).eq('is_deleted', false),
    supabase.from('contacts').select('*').eq('is_deleted', false).order('created_at', { ascending: false }).limit(5),
    supabase.from('audit_logs').select('*, user:profiles(first_name, last_name)').order('created_at', { ascending: false }).limit(10),
  ])

  const statusCounts = {
    LEAD: 0,
    CUSTOMER: 0,
    PROSPECT: 0,
    ACTIVE: 0,
    INACTIVE: 0,
  }

  contacts.data?.forEach(c => {
    if (c.status && statusCounts[c.status as keyof typeof statusCounts] !== undefined) {
      statusCounts[c.status as keyof typeof statusCounts]++
    }
  })

  return {
    totalContacts: contacts.count || 0,
    totalCompanies: companies.count || 0,
    statusCounts,
    recentContacts: recentContacts.data || [],
    recentActivities: recentActivities.data || [],
  }
}
