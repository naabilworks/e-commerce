import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Award, Users, Globe, Leaf } from 'lucide-react'
import { PageTransition } from '@/components/layout/PageTransition'

export default function About() {
  const values = [
    {
      icon: Leaf,
      title: 'Sustainable',
      description: 'Every piece is crafted with responsibly sourced materials, designed to minimize environmental impact without compromising quality.'
    },
    {
      icon: Award,
      title: 'Timeless Design',
      description: 'We believe in creating furniture that transcends trends. Pieces that look as good in ten years as they do today.'
    },
    {
      icon: Users,
      title: 'Craftsman First',
      description: 'Our network of artisans brings decades of expertise to every product, ensuring unmatched attention to detail.'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'From Jakarta to New York, we ship our curated collection worldwide with care and precision.'
    }
  ]

  return (
    <PageTransition>
      <div className="min-h-screen bg-background pb-16">
        {/* Breadcrumb */}
        <div className="pt-24 pb-6 px-6">
          <div className="mx-auto max-w-7xl">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-[13px] text-muted/70 hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
              Back to home
            </Link>
          </div>
        </div>

        {/* Hero About */}
        <div className="px-6 pb-16">
          <div className="mx-auto max-w-4xl text-center">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted"
            >
              <span className="h-px w-6 bg-accent" />
              Our Story
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-[40px] sm:text-[52px] lg:text-[64px] font-semibold tracking-[-0.03em] leading-[1.05] text-foreground"
            >
              Designed with{' '}
              <span className="text-muted/60">intention.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-6 text-[17px] text-muted/70 leading-[1.8] max-w-2xl mx-auto"
            >
              LUXE. was born from a simple belief: the spaces we inhabit shape the lives we lead. 
              Since 2020, we've been curating furniture that elevates everyday moments into extraordinary experiences.
            </motion.p>
          </div>
        </div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="px-6 pb-20"
        >
          <div className="mx-auto max-w-5xl">
            <div className="aspect-[21/9] overflow-hidden rounded-[1.5rem] bg-muted/10">
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&auto=format&fit=crop&q=80"
                alt="Our studio"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <div className="px-6 pb-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="space-y-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted/10">
                    <value.icon className="h-5 w-5 text-foreground" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-[16px] font-semibold text-foreground">{value.title}</h3>
                  <p className="text-[14px] text-muted/70 leading-[1.7]">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="border-y border-border/50 bg-muted/5"
        >
          <div className="mx-auto max-w-7xl px-6 py-16">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-[36px] font-semibold tracking-tight text-foreground">2019</p>
                <p className="text-[12px] text-muted/60 uppercase tracking-[0.15em] mt-2">Founded</p>
              </div>
              <div>
                <p className="text-[36px] font-semibold tracking-tight text-foreground">12</p>
                <p className="text-[12px] text-muted/60 uppercase tracking-[0.15em] mt-2">Countries</p>
              </div>
              <div>
                <p className="text-[36px] font-semibold tracking-tight text-foreground">50+</p>
                <p className="text-[12px] text-muted/60 uppercase tracking-[0.15em] mt-2">Artisans</p>
              </div>
              <div>
                <p className="text-[36px] font-semibold tracking-tight text-foreground">10k</p>
                <p className="text-[12px] text-muted/60 uppercase tracking-[0.15em] mt-2">Happy Homes</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <div className="px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-[32px] font-semibold tracking-tight text-foreground">
              Ready to transform your space?
            </h2>
            <p className="mt-4 text-[15px] text-muted/70 leading-relaxed max-w-lg mx-auto">
              Explore our curated collection and find pieces that speak to you.
            </p>
            <div className="mt-8">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 h-14 px-8 rounded-full bg-foreground text-background text-[13px] font-semibold tracking-wide hover:bg-foreground/90 transition-colors"
              >
                Shop Collection
                <ArrowLeft className="h-4 w-4 rotate-180" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}