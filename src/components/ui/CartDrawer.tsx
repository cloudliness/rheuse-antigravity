'use client'

import { X, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCart } from '@/lib/context/CartContext'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

export function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const { cart, cartTotal, updateQuantity, removeFromCart } = useCart()

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/30 z-[60] backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
                    >
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                            <h2 className="text-xl font-display font-bold uppercase tracking-tight">Your Bag</h2>
                            <button onClick={onClose} className="p-2 hover:bg-secondary transition-colors">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-8">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <ShoppingBag className="w-12 h-12 text-muted/30" />
                                    <p className="text-muted font-medium">Your bag is empty.</p>
                                    <Link href="/" onClick={onClose} className="button-shopify">Start Shopping</Link>
                                </div>
                            ) : (
                                cart.map(item => (
                                    <div key={item.id} className="flex space-x-4">
                                        <div className="relative w-24 h-32 bg-secondary shrink-0 overflow-hidden">
                                            <Image src={item.image_url} alt={item.name} fill className="object-cover" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between py-1">
                                            <div>
                                                <div className="flex justify-between items-start">
                                                    <h3 className="text-sm font-bold text-primary mr-2 uppercase">{item.name}</h3>
                                                    <p className="text-sm font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                                                </div>
                                                <p className="text-[10px] text-muted uppercase tracking-widest mt-1 font-semibold">One Size</p>
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center border border-gray-200">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="p-1 hover:bg-secondary transition-colors"
                                                    >
                                                        <Minus className="w-3 h-3" />
                                                    </button>
                                                    <span className="px-3 text-xs font-bold w-8 text-center">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="p-1 hover:bg-secondary transition-colors"
                                                    >
                                                        <Plus className="w-3 h-3" />
                                                    </button>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-[10px] uppercase font-bold tracking-widest text-muted hover:text-accent"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {cart.length > 0 && (
                            <div className="p-6 border-t border-gray-100 bg-secondary/30">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-sm uppercase tracking-widest font-bold">Estimated Total</span>
                                    <span className="text-xl font-display font-bold text-primary">${cartTotal.toFixed(2)}</span>
                                </div>
                                <p className="text-[10px] text-muted mb-6 text-center uppercase font-semibold">Shipping & taxes calculated at checkout.</p>
                                <Link
                                    href="/checkout"
                                    onClick={onClose}
                                    className="button-shopify w-full flex items-center justify-center py-4"
                                >
                                    Checkout
                                </Link>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
