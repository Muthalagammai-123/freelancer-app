import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({ className, showText = true }) {
  return (
    <Link to="/" className={cn('flex items-center gap-2 font-bold', className)}>
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-purple-700 shadow-lg shadow-purple-600/40">
        <Sparkles className="h-5 w-5 text-white" />
      </div>
      {showText && <span className="gradient-text text-xl">TalentStage</span>}
    </Link>
  )
}
