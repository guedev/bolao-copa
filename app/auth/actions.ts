'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    redirect('/login?error=Preencha+todos+os+campos')
  }

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    redirect(`/login?error=${encodeURIComponent('Credenciais inválidas')}`)
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

export async function register(formData: FormData) {
  const supabase = await createClient()

  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const dob = formData.get('dob') as string
  const password = formData.get('password') as string
  const confirmPassword = formData.get('confirmPassword') as string
  const terms = formData.get('terms')

  if (!name || !email || !dob || !password || !confirmPassword || !terms) {
    redirect('/register?error=Preencha+todos+os+campos+e+aceite+os+termos')
  }

  if (password !== confirmPassword) {
    redirect('/register?error=As+senhas+não+conferem')
  }

  // Validação de Idade Maior de 18 anos
  const birthDate = new Date(dob)
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const m = today.getMonth() - birthDate.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }

  if (age < 18) {
    redirect('/register?error=Você+precisa+ter+mais+de+18+anos+para+participar')
  }

  // Raw user metadata leva o campo nome para que a Database Trigger já salve direto na Tabela _profiles_.
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name: name,
        dob: dob,
      }
    }
  })

  if (error) {
    redirect(`/register?error=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/', 'layout')
  redirect('/login?success=Cadastro+realizado!+Acesse+seu+e-mail+para+confirmar+seu+registro.')
}

export async function updateProfile(formData: FormData) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const name = formData.get('name') as string
  const pix_key = formData.get('pix_key') as string

  if (!name) {
    redirect('/profile?error=Nome+é+obrigatório')
  }

  const { error } = await supabase
    .from('profiles')
    .update({ name, pix_key })
    .eq('id', user.id)

  if (error) {
    redirect(`/profile?error=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/profile')
  revalidatePath('/', 'layout')
  redirect('/profile?success=Perfil+atualizado+com+sucesso')
}

export async function signout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  
  revalidatePath('/', 'layout')
  redirect('/login')
}
