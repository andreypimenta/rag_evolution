'use client'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import CactoThinking from '@/components/icons/CactoThinking'
import { ArrowRight, Sparkles, MessageSquare } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-background">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16">
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 bg-accent-light text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Plataforma RAG Multi-Tenant</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-text-primary mb-6 tracking-tight">
            Crie assistentes de IA<br />
            <span className="text-gradient">em minutos</span>
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-10">
            Plataforma completa para criar assistentes inteligentes com seus próprios documentos.
            Busca avançada, agents autônomos e integração via API.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup"><Button variant="primary" size="lg" className="group">
              Começar Gratuitamente
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button></Link>
            <Link href="/login"><Button variant="secondary" size="lg">Entrar</Button></Link>
          </div>
        </div>

        <div className="mt-20 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-cacto/20 blur-3xl" />
            <div className="relative bg-surface border border-border rounded-2xl p-8 shadow-xl">
              <CactoThinking size={120} />
              <p className="text-center mt-4 text-text-secondary text-sm">IA pensando...</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {[
            { title: "Multi-Assistentes", desc: "Crie e gerencie vários assistentes personalizados." },
            { title: "RAG completo", desc: "Upload de arquivos, busca híbrida e contexto persistente." },
            { title: "Agent Autônomo", desc: "Ferramentas dinâmicas e cache para reduzir custos." },
          ].map((f) => (
            <div key={f.title} className="bg-surface border border-border rounded-xl p-6 hover:shadow-md transition-smooth">
              <div className="w-12 h-12 bg-accent-light rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-1">{f.title}</h3>
              <p className="text-text-secondary">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
