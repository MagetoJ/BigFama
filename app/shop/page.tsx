'use client'

import { Menu, X, ChevronRight, Droplet, Leaf, Zap, BarChart3, Search, Filter } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

export default function Shop() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('all')

  const products = [
    { id: 1, name: "NFT Starter Kit", price: "$899", category: "starter", specs: "4 channels, 32 plants", image: "Droplet" },
    { id: 2, name: "DWC Pro System", price: "$2,499", category: "professional", specs: "16 pot capacity, automated", image: "Leaf" },
    { id: 3, name: "Vertical Tower", price: "$4,999", category: "commercial", specs: "120 plants, 6ft height", image: "Zap" },
    { id: 4, name: "Nutrient Solution Pack", price: "$149", category: "supplies", specs: "3-month supply for 4-channel", image: "BarChart3" },
    { id: 5, name: "Advanced LED Grow Kit", price: "$1,299", category: "supplies", specs: "Full spectrum, 600W", image: "Zap" },
    { id: 6, name: "Commercial Raft System", price: "$7,999", category: "commercial", specs: "4x8ft, 200+ plants", image: "Leaf" },
  ]

  const filteredProducts = filter === 'all' ? products : products.filter(p => p.category === filter)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-2xl font-bold text-primary">
            Big Fama
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link href="/shop" className="text-sm text-foreground hover:text-primary transition font-semibold">Shop</Link>
            <Link href="/services" className="text-sm text-foreground hover:text-primary transition">Services</Link>
            <Link href="/learn" className="text-sm text-foreground hover:text-primary transition">Learn</Link>
            <Link href="/cases" className="text-sm text-foreground hover:text-primary transition">Cases</Link>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition">
              Contact
            </button>
          </div>

          <button 
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-border bg-background p-4">
            <div className="space-y-3">
              <Link href="/shop" className="block text-sm text-foreground hover:text-primary font-semibold">Shop</Link>
              <Link href="/services" className="block text-sm text-foreground hover:text-primary">Services</Link>
              <Link href="/learn" className="block text-sm text-foreground hover:text-primary">Learn</Link>
              <Link href="/cases" className="block text-sm text-foreground hover:text-primary">Cases</Link>
              <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition">
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 to-background py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Shop Hydroponic Systems</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">Professional-grade hydroponic equipment for every farming operation.</p>
        </div>
      </section>

      {/* Shop Section */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 lg:gap-12 lg:grid-cols-4">
          {/* Filters */}
          <div className="lg:col-span-1">
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Filter size={18} /> Filters
              </h3>
              <div className="space-y-2">
                {[
                  { value: 'all', label: 'All Products' },
                  { value: 'starter', label: 'Starter Kits' },
                  { value: 'professional', label: 'Professional' },
                  { value: 'commercial', label: 'Commercial' },
                  { value: 'supplies', label: 'Supplies & Parts' },
                ].map(f => (
                  <label key={f.value} className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="filter" 
                      value={f.value}
                      checked={filter === f.value}
                      onChange={(e) => setFilter(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{f.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <div key={product.id} className="rounded-lg border border-border bg-card overflow-hidden hover:shadow-lg hover:border-primary/50 transition">
                  <div className="h-40 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                    <Droplet className="w-16 h-16 text-primary opacity-40" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground mb-1">{product.name}</h3>
                    <p className="text-xs text-muted-foreground mb-3">{product.specs}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-primary">{product.price}</span>
                      <button className="inline-flex items-center gap-1 text-primary hover:gap-2 transition text-sm font-medium">
                        View <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <section className="bg-primary/5 py-12 sm:py-16 border-t border-border">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-3">Need Custom Solutions?</h2>
          <p className="text-muted-foreground mb-6">Our team designs custom hydroponic systems tailored to your operation.</p>
          <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium">
            Get Custom Quote
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">© 2024 Big Fama. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition">Privacy</Link>
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition">Terms</Link>
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
