import { FloatingNav } from '@/components/layout/floating-nav'
import { GradientBackground } from '@/components/layout/gradient-background'

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-dvh">
      <GradientBackground />
      {children}
      <FloatingNav />
    </div>
  )
}
