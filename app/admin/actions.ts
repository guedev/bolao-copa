'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function updatePoolSettings(formData: FormData) {
  const supabase = await createClient()

  // Verificar admin
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')
  
  const { data: profile } = await supabase.from('profiles').select('is_admin').eq('id', user.id).single()
  if (!profile?.is_admin) throw new Error('Acesso negado')

  const updates = [
    { key: 'enrollment_fee', value: Number(formData.get('enrollment_fee')) },
    { key: 'score_exact', value: Number(formData.get('score_exact')) },
    { key: 'score_winner', value: Number(formData.get('score_winner')) },
    { key: 'prize_app_tax', value: Number(formData.get('prize_app_tax')) / 100 },
    { 
      key: 'prize_distribution', 
      value: { 
        '1st': Number(formData.get('prize_1st')) / 100, 
        '2nd': Number(formData.get('prize_2nd')) / 100, 
        '3rd': Number(formData.get('prize_3rd')) / 100 
      } 
    }
  ]

  for (const update of updates) {
    const { error } = await supabase
      .from('settings')
      .upsert({ key: update.key, value: update.value as any })
    
    if (error) {
      console.error(`Erro ao atualizar ${update.key}:`, error)
    }
  }

  revalidatePath('/admin')
  revalidatePath('/rules')
  revalidatePath('/dashboard')
  revalidatePath('/')
  
  return { success: true }
}
