import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, FileText, BadgeCheck, Wallet, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/shared/GlassCard'
import { AnimatedCounter } from '@/components/shared/AnimatedCounter'
import { stats, features, testimonials, pricingPlans } from '@/data/mockData'

const iconMap = { Sparkles, FileText, BadgeCheck, Wallet }

export function LandingPage() {
  return (
    <>
      <section className="relative overflow-hidden px-4 pb-24 pt-16 sm:px-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(139,92,246,0.3),_transparent_55%)]" />
        <div className="relative mx-auto max-w-5xl text-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1 text-sm text-purple-300"
          >
            Upwork × Fiverr × LinkedIn — reimagined with AI
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl"
          >
            Hire Smart. Work Smarter with <span className="gradient-text">AI</span>.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-[hsl(var(--muted-foreground))]"
          >
            TalentStage connects world-class freelancers with clients through AI matching, smart proposals, and secure payments.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <Link to="/signup?role=client"><Button size="lg" className="gradient-btn">Find Talent <ArrowRight className="h-4 w-4" /></Button></Link>
            <Link to="/signup?role=freelancer"><Button size="lg" variant="outline">Become Freelancer</Button></Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {stats.map((s) => (
              <GlassCard key={s.label} hover className="p-4 text-center">
                <p className="text-2xl font-bold text-purple-300">
                  <AnimatedCounter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">{s.label}</p>
              </GlassCard>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="features" className="border-t border-white/10 px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold">Built for modern freelance work</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => {
              const Icon = iconMap[f.icon]
              return (
                <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                  <GlassCard>
                    <Icon className="mb-3 h-8 w-8 text-purple-400" />
                    <h3 className="font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">{f.desc}</p>
                  </GlassCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="testimonials" className="border-t border-white/10 px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold">Trusted by thousands</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <GlassCard>
                  <p className="text-sm italic text-[hsl(var(--muted-foreground))]">&ldquo;{t.text}&rdquo;</p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-600 text-sm font-bold">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-medium">{t.name}</p>
                      <p className="text-xs text-[hsl(var(--muted-foreground))]">{t.role}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="border-t border-white/10 px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-bold">Simple, transparent pricing</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {pricingPlans.map((plan) => (
              <GlassCard key={plan.name} className={plan.popular ? 'ring-2 ring-purple-500/50' : ''}>
                {plan.popular && <span className="text-xs font-medium text-purple-400">Most popular</span>}
                <h3 className="mt-2 text-xl font-bold">{plan.name}</h3>
                <p className="mt-2 text-3xl font-bold">${plan.price}<span className="text-sm font-normal opacity-60">/mo</span></p>
                <ul className="mt-6 space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-emerald-400" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/signup" className="mt-6 block"><Button className="w-full gradient-btn">Get started</Button></Link>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
