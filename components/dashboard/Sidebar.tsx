'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import CactoThinking from '@/components/icons/CactoThinking'
import { LayoutDashboard, Settings, LogOut, User } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'

const navigation = [
  { name: 'Assistentes', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Configurações', href: '/dashboard/settings', icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <div className="flex flex-col w-64 bg-surface border-r border-border h-screen sticky top-0">
      <div className="flex items-center space-x-2 px-6 py-4 border-b border-border">
        <CactoThinking size={32} />
        <span className="text-lg font-semibold text-text-primary">Cacto AI</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center space-x-3 px-3 py-2 rounded-lg transition-smooth',
                isActive
                  ? 'bg-accent-light text-accent font-medium'
                  : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-border p-4">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-10 h-10 bg-accent-light rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-accent" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text-primary truncate">{user?.full_name || 'Usuário'}</p>
            <p className="text-xs text-text-tertiary truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center space-x-2 w-full px-3 py-2 text-text-secondary hover:bg-gray-100 hover:text-text-primary rounded-lg transition-smooth text-sm"
        >
          <LogOut className="w-4 h-4" />
          <span>Sair</span>
        </button>
      </div>
    </div>
  )
}
