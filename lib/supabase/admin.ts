import { createClient } from '@supabase/supabase-js'

// Cliente Supabase dedicado a operações Administrativas e de processamento de filas (Cron/Workers).
// Este cliente USA a Service Role Key, então ignorará as regras de ROW LEVEL SECURITY e nunca deverá expor sessões para o Browser ou Clients.

export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
