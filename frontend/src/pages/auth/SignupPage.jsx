import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input, Label } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Logo } from '@/components/shared/Logo'
import { useAuth } from '@/contexts/AuthContext'

export function SignupPage() {
  const [searchParams] = useSearchParams()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { signup, loading, setRole } = useAuth()
  const navigate = useNavigate()
  const presetRole = searchParams.get('role')

  useEffect(() => {
    if (presetRole) sessionStorage.setItem('talentstage-preset-role', presetRole)
  }, [presetRole])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await signup({ name, email, password })
      const role = sessionStorage.getItem('talentstage-preset-role')
      if (role === 'freelancer' || role === 'client') {
        setRole(role)
        sessionStorage.removeItem('talentstage-preset-role')
        navigate(role === 'freelancer' ? '/freelancer' : '/client')
      } else {
        navigate('/role-selection')
      }
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-12">
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
        <div className="mb-8 flex justify-center"><Logo /></div>
        <Card>
          <CardHeader>
            <CardTitle>Create your account</CardTitle>
            <CardDescription>Join thousands of freelancers and clients</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Full name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1" required />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1" required />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1" required />
              </div>
              {error && <p className="text-sm text-red-400">{error}</p>}
              <Button type="submit" className="w-full gradient-btn" disabled={loading}>
                {loading ? 'Creating...' : 'Continue'}
              </Button>
            </form>
            <p className="mt-4 text-center text-sm text-[hsl(var(--muted-foreground))]">
              Have an account? <Link to="/login" className="text-purple-400 hover:underline">Log in</Link>
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
