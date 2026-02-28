'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Navbar } from '@/components/ui/Navbar'
import { useCart } from '@/lib/context/CartContext'
import { Share2, Heart, ShieldCheck, Truck, RefreshCw, Star } from 'lucide-react'

// Dummy data for simulation
const PRODUCTS_DATA: Record<string, any> = {
    '1': {
        id: '1',
        name: 'Bamboo Straw Set',
        price: 12.00,
        image_url: '/images/bamboo-straws.png',
        category: 'Straws',
        description: 'Our bamboo straws are sustainably sourced and handcrafted to perfection. Each set includes 5 durable straws and a natural jute cleaner, all housed in a minimalist linen pouch. Naturally antimicrobial and 100% biodegradable.',
        details: [
            'Material: 100% Organic Bamboo',
            'Length: 8 inches',
            'Includes: 5 Straws + 1 Natural Brush + 1 Linen Pouch',
            'Hand-wash recommended'
        ]
    },
    '2': {
        id: '2',
        name: 'Organic Linen Napkins',
        price: 24.00,
        image_url: '/images/linen-napkins.png',
        category: 'Tableware',
        description: 'Elevate your dining experience with our premium organic linen napkins. Softened through a natural stonewash process, these napkins offer a timeless texture and superior durability. Set of 4 in curated earthy house colors.',
        details: [
            'Material: 100% Belgian Linen',
            'Size: 18x18 inches',
            'Quantity: Set of 4',
            'Machine washable, gets softer with time'
        ]
    },
    '3': {
        id: '3',
        name: 'Evergreen Water Bottle',
        price: 35.00,
        image_url: '/images/bottle.png',
        category: 'Hydration',
        description: 'The ultimate companion for your daily hydration. Our Evergreen bottle is double-walled and vacuum-insulated, keeping beverages cold for 24 hours or hot for 12. Finished in a premium matte powder coating for a sophisticated feel.',
        details: [
            'Material: 18/8 Food-grade Stainless Steel',
            'Capacity: 20 oz / 600 ml',
            'BPA-free and Leak-proof',
            'Powder-coated for durability'
        ]
    }
}

export default function ProductPage({ params }: { params: { id: string } }) {
    const product = PRODUCTS_DATA[params.id]
    const { addToCart } = useCart()
    const [quantity, setQuantity] = useState(1)

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-xl font-display uppercase tracking-widest">Product not found</p>
            </div>
        )
    }

    return (
        <main className="min-h-screen bg-white pt-16 sm:pt-20">
            <Navbar />

            <div className="max-w-7xl mx-auto px-6 sm:px-12 py-12 md:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    {/* Image Gallery */}
                    <div className="relative aspect-[3/4] bg-secondary overflow-hidden">
                        <Image
                            src={product.image_url}
                            alt={product.name}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col space-y-8">
                        <div className="space-y-2">
                            <p className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold">{product.category}</p>
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight">{product.name}</h1>
                            <div className="flex items-center space-x-4 pt-2">
                                <p className="text-2xl font-display font-bold text-primary">${product.price.toFixed(2)}</p>
                                <div className="flex items-center text-accent">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                                    <span className="ml-2 text-[10px] text-muted uppercase font-bold tracking-widest">(12 reviews)</span>
                                </div>
                            </div>
                        </div>

                        <p className="text-primary/70 leading-relaxed text-sm font-medium">
                            {product.description}
                        </p>

                        <div className="space-y-6 pt-4 border-t border-gray-100">
                            <div>
                                <span className="text-[10px] uppercase font-bold tracking-widest mb-3 block">Quantity</span>
                                <div className="flex items-center border border-gray-200 w-fit">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="px-4 py-2 hover:bg-secondary transition-colors"
                                    >
                                        -
                                    </button>
                                    <span className="px-6 font-bold text-sm">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="px-4 py-2 hover:bg-secondary transition-colors"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <div className="flex space-x-4">
                                <button
                                    onClick={() => addToCart({ ...product, quantity })}
                                    className="button-shopify flex-1 flex items-center justify-center space-x-2"
                                    data-testid="add-to-bag-button"
                                >
                                    <span>Add to Bag</span>
                                </button>
                                <button className="border border-gray-200 p-4 hover:bg-secondary transition-colors">
                                    <Heart className="w-5 h-5" />
                                </button>
                                <button className="border border-gray-200 p-4 hover:bg-secondary transition-colors">
                                    <Share2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Product Details List */}
                        <div className="pt-8 border-t border-gray-100 italic">
                            <ul className="space-y-2">
                                {product.details.map((detail: string, i: number) => (
                                    <li key={i} className="text-xs text-muted font-medium flex items-center">
                                        <span className="w-1.5 h-1.5 bg-accent rounded-full mr-3 opacity-50" />
                                        {detail}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Shipping/Benefits */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-gray-100">
                            <div className="flex flex-col items-center text-center space-y-3">
                                <Truck className="w-5 h-5 text-accent opacity-70" />
                                <span className="text-[9px] uppercase font-bold tracking-widest">Free Shipping Over $50</span>
                            </div>
                            <div className="flex flex-col items-center text-center space-y-3">
                                <RefreshCw className="w-5 h-5 text-accent opacity-70" />
                                <span className="text-[9px] uppercase font-bold tracking-widest">30-Day Returns</span>
                            </div>
                            <div className="flex flex-col items-center text-center space-y-3">
                                <ShieldCheck className="w-5 h-5 text-accent opacity-70" />
                                <span className="text-[9px] uppercase font-bold tracking-widest">Carbon Neutral</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
