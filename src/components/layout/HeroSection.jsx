import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-background">
      {/* Subtle dot pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]" 
        style={{ 
          backgroundImage: 'radial-gradient(circle, #171717 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }} 
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          {/* Left: Text Content */}
          <div className="space-y-10 max-w-xl">
            
            {/* Overline */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">
                <span className="h-px w-6 bg-accent" />
                New Collection 2026
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-[52px] sm:text-[64px] lg:text-[72px] font-semibold tracking-[-0.03em] leading-[1.05] text-foreground"
            >
              Less, but{' '}
              <span className="text-muted/60">better.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-[17px] text-muted/80 leading-[1.7] max-w-md"
            >
              Curated furniture and lighting for those who believe quality trumps quantity. Designed to last, made to inspire.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-wrap items-center gap-5"
            >
              <Button size="lg" className="h-14 px-8 text-[13px] tracking-wide" asChild>
                <a href="/#collection" className="inline-flex items-center gap-2.5">
                  Shop Collection
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </a>
              </Button>
              
              <button className="group inline-flex items-center gap-3.5 text-sm font-medium text-muted/70 hover:text-foreground transition-colors duration-300">
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-border/80 group-hover:border-foreground/30 transition-colors duration-300">
                  <Play className="h-3.5 w-3.5 fill-current ml-0.5" strokeWidth={0} />
                </span>
                <span className="tracking-wide">Watch Film</span>
              </button>
            </motion.div>

            {/* Divider */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.75 }}
              className="h-px bg-border/60 w-full"
            />

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex gap-12"
            >
              <div>
                <p className="text-[28px] font-semibold tracking-tight text-foreground">2.4k</p>
                <p className="text-[11px] text-muted/60 uppercase tracking-[0.15em] mt-1.5">Happy Clients</p>
              </div>
              <div>
                <p className="text-[28px] font-semibold tracking-tight text-foreground">150+</p>
                <p className="text-[11px] text-muted/60 uppercase tracking-[0.15em] mt-1.5">Products</p>
              </div>
              <div>
                <p className="text-[28px] font-semibold tracking-tight text-foreground">12</p>
                <p className="text-[11px] text-muted/60 uppercase tracking-[0.15em] mt-1.5">Awards</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Featured Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-muted/10 shadow-2xl shadow-black/5">
              <img
                src="https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&auto=format&fit=crop&q=80"
                alt="Modern minimalist interior"
                className="h-full w-full object-cover"
              />
              
              {/* Floating Product Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                className="absolute bottom-8 left-8 right-8 rounded-2xl bg-white/95 backdrop-blur-xl p-4 shadow-xl border border-white/20"
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-xl overflow-hidden bg-muted/10 shrink-0">
                    <img 
                      src="https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=200&auto=format&fit=crop&q=60" 
                      alt="Meridian Desk" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">Meridian Desk</p>
                    <p className="text-xs text-muted mt-0.5">Best Seller</p>
                  </div>
                  <p className="text-sm font-semibold text-foreground shrink-0">$1,299</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}