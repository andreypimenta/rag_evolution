'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Card from '@/components/ui/Card'
import api from '@/lib/api'
import { ArrowLeft, Sparkles } from 'lucide-react'

export default function NewAssistantPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    llm_provider: 'groq',
    llm_model: 'llama-3.3-70b-versatile',
    system_prompt: 'Você é um assistente útil e prestativo.',
    temperature: 0.7,
    max_tokens: 2000,
    use_agent: true,
    use_cache: true,
  })

  const onSubmit = async (e: any) => {
    e.preventDefault()
    setIsLoading(true); setError('')
    try {
      const assistant = await api.createAssistant(formData)
      router.push(`/dashboard/chat/${assistant.id}`)
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Erro ao criar assistente')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen p-8">
      <button onClick={() => router.back()} className="flex items-center space-x-2 text-text-secondary hover:text-text-primary mb-6 transition-smooth">
        <ArrowLeft className="w-4 h-4" /><span>Voltar</span>
      </button>
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-accent-light rounded-lg flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Criar Novo Assistente</h1>
            <p className="text-text-secondary">Configure seu assistente personalizado</p>
          </div>
        </div>
        <Card>
          <form onSubmit={onSubmit} className="space-y-6">
            {error && <div className="bg-red-50 border border-red-200 text-error px-4 py-3 rounded-lg text-sm">{error}</div>}
            <div className="space-y-4">
              <Input label="Nome do Assistente" placeholder="Assistente Médico" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Descrição</label>
                <textarea className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-smooth"
                  placeholder="Assistente especializado em análise de laudos..." rows={3} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Provider</label>
                <select className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-smooth"
                  value={formData.llm_provider} onChange={(e) => setFormData({ ...formData, llm_provider: e.target.value })}>
                  <option value="groq">Groq</option>
                  <option value="openai">OpenAI</option>
                  <option value="anthropic">Anthropic</option>
                  <option value="google">Google</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Modelo</label>
                <input className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder:text-text-tertiary"
                  value={formData.llm_model} onChange={(e) => setFormData({ ...formData, llm_model: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Temperature" type="number" step="0.1" value={formData.temperature as any} onChange={(e) => setFormData({ ...formData, temperature: Number(e.target.value) })} />
              <Input label="Max tokens" type="number" value={formData.max_tokens as any} onChange={(e) => setFormData({ ...formData, max_tokens: Number(e.target.value) })} />
            </div>
            <div className="flex justify-end">
              <Button type="submit" variant="primary" isLoading={isLoading}>Criar</Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}
