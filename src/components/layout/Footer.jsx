import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    shop: [
      { name: 'All Products', href: '/#collection' },
      { name: 'New Arrivals', href: '/#new' },
      { name: 'Best Sellers', href: '/' },
      { name: 'Sale', href: '/' },
    ],
    company: [
      { name: 'About Us', href: '/#about' },
      { name: 'Sustainability', href: '/' },
      { name: 'Careers', href: '/' },
      { name: 'Press', href: '/' },
    ],
    support: [
      { name: 'Contact', href: '/' },
      { name: 'Shipping', href: '/' },
      { name: 'Returns', href: '/' },
      { name: 'FAQ', href: '/' },
    ],
  }

  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="text-[22px] font-bold tracking-tight text-foreground">
              LUXE.
            </Link>
            <p className="text-[14px] text-muted/70 leading-[1.7] max-w-sm">
              Curated furniture and lighting for modern living. Designed with intention, built to last.
            </p>
            <div className="flex gap-3">
              {['Instagram', 'Twitter', 'Pinterest'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-muted/60 hover:text-foreground transition-colors"
                >
                  {social}
                  <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.15em] text-foreground mb-5">Shop</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-[13px] text-muted/70 hover:text-foreground transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.15em] text-foreground mb-5">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-[13px] text-muted/70 hover:text-foreground transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.15em] text-foreground mb-5">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-[13px] text-muted/70 hover:text-foreground transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-muted/50">
            © {currentYear} LUXE. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[12px] text-muted/50 hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="text-[12px] text-muted/50 hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="text-[12px] text-muted/50 hover:text-foreground transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}