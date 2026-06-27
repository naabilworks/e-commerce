import { PageTransition } from '@/components/layout/PageTransition'
import { HeroSection } from '@/components/layout/HeroSection'
import { products } from '@/lib/data'
import { ProductCard } from '@/components/product/ProductCard'

function Home() {
  return (
    <PageTransition>
      <div className="bg-background">
        {/* Hero */}
        <HeroSection />
        
        {/* Collection Section */}
        <section id="collection" className="px-6 py-24 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 flex items-end justify-between">
              <div>
                <h2 className="text-[32px] lg:text-[40px] font-semibold text-foreground tracking-tight leading-tight">Collection</h2>
                <p className="mt-3 text-[15px] text-muted/70 leading-relaxed">Curated pieces for modern living.</p>
              </div>
              <button className="hidden sm:block text-[13px] font-medium text-muted/60 hover:text-foreground transition-colors duration-200">
                View all →
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}

export default Home