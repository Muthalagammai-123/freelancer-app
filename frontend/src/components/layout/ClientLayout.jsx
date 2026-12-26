import { LayoutDashboard, MessageSquare, Wallet, Users, Sparkles } from 'lucide-react'
import { DashboardShell } from './DashboardShell'

const links = [
  { to: '/client', icon: LayoutDashboard, label: 'Hiring Hub', end: true },
  { to: '/messages', icon: MessageSquare, label: 'Freelancer chat' },
  { to: '/payments', icon: Wallet, label: 'Payments' },
  { to: '/ai', icon: Sparkles, label: 'AI hiring' },
  { to: '/community', icon: Users, label: 'Community' },
]

export function ClientLayout() {
  return <DashboardShell links={links} />
}
