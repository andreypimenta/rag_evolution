'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import CactoThinking from '@/components/icons/CactoThinking'
import { useAuth } from '@/hooks/useAuth'
import { useState } from 'react'

export default function SignupPage() {
  const router = useRouter()
  const { signup, error, isLoading, clearError } = useAuth()
  const [formErrors, setFormErrors] = useState<Record<string,string>>({})

  const onSubmit = async (e: any) => {
    e.preventDefault()
    clearError()
    const form = new FormData(e.currentTarget)
    const fullName = String(form.get('fullName') || '')
    const email = String(form.get('email') || '')
    const password = String(form.get('password') || '')
    const confirmPassword = String(form.get('confirmPassword') || '')

    const errs: Record<string,string> = {}
    if (fullName.length < 3) errs.fullName = 'Nome deve ter pelo menos 3 caracteres'
    if (password.length < 6) errs.password = 'Senha deve ter pelo menos 6 caracteres'
    if (password !== confirmPassword) errs.confirmPassword = 'Senhas não conferem'
    setFormErrors(errs)
    if (Object.keys(errs).length) return

    try {
      await signup(email, password, fullName)
      router.push('/dashboard')
    } catch {}
  }

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4"><CactoThinking size={64} /></div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Crie sua conta</h1>
          <p className="text-text-secondary">Comece a criar seus assistentes de IA</p>
        </div>
        <div className="bg-surface border border-border rounded-xl p-8 shadow-sm">
          <form onSubmit={onSubmit} className="space-y-4">
            {error && <div className="bg-red-50 border border-red-200 text-error px-4 py-3 rounded-lg text-sm">{error}</div>}
            <Input name="fullName" label="Nome Completo" placeholder="João Silva" error={formErrors.fullName} required />
            <Input name="email" label="Email" type="email" placeholder="seu@email.com" required />
            <Input name="password" label="Senha" type="password" placeholder="••••••••" helperText="Mínimo de 6 caracteres" error={formErrors.password} required />
            <Input name="confirmPassword" label="Confirmar Senha" type="password" placeholder="••••••••" error={formErrors.confirmPassword} required />
            <Button type="submit" variant="primary" className="w-full" isLoading={isLoading}>Criar Conta</Button>
          </form>
          <p className="text-xs text-text-tertiary text-center mt-4">
            Ao criar uma conta, você concorda com nossos <span className="underline">Termos</span> e <span className="underline">Privacidade</span>.
          </p>
        </div>
        <div className="text-center mt-6">
          <Link href="/" className="text-text-secondary hover:text-text-primary text-sm">← Voltar para home</Link>
        </div>
      </div>
    </div>
  )
}
