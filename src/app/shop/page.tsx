'use client'

import React from 'react'
import { Navbar } from '@/components/ui/Navbar'
import { ProductCard } from '@/components/ui/ProductCard'
import { motion } from 'framer-motion'

const ALL_PRODUCTS = [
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
    },
    {
        id: '4',
        name: 'Ceramic Serving Plate',
        price: 18.00,
        image_url: '/images/bamboo-straws.png', // Placeholder
        category: 'Tableware'
    },
    {
        id: '5',
        name: 'Reusable Coffee Cup',
        price: 28.00,
        image_url: '/images/bottle.png', // Placeholder
        category: 'Hydration'
    },
    {
        id: '6',
        name: 'Compostable Cutlery',
        price: 15.00,
        image_url: '/images/linen-napkins.png', // Placeholder
        category: 'Utensils'
    }
]

export default function ShopPage() {
    return (
        <main className="min-h-screen bg-white pt-20">
            <Navbar />

            <div className="max-w-7xl mx-auto px-6 sm:px-12 py-16">
                <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 space-y-4">
                    <div>
                        <h1 className="text-4xl font-display font-bold uppercase tracking-tight mb-4">Shop All</h1>
                        <p className="text-muted font-medium italic">High-quality, reusable utensils for a conscious lifestyle.</p>
                    </div>
                    <div className="flex items-center space-x-8 text-[10px] uppercase font-bold tracking-[0.2em] text-muted">
                        <button className="hover:text-accent border-b border-transparent hover:border-accent pb-1">Filter</button>
                        <button className="hover:text-accent border-b border-transparent hover:border-accent pb-1">Sort by</button>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8"
                >
                    {ALL_PRODUCTS.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </motion.div>

                {ALL_PRODUCTS.length === 0 && (
                    <div className="py-20 text-center">
                        <p className="text-muted italic">No products found.</p>
                    </div>
                )}
            </div>

            <footer className="bg-secondary/30 py-20 mt-20 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-widest">About Rheuse</h3>
                        <p className="text-xs text-muted leading-relaxed">We believe in durable, beautiful objects that last. Our mission is to eliminate single-use waste with premium alternatives.</p>
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-widest">Customer Care</h3>
                        <ul className="text-xs text-muted space-y-2">
                            <li><button className="hover:text-accent">Shipping Policy</button></li>
                            <li><button className="hover:text-accent">Returns & Exchanges</button></li>
                            <li><button className="hover:text-accent">Contact Us</button></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-widest">Newsletter</h3>
                        <div className="flex">
                            <input type="email" placeholder="Email address" className="bg-white border-b border-gray-200 px-4 py-2 text-xs w-full focus:outline-none focus:border-accent" />
                            <button className="text-[10px] uppercase font-bold tracking-widest ml-4 hover:text-accent">Join</button>
                        </div>
                    </div>
                </div>
            </footer>
        </main>
    )
}
