'use client'

import { Menu, X, ChevronRight, Droplet, Leaf, Zap, BarChart3 } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-2xl font-bold text-primary">
            Big Fama
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/shop" className="text-sm text-foreground hover:text-primary transition">Shop</Link>
            <Link href="/services" className="text-sm text-foreground hover:text-primary transition">Services</Link>
            <Link href="/learn" className="text-sm text-foreground hover:text-primary transition">Learn</Link>
            <Link href="/cases" className="text-sm text-foreground hover:text-primary transition">Cases</Link>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-border bg-background p-4">
            <div className="space-y-3">
              <Link href="/shop" className="block text-sm text-foreground hover:text-primary">Shop</Link>
              <Link href="/services" className="block text-sm text-foreground hover:text-primary">Services</Link>
              <Link href="/learn" className="block text-sm text-foreground hover:text-primary">Learn</Link>
              <Link href="/cases" className="block text-sm text-foreground hover:text-primary">Cases</Link>
              <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-background py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                Advanced <span className="text-primary">Hydroponic Systems</span> for Farmers
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl">
                Advanced indoor farming technology that uses 90% less water, grows 3x faster, and scales from small home kits to commercial vertical farms.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium">
                  Explore Systems
                </button>
                <button className="px-6 py-3 border border-border text-foreground hover:bg-secondary rounded-lg transition font-medium">
                  Free Consultation
                </button>
              </div>
              <div className="flex gap-8 pt-4">
                <div>
                  <div className="text-2xl font-bold text-primary">90%</div>
                  <div className="text-sm text-muted-foreground">Less Water Usage</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">3x</div>
                  <div className="text-sm text-muted-foreground">Faster Growth</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">100+</div>
                  <div className="text-sm text-muted-foreground">Farm Installs</div>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-border flex items-center justify-center">
              <div className="text-center">
                <Droplet className="w-24 h-24 text-primary mx-auto opacity-30 mb-4" />
                <p className="text-muted-foreground">Premium hydroponic setups</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Offerings */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">Complete Solutions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From starter kits to enterprise systems, we have everything for successful indoor farming
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Leaf, title: "Home Kits", desc: "Start small with our starter packages" },
              { icon: Zap, title: "Commercial Setup", desc: "Scalable vertical farming solutions" },
              { icon: Droplet, title: "Nutrients & Supplies", desc: "Premium growth formulas & accessories" },
              { icon: BarChart3, title: "Services", desc: "Installation, maintenance & consulting" },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-card hover:border-primary/50 hover:shadow-lg transition">
                <item.icon className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 sm:py-28 bg-secondary/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-12">Featured Systems</h2>
          
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { name: "NFT Starter Kit", price: "$899", specs: "4 channels, 32 plants" },
              { name: "DWC Pro System", price: "$2,499", specs: "16 pot capacity, automated" },
              { name: "Vertical Tower", price: "$4,999", specs: "120 plants, 6ft height" },
            ].map((product, i) => (
              <div key={i} className="rounded-lg border border-border bg-card overflow-hidden hover:shadow-xl transition">
                <div className="h-40 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                  <Droplet className="w-16 h-16 text-primary opacity-40" />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-lg text-foreground mb-2">{product.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{product.specs}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">{product.price}</span>
                    <button className="inline-flex items-center gap-1 text-primary hover:gap-2 transition font-medium">
                      Learn <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-12">Success Stories</h2>
          
          <div className="grid gap-8 md:grid-cols-2">
            {[
              { client: "Urban Farms NYC", metric: "+250% yield increase", detail: "3 vertical farms operational" },
              { client: "School District LA", metric: "7,500 lbs/year produce", detail: "Educational & food security" },
              { client: "Restaurant Group", metric: "Fresh herbs year-round", detail: "5 locations supplied" },
              { client: "Home Grower", metric: "4x faster lettuce growth", detail: "Automated maintenance" },
            ].map((study, i) => (
              <div key={i} className="p-8 rounded-lg border border-border bg-card">
                <h3 className="font-semibold text-lg text-foreground mb-2">{study.client}</h3>
                <div className="text-primary text-2xl font-bold mb-2">{study.metric}</div>
                <p className="text-sm text-muted-foreground">{study.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16 sm:py-20 border-y border-border">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to grow?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join 100+ farms producing more with less. Get your custom setup consultation today.
          </p>
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium">
            Start Your Journey
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4 mb-8">
            <div>
              <h3 className="font-semibold text-foreground mb-4">Big Fama</h3>
              <p className="text-sm text-muted-foreground">Hydroponic systems designed for farmers.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/" className="hover:text-foreground transition">Shop</Link></li>
                <li><Link href="/" className="hover:text-foreground transition">Systems</Link></li>
                <li><Link href="/" className="hover:text-foreground transition">Supplies</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/" className="hover:text-foreground transition">About</Link></li>
                <li><Link href="/" className="hover:text-foreground transition">Blog</Link></li>
                <li><Link href="/" className="hover:text-foreground transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/" className="hover:text-foreground transition">Help</Link></li>
                <li><Link href="/" className="hover:text-foreground transition">FAQ</Link></li>
                <li><Link href="/" className="hover:text-foreground transition">Docs</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">© 2024 Big Fama. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition">Privacy</Link>
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition">Terms</Link>
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
