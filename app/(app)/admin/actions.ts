'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export type ActionState = { error: string, success: boolean }

export async function createGame(prevState: ActionState, formData: FormData): Promise<ActionState> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Não autenticado', success: false }

  const { data: profile } = await supabase.from('profiles').select('is_admin').eq('id', user.id).single()
  if (!profile?.is_admin) return { error: 'Acesso negado', success: false }

  const teamHome = formData.get('team_home') as string
  const teamAway = formData.get('team_away') as string
  const matchDate = formData.get('match_date') as string
  const round = parseInt(formData.get('round') as string, 10) || 1

  if (!teamHome || !teamAway || !matchDate) {
    return { error: 'Preencha todos os campos obrigatórios', success: false }
  }

  const { error } = await supabase.from('games').insert({
    team_home: teamHome,
    team_away: teamAway,
    match_date: new Date(matchDate).toISOString(),
    round,
    status: 'SCHEDULED'
  })

  if (error) return { error: error.message, success: false }

  revalidatePath('/admin')
  revalidatePath('/dashboard')
  return { error: '', success: true }
}

export async function finishGame(prevState: ActionState, formData: FormData): Promise<ActionState> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Não autenticado', success: false }

  const { data: profile } = await supabase.from('profiles').select('is_admin').eq('id', user.id).single()
  if (!profile?.is_admin) return { error: 'Acesso negado', success: false }

  const gameId = formData.get('game_id') as string
  const scoreHomeInput = formData.get('score_home') as string
  const scoreAwayInput = formData.get('score_away') as string

  if (!scoreHomeInput || !scoreAwayInput || !gameId) {
    return { error: 'Valores vazios no placar', success: false }
  }

  const scoreHome = parseInt(scoreHomeInput, 10)
  const scoreAway = parseInt(scoreAwayInput, 10)

  if (isNaN(scoreHome) || isNaN(scoreAway) || scoreHome < 0 || scoreAway < 0) {
    return { error: 'Valores numéricos inválidos', success: false }
  }

  try {
    // Essa chamada evoca uma Function com SECURITY DEFINER no banco (Bypass na RLS de bets)
    const { error } = await supabase.rpc('process_finished_game', {
      p_game_id: gameId,
      p_score_home: scoreHome,
      p_score_away: scoreAway
    })
    
    if (error) {
      return { error: 'Falha fatal gravando no banco: ' + error.message, success: false }
    }
    
    // Atualiza todos os caches pertinentes para renovar a página estática
    revalidatePath('/admin')
    revalidatePath('/dashboard')
    revalidatePath('/ranking')
    
    return { error: '', success: true }
  } catch (err: any) {
    return { error: err.message, success: false }
  }
}

export async function togglePayment(prevState: ActionState, formData: FormData): Promise<ActionState> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Não autenticado', success: false }

  const { data: profile } = await supabase.from('profiles').select('is_admin').eq('id', user.id).single()
  if (!profile?.is_admin) return { error: 'Acesso negado', success: false }

  const targetUserId = formData.get('user_id') as string
  const hasPaidStr = formData.get('has_paid') as string
  const hasPaid = hasPaidStr === 'true'

  if (!targetUserId) {
    return { error: 'Usuário não informado', success: false }
  }

  const { error } = await supabase
    .from('profiles')
    .update({ has_paid: hasPaid })
    .eq('id', targetUserId)

  if (error) {
    return { error: error.message, success: false }
  }

  revalidatePath('/admin')
  return { error: '', success: true }
}
