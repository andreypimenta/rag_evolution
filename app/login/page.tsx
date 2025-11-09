'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import CactoThinking from '@/components/icons/CactoThinking'
import { useAuth } from '@/hooks/useAuth'

export default function LoginPage() {
  const router = useRouter()
  const { login, error, isLoading, clearError } = useAuth()

  const onSubmit = async (e: any) => {
    e.preventDefault()
    clearError()
    const form = new FormData(e.currentTarget)
    const email = String(form.get('email') || '')
    const password = String(form.get('password') || '')
    try {
      await login(email, password)
      router.push('/dashboard')
    } catch {}
  }

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4"><CactoThinking size={64} /></div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Bem-vindo de volta</h1>
          <p className="text-text-secondary">Entre na sua conta para continuar</p>
        </div>
        <div className="bg-surface border border-border rounded-xl p-8 shadow-sm">
          <form onSubmit={onSubmit} className="space-y-4">
            {error && <div className="bg-red-50 border border-red-200 text-error px-4 py-3 rounded-lg text-sm">{error}</div>}
            <Input name="email" label="Email" type="email" placeholder="seu@email.com" required />
            <Input name="password" label="Senha" type="password" placeholder="••••••••" required />
            <Button type="submit" variant="primary" className="w-full" isLoading={isLoading}>Entrar</Button>
          </form>
          <div className="text-center mt-4 text-sm">
            <span className="text-text-secondary">Não tem uma conta? </span>
            <Link href="/signup" className="text-accent hover:text-accent-hover font-medium">Criar conta grátis</Link>
          </div>
        </div>
        <div className="text-center mt-6">
          <Link href="/" className="text-text-secondary hover:text-text-primary text-sm">← Voltar para home</Link>
        </div>
      </div>
    </div>
  )
}
