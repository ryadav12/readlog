import { supabase } from './supabase'

export async function getEntries({ type, status, search } = {}) {
  let query = supabase
    .from('entries')
    .select('*')
    .order('date', { ascending: false })

  if (type) query = query.eq('type', type)
  if (status) query = query.eq('status', status)
  if (search) query = query.ilike('title', `%${search}%`)

  const { data, error } = await query
  if (error) throw error
  return data
}

export async function getEntriesByDateRange(start, end) {
  const { data, error } = await supabase
    .from('entries')
    .select('*')
    .gte('date', start)
    .lte('date', end)
    .order('date', { ascending: true })

  if (error) throw error
  return data
}

export async function addEntry(entry) {
  const { data, error } = await supabase
    .from('entries')
    .insert(entry)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateEntry(id, updates) {
  const { data, error } = await supabase
    .from('entries')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteEntry(id) {
  const { error } = await supabase
    .from('entries')
    .delete()
    .eq('id', id)

  if (error) throw error
}
