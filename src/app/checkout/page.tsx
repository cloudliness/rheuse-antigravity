'use client'

import React, { useState } from 'react'
import { Navbar } from '@/components/ui/Navbar'
import { useCart } from '@/lib/context/CartContext'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle2, ChevronRight, CreditCard, Truck, ShieldCheck } from 'lucide-react'

export default function CheckoutPage() {
    const { cart, cartTotal, clearCart } = useCart()
    const [isOrdered, setIsOrdered] = useState(false)

    const handlePlaceOrder = (e: React.FormEvent) => {
        e.preventDefault()
        // Simulate order processing
        setIsOrdered(true)
        clearCart()
    }

    if (isOrdered) {
        return (
            <main className="min-h-screen bg-white pt-20 flex items-center justify-center">
                <Navbar />
                <div className="max-w-md w-full px-6 text-center space-y-8 animate-in fade-in zoom-in duration-700">
                    <div className="flex justify-center">
                        <CheckCircle2 className="w-20 h-20 text-accent" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-display font-bold uppercase tracking-tight mb-4">Order Confirmed</h1>
                        <p className="text-muted font-medium">Thank you for your purchase. We've received your order and are preparing it for shipment.</p>
                    </div>
                    <div className="pt-8">
                        <Link href="/shop" className="button-shopify inline-block px-12 py-4">
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </main>
        )
    }

    if (cart.length === 0) {
        return (
            <main className="min-h-screen bg-white pt-20 flex items-center justify-center">
                <Navbar />
                <div className="text-center space-y-6">
                    <p className="text-muted italic">Your bag is currently empty.</p>
                    <Link href="/shop" className="button-shopify inline-block px-12 py-4">
                        Return to Shop
                    </Link>
                </div>
            </main>
        )
    }

    return (
        <main className="min-h-screen bg-white pt-20">
            <Navbar />

            <div className="max-w-7xl mx-auto px-6 sm:px-12 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

                    {/* Checkout Form */}
                    <div className="space-y-12">
                        <div>
                            <h1 className="text-3xl font-display font-bold uppercase tracking-tight mb-8">Checkout</h1>
                            <div className="flex items-center space-x-2 text-[10px] uppercase font-bold tracking-widest text-muted">
                                <span>Information</span>
                                <ChevronRight className="w-3 h-3" />
                                <span>Shipping</span>
                                <ChevronRight className="w-3 h-3" />
                                <span className="text-primary">Payment</span>
                            </div>
                        </div>

                        <form onSubmit={handlePlaceOrder} className="space-y-10">
                            <section className="space-y-6">
                                <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-accent">Contact Information</h2>
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    required
                                    className="input-shopify capitalize-none"
                                />
                            </section>

                            <section className="space-y-6">
                                <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-accent">Shipping Address</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" placeholder="First name" required className="input-shopify" />
                                    <input type="text" placeholder="Last name" required className="input-shopify" />
                                </div>
                                <input type="text" placeholder="Address" required className="input-shopify" />
                                <div className="grid grid-cols-3 gap-4">
                                    <input type="text" placeholder="City" required className="input-shopify" />
                                    <input type="text" placeholder="State" required className="input-shopify" />
                                    <input type="text" placeholder="ZIP code" required className="input-shopify" />
                                </div>
                            </section>

                            <section className="space-y-6">
                                <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-accent">Payment Details</h2>
                                <div className="bg-secondary/30 p-8 border border-gray-100 flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <CreditCard className="w-5 h-5 text-muted" />
                                        <span className="text-sm font-medium italic">Simulation: All transactions are secure and encrypted.</span>
                                    </div>
                                    <ShieldCheck className="w-5 h-5 text-accent" />
                                </div>
                            </section>

                            <button type="submit" className="button-shopify w-full py-5 text-sm">
                                Place Order — ${cartTotal.toFixed(2)}
                            </button>
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:bg-secondary/20 lg:p-12 h-fit space-y-8">
                        <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-accent mb-8">Order Summary</h2>

                        <div className="space-y-6">
                            {cart.map(item => (
                                <div key={item.id} className="flex space-x-4">
                                    <div className="relative w-16 h-20 bg-secondary shrink-0 overflow-hidden">
                                        <Image src={item.image_url} alt={item.name} fill className="object-cover" />
                                        <span className="absolute -top-2 -right-2 bg-accent text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border-2 border-white">
                                            {item.quantity}
                                        </span>
                                    </div>
                                    <div className="flex-1 flex flex-col justify-center">
                                        <h3 className="text-xs font-bold text-primary uppercase">{item.name}</h3>
                                        <p className="text-[10px] text-muted italic mt-1 font-medium">One Size</p>
                                    </div>
                                    <div className="flex items-center">
                                        <p className="text-xs font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-8 border-t border-gray-200 space-y-3">
                            <div className="flex justify-between text-xs font-medium text-muted uppercase tracking-widest uppercase">
                                <span>Subtotal</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-xs font-medium text-muted uppercase tracking-widest">
                                <span>Shipping</span>
                                <span className="italic">Calculated at next step</span>
                            </div>
                            <div className="flex justify-between text-base font-display font-bold text-primary pt-4 uppercase">
                                <span>Total</span>
                                <span>USD ${cartTotal.toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="pt-12 space-y-6">
                            <div className="flex items-center space-x-4 text-muted">
                                <Truck className="w-5 h-5 opacity-50" />
                                <p className="text-[10px] uppercase font-bold tracking-widest">Free Express Shipping</p>
                            </div>
                            <div className="flex items-center space-x-4 text-muted">
                                <ShieldCheck className="w-5 h-5 opacity-50" />
                                <p className="text-[10px] uppercase font-bold tracking-widest">Carbon Neutral Delivery</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    )
}
