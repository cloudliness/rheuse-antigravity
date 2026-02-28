'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ShoppingBag, User, Search, Menu } from 'lucide-react'
import { useCart } from '@/lib/context/CartContext'
import { CartDrawer } from './CartDrawer'

export function Navbar() {
    const { cartCount, isCartOpen, setIsCartOpen } = useCart()

    return (
        <>
            <nav className="fixed top-0 left-0 right-0 z-50 glass h-16 sm:h-20 flex items-center justify-between px-6 sm:px-12 border-b border-gray-100">
                {/* Mobile Menu Icon */}
                <div className="md:hidden">
                    <Menu className="w-6 h-6 text-primary cursor-pointer hover:opacity-70" />
                </div>

                {/* Navigation Links - Desktop */}
                <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-widest uppercase">
                    <Link href="/" className="hover:text-accent font-semibold">Home</Link>
                    <Link href="/shop" className="hover:text-accent font-semibold">Shop</Link>
                    <Link href="/about" className="hover:text-accent font-semibold">Our Mission</Link>
                </div>

                {/* Brand Logo */}
                <div className="absolute left-1/2 -translate-x-1/2">
                    <Link href="/">
                        <h1 className="text-xl sm:text-2xl font-display font-bold tracking-tighter uppercase whitespace-nowrap">
                            Rheuse <span className="text-accent underline decoration-2 underline-offset-4 decoration-accent/30 lowercase">utensils</span>
                        </h1>
                    </Link>
                </div>

                {/* Icons */}
                <div className="flex items-center space-x-5 sm:space-x-8">
                    <Search className="w-5 h-5 text-primary cursor-pointer hover:text-accent" />
                    <Link href="/account">
                        <User className="w-5 h-5 text-primary cursor-pointer hover:text-accent" />
                    </Link>
                    <div
                        className="relative cursor-pointer group"
                        onClick={() => setIsCartOpen(true)}
                    >
                        <ShoppingBag className="w-5 h-5 text-primary group-hover:text-accent" />
                        {cartCount > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 bg-accent text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                {cartCount}
                            </span>
                        )}
                    </div>
                </div>
            </nav>

            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
    )
}
