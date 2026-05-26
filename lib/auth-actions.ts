'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function signIn(email: string, password: string) {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    // Log failed login attempt for HIPAA audit
    await logAuditEvent('FAILED_LOGIN', 'auth', null, { email })
    return { error: error.message }
  }

  // Log successful login
  await logAuditEvent('LOGIN', 'auth', data.user.id)

  // Update last_login_at
  await supabase
    .from('profiles')
    .update({ last_login_at: new Date().toISOString() })
    .eq('id', data.user.id)

  revalidatePath('/', 'layout')
  return { success: true }
}

export async function signUp(
  email: string,
  password: string,
  firstName: string,
  lastName: string,
  tenantName: string
) {
  const supabase = await createClient()

  // First create the tenant
  const { data: tenant, error: tenantError } = await supabase
    .from('tenants')
    .insert({
      name: tenantName,
      slug: tenantName.toLowerCase().replace(/\s+/g, '-'),
    })
    .select()
    .single()

  if (tenantError) {
    return { error: 'Failed to create organization' }
  }

  // Create the user with metadata
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo:
        process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
        `${process.env.NEXT_PUBLIC_SITE_URL || ''}/auth/callback`,
      data: {
        first_name: firstName,
        last_name: lastName,
        tenant_id: tenant.id,
        role: 'ADMIN', // First user is admin
      },
    },
  })

  if (error) {
    // Rollback tenant creation
    await supabase.from('tenants').delete().eq('id', tenant.id)
    return { error: error.message }
  }

  return { success: true }
}

export async function signOut() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    await logAuditEvent('LOGOUT', 'auth', user.id)
  }

  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/auth/login')
}

export async function getUser() {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    return null
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return { ...user, profile }
}

export async function getCurrentProfile() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: profile } = await supabase
    .from('profiles')
    .select('*, tenants(*)')
    .eq('id', user.id)
    .single()

  return profile
}

async function logAuditEvent(
  action: string,
  entityType: string,
  entityId: string | null,
  metadata: Record<string, unknown> = {}
) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Get tenant_id from profile if user exists
  let tenantId = null
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('tenant_id')
      .eq('id', user.id)
      .single()
    tenantId = profile?.tenant_id
  }

  await supabase.from('audit_logs').insert({
    tenant_id: tenantId,
    user_id: user?.id || null,
    entity_type: entityType,
    entity_id: entityId,
    action: action as 'LOGIN' | 'LOGOUT' | 'FAILED_LOGIN',
    metadata,
  })
}
