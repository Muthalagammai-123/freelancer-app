import { useState } from 'react'
import { NavLink, Outlet, Navigate } from 'react-router-dom'
import { Menu, Moon, Sun, Search, LogOut } from 'lucide-react'
import { Logo } from '@/components/shared/Logo'
import { PageTransition } from '@/components/shared/PageTransition'
import { CommandMenu } from './CommandMenu'
import { NotificationDropdown } from './NotificationDropdown'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useAuth } from '@/contexts/AuthContext'
import { useTheme } from '@/contexts/ThemeContext'
import { cn } from '@/lib/utils'

export function DashboardShell({ links }) {
  const { user, logout, isAuthenticated } = useAuth()
  const { toggleTheme, isDark } = useTheme()
  const [cmdOpen, setCmdOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (!user?.role) return <Navigate to="/role-selection" replace />

  return (
    <div className="flex min-h-screen">
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-white/10 bg-[hsl(var(--card))]/90 backdrop-blur-xl transition-transform lg:static lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="border-b border-white/10 p-5">
          <Logo />
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {links.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive ? 'bg-purple-500/20 text-purple-300' : 'text-[hsl(var(--muted-foreground))] hover:bg-white/5'
                )
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/10 p-3">
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[hsl(var(--muted-foreground))] hover:bg-white/5"
          >
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <button type="button" className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMobileOpen(false)} aria-label="Close menu" />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-white/10 bg-[hsl(var(--background))]/80 px-4 backdrop-blur-xl lg:px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="hidden flex-1 max-w-md items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-[hsl(var(--muted-foreground))] hover:bg-white/10 sm:flex"
          >
            <Search className="h-4 w-4" />
            Search...
            <kbd className="ml-auto text-xs opacity-60">⌘K</kbd>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <NotificationDropdown />
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Avatar className="h-8 w-8">
              <AvatarFallback name={user?.name} />
            </Avatar>
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-6">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
      </div>
      <CommandMenu open={cmdOpen} onOpenChange={setCmdOpen} />
    </div>
  )
}
