import { LayoutDashboard, User, UserPlus, Briefcase, MessageSquare, Wallet, Users, Sparkles } from 'lucide-react'
import { DashboardShell } from './DashboardShell'

const links = [
  { to: '/freelancer', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/freelancer/portfolio', icon: User, label: 'Portfolio' },
  { to: '/freelancer/portfolio/create', icon: UserPlus, label: 'Create Portfolio' },
  { to: '/freelancer/projects', icon: Briefcase, label: 'Browse Projects' },
  { to: '/messages', icon: MessageSquare, label: 'Messages' },
  { to: '/payments', icon: Wallet, label: 'Payments' },
  { to: '/community', icon: Users, label: 'Community' },
  { to: '/ai', icon: Sparkles, label: 'AI Features' },
]

export function FreelancerLayout() {
  return <DashboardShell links={links} />
}
