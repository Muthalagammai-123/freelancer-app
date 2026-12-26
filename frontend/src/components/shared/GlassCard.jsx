import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function GlassCard({ children, className, hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
      className={cn('glass p-6', className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}
