'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/lib/context/CartContext'

interface ProductCardProps {
    product: {
        id: string
        name: string
        price: number
        image_url: string
        category: string
    }
}

export function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart()

    const handleQuickAdd = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        addToCart(product)
    }

    return (
        <Link href={`/product/${product.id}`} className="group block">
            <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                <Image
                    src={product.image_url}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <button
                        onClick={handleQuickAdd}
                        className="button-shopify w-full text-[10px] uppercase font-bold tracking-widest py-3"
                    >
                        Quick Add
                    </button>
                </div>
            </div>
            <div className="mt-4 flex flex-col items-center">
                <p className="text-[10px] uppercase tracking-widest text-muted font-bold mb-1">{product.category}</p>
                <h3 className="text-sm font-bold text-primary group-hover:text-accent uppercase tracking-tight">{product.name}</h3>
                <p className="mt-1 text-sm text-primary font-bold">${product.price.toFixed(2)}</p>
            </div>
        </Link>
    )
}
