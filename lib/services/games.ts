import { createClient } from '@/lib/supabase/server'
import { type Game } from '@/lib/types'

export async function getGames(): Promise<Game[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('games')
    .select('*')
    .order('match_date', { ascending: true })

  if (error) {
    console.error('Error fetching games:', error)
    return []
  }

  return data as Game[]
}

export async function getGameById(id: string): Promise<Game | null> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('games')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error(`Error fetching game ${id}:`, error)
    return null
  }

  return data as Game
}
