import { createClient } from '@/lib/supabase/server'

export interface PoolSettings {
  enrollment_fee: number;
  score_exact: number;
  score_winner: number;
  prize_app_tax: number;
  prize_distribution: {
    '1st': number;
    '2nd': number;
    '3rd': number;
  };
}

export async function getSettings(): Promise<PoolSettings> {
  const supabase = await createClient()
  const { data } = await supabase.from('settings').select('*')
  
  const settings: any = {}
  data?.forEach(item => {
    settings[item.key] = item.value
  })

  // Fallback para valores padrão caso o banco esteja vazio/erro
  return {
    enrollment_fee: settings.enrollment_fee ?? 50,
    score_exact: settings.score_exact ?? 2,
    score_winner: settings.score_winner ?? 1,
    prize_app_tax: settings.prize_app_tax ?? 0.1,
    prize_distribution: settings.prize_distribution ?? { '1st': 0.5, '2nd': 0.3, '3rd': 0.2 }
  }
}
