'use client'

import React from 'react'
import { Navbar } from '@/components/ui/Navbar'
import { motion } from 'framer-motion'
import { ShieldCheck, Leaf, Heart, Recycle } from 'lucide-react'

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white pt-20">
            <Navbar />

            <div className="max-w-4xl mx-auto px-6 sm:px-12 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center space-y-8"
                >
                    <h1 className="text-4xl sm:text-5xl font-display font-bold uppercase tracking-tight">Our Mission</h1>
                    <p className="text-xl text-primary/70 font-medium italic leading-relaxed">
                        Eliminating single-use waste, one reusable utensil at a time.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-24">
                    <div className="space-y-4">
                        <div className="w-12 h-12 bg-secondary flex items-center justify-center text-accent">
                            <Leaf className="w-6 h-6" />
                        </div>
                        <h2 className="text-sm font-bold uppercase tracking-widest">Sustainably Sourced</h2>
                        <p className="text-sm text-muted leading-relaxed">We partner with artisans who share our commitment to the planet, using only organic and ethically harvested materials.</p>
                    </div>
                    <div className="space-y-4">
                        <div className="w-12 h-12 bg-secondary flex items-center justify-center text-accent">
                            <Recycle className="w-6 h-6" />
                        </div>
                        <h2 className="text-sm font-bold uppercase tracking-widest">Designed for Longevity</h2>
                        <p className="text-sm text-muted leading-relaxed">Beauty shouldn't be temporary. Our products are engineered to withstand the test of time and look good doing it.</p>
                    </div>
                    <div className="space-y-4">
                        <div className="w-12 h-12 bg-secondary flex items-center justify-center text-accent">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h2 className="text-sm font-bold uppercase tracking-widest">Carbon Neutral</h2>
                        <p className="text-sm text-muted leading-relaxed">From production to your doorstep, every single shipment is 100% carbon neutral. We invest in the Earth's future.</p>
                    </div>
                    <div className="space-y-4">
                        <div className="w-12 h-12 bg-secondary flex items-center justify-center text-accent">
                            <Heart className="w-6 h-6" />
                        </div>
                        <h2 className="text-sm font-bold uppercase tracking-widest">Community Driven</h2>
                        <p className="text-sm text-muted leading-relaxed">A portion of every purchase supports reforestation projects and ocean cleanup initiatives globally.</p>
                    </div>
                </div>

                <div className="mt-24 bg-secondary/30 p-12 text-center border border-gray-100 italic">
                    <p className="text-lg text-primary font-medium italic">
                        "Thank you for being part of the solution."
                    </p>
                </div>
            </div>
        </main>
    )
}
