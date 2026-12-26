import { Logo } from '@/components/shared/Logo'
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[hsl(var(--card))]/50 py-12">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-[hsl(var(--muted-foreground))]">
            The AI-powered marketplace for top freelance talent.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">For talent</h4>
          <ul className="mt-3 space-y-2 text-sm text-[hsl(var(--muted-foreground))]">
            <li><Link to="/signup" className="hover:text-purple-400">Become a freelancer</Link></li>
            <li><Link to="/freelancer/projects" className="hover:text-purple-400">Find projects</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">For clients</h4>
          <ul className="mt-3 space-y-2 text-sm text-[hsl(var(--muted-foreground))]">
            <li><Link to="/signup" className="hover:text-purple-400">Post a project</Link></li>
            <li><Link to="/ai" className="hover:text-purple-400">AI matching</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Company</h4>
          <ul className="mt-3 space-y-2 text-sm text-[hsl(var(--muted-foreground))]">
            <li><a href="#features">About</a></li>
            <li><a href="#pricing">Pricing</a></li>
          </ul>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-[hsl(var(--muted-foreground))]">
        © {new Date().getFullYear()} TalentStage. All rights reserved.
      </p>
    </footer>
  )
}
