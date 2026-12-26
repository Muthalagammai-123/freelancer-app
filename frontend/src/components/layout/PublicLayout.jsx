import { Outlet, Link } from 'react-router-dom'
import { Logo } from '@/components/shared/Logo'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/AuthContext'
import { Footer } from './Footer'

export function PublicLayout() {
  const { isAuthenticated, isFreelancer } = useAuth()
  const dashPath = isFreelancer ? '/freelancer' : '/client'

  return (
    <div className="min-h-screen flex flex-col">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[hsl(var(--background))]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Logo />
          <nav className="hidden gap-8 text-sm text-[hsl(var(--muted-foreground))] md:flex">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#testimonials" className="hover:text-foreground">Stories</a>
            <a href="#pricing" className="hover:text-foreground">Pricing</a>
          </nav>
          <div className="flex gap-2">
            {isAuthenticated ? (
              <Link to={dashPath}><Button className="gradient-btn">Dashboard</Button></Link>
            ) : (
              <>
                <Link to="/login"><Button variant="ghost">Log in</Button></Link>
                <Link to="/signup"><Button className="gradient-btn">Sign up</Button></Link>
              </>
            )}
          </div>
        </div>
      </header>
      <div className="flex-1 pt-16">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}
