'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import api from '@/lib/api'
import CactoThinking from '@/components/icons/CactoThinking'
import { ArrowLeft } from 'lucide-react'

export default function ChatPage() {
  const params = useParams()
  const router = useRouter()
  const assistantId = Number(params.id)
  const [assistant, setAssistant] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [messages, setMessages] = useState<{role:'user'|'assistant', content: string}[]>([])
  const [input, setInput] = useState('')

  useEffect(() => {
    (async () => {
      try {
        const data = await api.getAssistant(assistantId)
        setAssistant(data)
      } catch {}
      setIsLoading(false)
    })()
  }, [assistantId])

  const send = async () => {
    if (!input.trim()) return
    const userMsg = { role: 'user' as const, content: input }
    setMessages((m) => [...m, userMsg])
    setInput('')
    try {
      const res = await api.query(assistantId, userMsg.content)
      const reply = typeof res === 'string' ? res : (res?.answer || JSON.stringify(res))
      setMessages((m) => [...m, { role: 'assistant', content: reply }])
    } catch (e) {
      setMessages((m) => [...m, { role: 'assistant', content: "Erro ao consultar a IA." }])
    }
  }

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <CactoThinking size={80} />
          <p className="text-text-secondary mt-4">Carregando assistente...</p>
        </div>
      </div>
    )
  }

  if (!assistant) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-text-primary mb-2">Assistente não encontrado</h2>
          <Button onClick={() => router.push('/dashboard')}>Voltar ao Dashboard</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col">
      <div className="bg-surface border-b border-border px-6 py-3 flex items-center justify-between">
        <button onClick={() => router.push('/dashboard')} className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-smooth">
          <ArrowLeft className="w-4 h-4" /><span>Voltar</span>
        </button>
        <div className="text-sm text-text-secondary">{assistant?.name}</div>
        <div />
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'text-right' : 'text-left'}>
            <div className={m.role === 'user'
              ? 'inline-block bg-accent text-white px-3 py-2 rounded-lg'
              : 'inline-block bg-surface border border-border px-3 py-2 rounded-lg'}>
              {m.content}
            </div>
          </div>
        ))}
        {messages.length === 0 && (
          <p className="text-text-tertiary text-sm">Mande uma mensagem para começar.</p>
        )}
      </div>

      <div className="border-t border-border p-4 flex gap-2">
        <input className="flex-1 px-3 py-2 bg-surface border border-border rounded-lg text-text-primary"
          placeholder="Pergunte algo..." value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} />
        <Button onClick={send}>Enviar</Button>
      </div>
    </div>
  )
}
