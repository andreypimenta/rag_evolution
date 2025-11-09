'use client'
import { useEffect, useState } from 'react'
import Button from '@/components/ui/Button'
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import api from '@/lib/api'
import { Plus, MessageSquare } from 'lucide-react'
import { useRouter } from 'next/navigation'

type Assistant = {
  id: number
  name: string
  description?: string
  total_messages?: number
  created_at?: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [assistants, setAssistants] = useState<Assistant[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    (async () => {
      try {
        const data = await api.getAssistants()
        setAssistants(data || [])
      } finally {
        setIsLoading(false)
      }
    })()
  }, [])

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3].map(i => <div key={i} className="h-48 bg-gray-200 rounded-xl" />)}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Meus Assistentes</h1>
          <p className="text-text-secondary">Gerencie seus assistentes de IA personalizados</p>
        </div>
        <Button variant="primary" onClick={() => router.push('/dashboard/assistants/new')} className="flex items-center space-x-2">
          <Plus className="w-5 h-5" /><span>Novo Assistente</span>
        </Button>
      </div>

      {assistants.length === 0 ? (
        <Card className="text-center py-12">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-accent-light rounded-full flex items-center justify-center">
              <MessageSquare className="w-8 h-8 text-accent" />
            </div>
          </div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">Nenhum assistente ainda</h3>
          <p className="text-text-secondary mb-6 max-w-md mx-auto">
            Crie seu primeiro assistente para começar a fazer perguntas sobre seus documentos.
          </p>
          <Button variant="primary" onClick={() => router.push('/dashboard/assistants/new')}>Criar Primeiro Assistente</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assistants.map((a) => (
            <Card key={a.id} hover className="cursor-pointer" onClick={() => router.push(`/dashboard/chat/${a.id}`)}>
              <CardHeader>
                <CardTitle>{a.name}</CardTitle>
                <CardDescription>{a.description || 'Sem descrição'}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-text-tertiary">{a.total_messages || 0} mensagens</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
