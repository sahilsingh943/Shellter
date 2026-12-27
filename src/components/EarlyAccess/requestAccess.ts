import { supabase } from '../Auth/supabase'
import type { SystemId } from './earlyAccessData'

interface AccessRequest {
  name: string
  email: string
  system: SystemId
  version: string
  purpose: string
}

/** Resolves to true once the request is stored. The function behind it also emails the visitor and the owner. */
export async function requestAccess(request: AccessRequest) {
  if (!supabase) return false
  const { error } = await supabase.functions.invoke('request-access', { body: request })
  return !error
}
