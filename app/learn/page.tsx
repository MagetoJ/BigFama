'use client'

import { Menu, X, BookOpen, Zap } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

export default function Learn() {
  const [menuOpen, setMenuOpen] = useState(false)

  const resources = [
    { title: "Getting Started with Hydroponics", category: "beginner", readTime: "5 min" },
    { title: "Nutrient Management 101", category: "beginner", readTime: "8 min" },
    { title: "pH and EC Monitoring Guide", category: "intermediate", readTime: "6 min" },
    { title: "Advanced Crop Scheduling", category: "advanced", readTime: "12 min" },
    { title: "System Troubleshooting", category: "intermediate", readTime: "10 min" },
    { title: "ROI Calculation for Farms", category: "business", readTime: "7 min" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-2xl font-bold text-primary">
            Big Fama
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link href="/shop" className="text-sm text-foreground hover:text-primary transition">Shop</Link>
            <Link href="/services" className="text-sm text-foreground hover:text-primary transition">Services</Link>
            <Link href="/learn" className="text-sm text-foreground hover:text-primary transition font-semibold">Learn</Link>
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
              <Link href="/shop" className="block text-sm text-foreground hover:text-primary">Shop</Link>
              <Link href="/services" className="block text-sm text-foreground hover:text-primary">Services</Link>
              <Link href="/learn" className="block text-sm text-foreground hover:text-primary font-semibold">Learn</Link>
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
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">Learning Center</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">Master hydroponic farming with our comprehensive guides and resources.</p>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {resources.map((resource, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-card hover:border-primary/50 hover:shadow-md transition cursor-pointer flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-2">{resource.title}</h3>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="capitalize px-2 py-1 rounded bg-secondary/50 text-xs font-medium">{resource.category}</span>
                    <span>{resource.readTime} read</span>
                  </div>
                </div>
                <Zap className="w-5 h-5 text-primary" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-secondary/10 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Common Questions</h2>
          <div className="space-y-6">
            {[
              { q: "How much water does hydroponics save?", a: "Hydroponic systems use 90% less water than traditional soil farming because water is recirculated." },
              { q: "Can I start with a small system?", a: "Yes! Our starter kits are perfect for beginners and can be scaled up as your operation grows." },
              { q: "What's the learning curve?", a: "Most farmers are proficient within 2-3 weeks with our training and support." },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-card">
                <h3 className="font-semibold text-foreground mb-3">{item.q}</h3>
                <p className="text-muted-foreground text-sm">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-3">Stay Updated</h2>
          <p className="text-muted-foreground mb-6">Get the latest hydroponic farming tips and industry insights.</p>
          <div className="flex gap-3 flex-col sm:flex-row">
            <input 
              type="email" 
              placeholder="your@email.com" 
              className="flex-1 px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium">
              Subscribe
            </button>
          </div>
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
