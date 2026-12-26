import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Briefcase, Building2 } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { Logo } from '@/components/shared/Logo'
import { useAuth } from '@/contexts/AuthContext'

export function RoleSelectionPage() {
  const { setRole, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  if (!isAuthenticated) {
    navigate('/login')
    return null
  }

  const choose = async (role) => {
    await setRole(role)
    navigate(role === 'freelancer' ? '/freelancer' : '/client')
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <Logo className="mb-10" />
      <h1 className="text-2xl font-bold sm:text-3xl">How will you use TalentStage?</h1>
      <p className="mt-2 text-[hsl(var(--muted-foreground))]">Choose your role to personalize your experience</p>
      <div className="mt-10 grid w-full max-w-2xl gap-6 sm:grid-cols-2">
        <motion.button type="button" whileHover={{ scale: 1.02 }} onClick={() => choose('freelancer')}>
          <GlassCard className="h-full cursor-pointer text-left">
            <Briefcase className="mb-4 h-10 w-10 text-purple-400" />
            <h2 className="text-xl font-bold">Freelancer</h2>
            <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
              Find projects, build your portfolio, and get paid securely.
            </p>
          </GlassCard>
        </motion.button>
        <motion.button type="button" whileHover={{ scale: 1.02 }} onClick={() => choose('client')}>
          <GlassCard className="h-full cursor-pointer text-left">
            <Building2 className="mb-4 h-10 w-10 text-purple-400" />
            <h2 className="text-xl font-bold">Client</h2>
            <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
              Post projects, hire talent, and manage milestones with AI matching.
            </p>
          </GlassCard>
        </motion.button>
      </div>
    </div>
  )
}
