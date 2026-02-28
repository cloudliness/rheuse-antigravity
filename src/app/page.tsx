import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/ui/Navbar'
import { ProductCard } from '@/components/ui/ProductCard'
import { ArrowRight } from 'lucide-react'

const FEATURED_PRODUCTS = [
  {
    id: '1',
    name: 'Bamboo Straw Set',
    price: 12.00,
    image_url: '/images/bamboo-straws.png',
    category: 'Straws'
  },
  {
    id: '2',
    name: 'Organic Linen Napkins',
    price: 24.00,
    image_url: '/images/linen-napkins.png',
    category: 'Tableware'
  },
  {
    id: '3',
    name: 'Evergreen Water Bottle',
    price: 35.00,
    image_url: '/images/bottle.png',
    category: 'Hydration'
  }
]

export default function Home() {
  return (
    <main className="min-h-screen bg-white pt-16 sm:pt-20">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[85vh] w-full overflow-hidden flex items-center justify-center">
        <Image
          src="/images/hero.png"
          alt="Sustainable Lifestyle"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative z-10 text-center text-white px-6 max-w-3xl">
          <p className="uppercase tracking-[0.3em] text-xs font-bold mb-4 drop-shadow-md">Earthy. Sustainable. Everlasting.</p>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-bold mb-8 drop-shadow-lg leading-tight">
            Elevate your everyday <br className="hidden sm:block" /> with <span className="italic font-normal">purpose</span>.
          </h1>
          <Link href="/shop" className="bg-white text-primary px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-opacity-90 transition-all inline-flex items-center group">
            Shop the Collection
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-24 px-6 sm:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4 md:space-y-0 text-center md:text-left">
          <div className="w-full md:w-auto">
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-2">The Essentials</h2>
            <p className="text-muted text-sm tracking-wide">Crafted from nature, designed for longevity.</p>
          </div>
          <Link href="/shop" className="text-sm font-bold uppercase tracking-widest border-b-2 border-accent pb-1 hover:text-accent transition-colors">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {FEATURED_PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-secondary/50 py-24 px-6 sm:px-12 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-display font-bold mb-6 italic tracking-tight uppercase">Reducing waste, one sip at a time.</h2>
          <p className="text-primary/70 leading-relaxed font-medium">
            Our mission is simple: to provide high-quality, reusable alternatives to single-use plastics.
            Every Rheuse product is sourced ethically and designed to last a lifetime, ensuring that
            your commitment to the planet doesn't compromise on style or utility.
          </p>
        </div>
      </section>

      {/* Footer Simulation */}
      <footer className="py-20 px-6 sm:px-12 border-t border-gray-100 mt-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-lg font-display font-bold uppercase tracking-tighter mb-4">Rheuse Utensils</h2>
            <p className="max-w-xs text-sm text-muted leading-loose">Join our journey towards a more sustainable future. Subscribe for updates on new collections and eco-friendly tips.</p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-primary font-medium">
              <li><Link href="/shop" className="hover:text-accent">Shop All</Link></li>
              <li><Link href="/about" className="hover:text-accent">Our Story</Link></li>
              <li><Link href="/shipping" className="hover:text-accent">Shipping & Returns</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-6">Support</h4>
            <ul className="space-y-3 text-sm text-primary font-medium">
              <li><Link href="/faq" className="hover:text-accent">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-accent">Contact us</Link></li>
              <li><Link href="/privacy" className="hover:text-accent">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-[10px] text-muted uppercase tracking-[0.1em] font-bold space-y-4 md:space-y-0">
          <p>© 2026 Rheuse Utensils. All rights reserved.</p>
          <div className="flex space-x-6">
            <span>Instagram</span>
            <span>Pinterest</span>
            <span>Twitter</span>
          </div>
        </div>
      </footer>
    </main>
  )
}
