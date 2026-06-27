import { Routes, Route } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import Home from '@/pages/Home'
import ProductDetail from '@/pages/ProductDetail'
import About from '@/pages/About'

function App() {
  useSmoothScroll()

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="pt-[72px]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App