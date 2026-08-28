'use client'

import { Menu, X, TrendingUp, Users, Leaf } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

export default function Cases() {
  const [menuOpen, setMenuOpen] = useState(false)

  const cases = [
    {
      client: "Urban Farms NYC",
      location: "New York City, NY",
      system: "Vertical Towers",
      results: [
        { metric: "+250%", desc: "Yield Increase" },
        { metric: "3 farms", desc: "Operational" },
        { metric: "$2.1M", desc: "Annual Revenue" }
      ],
      story: "This urban farming operation transformed their production using our vertical tower systems. They now produce year-round in the heart of the city, serving 15+ restaurants and retail locations."
    },
    {
      client: "School District LA",
      location: "Los Angeles, CA",
      system: "Educational Kit",
      results: [
        { metric: "7,500 lbs", desc: "Annual Produce" },
        { metric: "12 schools", desc: "Operational" },
        { metric: "2,000+ students", desc: "Educated" }
      ],
      story: "LA School District implemented our systems for both food security and STEM education. Students learn about agriculture while producing healthy food for school lunches."
    },
    {
      client: "Restaurant Group",
      location: "Portland, OR",
      system: "Commercial DWC",
      results: [
        { metric: "Fresh herbs", desc: "Year-round supply" },
        { metric: "5 locations", desc: "Supplied" },
        { metric: "40% cost", desc: "Savings on produce" }
      ],
      story: "Premium restaurant chain cut produce costs and improved food quality by growing their own herbs and microgreens. Total system ROI achieved in 18 months."
    },
    {
      client: "Family Farm Expansion",
      location: "Iowa, USA",
      system: "NFT Starter Kit",
      results: [
        { metric: "4x faster", desc: "Lettuce growth" },
        { metric: "90% water", desc: "Savings" },
        { metric: "Scaled to", desc: "5 systems" }
      ],
      story: "Traditional farmer diversified into hydroponics, adding lettuce and leafy greens to their operation. Doubled profit margins while using dramatically less water and land."
    },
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
            <Link href="/learn" className="text-sm text-foreground hover:text-primary transition">Learn</Link>
            <Link href="/cases" className="text-sm text-foreground hover:text-primary transition font-semibold">Cases</Link>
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
              <Link href="/learn" className="block text-sm text-foreground hover:text-primary">Learn</Link>
              <Link href="/cases" className="block text-sm text-foreground hover:text-primary font-semibold">Cases</Link>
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
          <h1 className="text-4xl font-bold text-foreground mb-4">Success Stories</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">See how farmers and businesses are transforming agriculture with Big Fama hydroponic systems.</p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-secondary/10 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <p className="text-muted-foreground">Active Farms</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">$15M+</div>
              <p className="text-muted-foreground">Annual Revenue Generated</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">85%</div>
              <p className="text-muted-foreground">ROI in First Year</p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {cases.map((caseItem, i) => (
              <div key={i} className="rounded-lg border border-border bg-card p-8 hover:shadow-lg transition">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-1">{caseItem.client}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <Leaf size={16} /> {caseItem.location} • {caseItem.system}
                    </p>
                  </div>
                </div>

                <p className="text-foreground mb-6">{caseItem.story}</p>

                <div className="grid gap-4 sm:grid-cols-3">
                  {caseItem.results.map((result, j) => (
                    <div key={j} className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp size={16} className="text-primary" />
                        <span className="text-xl font-bold text-primary">{result.metric}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{result.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 border-t border-border">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Write Your Success Story?</h2>
          <p className="text-lg text-muted-foreground mb-8">Join dozens of farms achieving incredible results with Big Fama.</p>
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium">
            Start Your Journey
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
