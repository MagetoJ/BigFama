'use client'

import { Menu, X, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

export default function Services() {
  const [menuOpen, setMenuOpen] = useState(false)

  const services = [
    {
      title: "System Installation",
      description: "Professional installation of your hydroponic system with site assessment and optimization.",
      features: ["Site analysis", "Equipment setup", "Testing & calibration", "Staff training"]
    },
    {
      title: "Maintenance & Support",
      description: "Ongoing maintenance contracts to keep your systems running at peak efficiency.",
      features: ["Monthly inspections", "Equipment replacement", "24/7 support", "Performance optimization"]
    },
    {
      title: "Crop Consulting",
      description: "Expert guidance on crop selection, growth optimization, and harvest timing.",
      features: ["Crop planning", "Nutrient management", "Yield optimization", "Market strategy"]
    },
    {
      title: "System Design",
      description: "Custom system design tailored to your space, budget, and production goals.",
      features: ["3D planning", "Equipment specification", "Budget forecasting", "ROI analysis"]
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
            <Link href="/services" className="text-sm text-foreground hover:text-primary transition font-semibold">Services</Link>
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
              <Link href="/shop" className="block text-sm text-foreground hover:text-primary">Shop</Link>
              <Link href="/services" className="block text-sm text-foreground hover:text-primary font-semibold">Services</Link>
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
          <h1 className="text-4xl font-bold text-foreground mb-4">Our Services</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">Complete support for your hydroponic farming operation.</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service, i) => (
              <div key={i} className="p-8 rounded-lg border border-border bg-card hover:border-primary/50 hover:shadow-lg transition">
                <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-primary flex-shrink-0" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-secondary/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Process</h2>
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { num: "01", title: "Consultation", desc: "Understand your goals and operations" },
              { num: "02", title: "Assessment", desc: "Evaluate your space and requirements" },
              { num: "03", title: "Design", desc: "Create optimized system design" },
              { num: "04", title: "Implementation", desc: "Install and train your team" },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl font-bold text-primary mb-3">{step.num}</div>
                <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8">Schedule a free consultation with our hydroponic experts.</p>
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium">
            Schedule Consultation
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
