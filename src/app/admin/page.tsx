'use client'

import React, { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/ui/Navbar'
import { Plus, Edit, Trash2, Package, X, Save } from 'lucide-react'

// Initial dummy products
const INITIAL_PRODUCTS = [
    { id: '1', name: 'Bamboo Straw Set', price: 12.00, stock: 45, category: 'Straws' },
    { id: '2', name: 'Organic Linen Napkins', price: 24.00, stock: 20, category: 'Tableware' },
    { id: '3', name: 'Evergreen Water Bottle', price: 35.00, stock: 15, category: 'Hydration' },
]

export default function AdminDashboard() {
    const [products, setProducts] = useState(INITIAL_PRODUCTS)
    const [isEditing, setIsEditing] = useState<string | null>(null)
    const [isAdding, setIsAdding] = useState(false)
    const [formData, setFormData] = useState({ name: '', price: '', stock: '', category: '' })

    // Product Handlers
    const handleAddProduct = (e: React.FormEvent) => {
        e.preventDefault()
        const newProduct = {
            id: Math.random().toString(36).substr(2, 9),
            name: formData.name,
            price: parseFloat(formData.price),
            stock: parseInt(formData.stock),
            category: formData.category
        }
        setProducts([...products, newProduct])
        setIsAdding(false)
        setFormData({ name: '', price: '', stock: '', category: '' })
    }

    const handleEditProduct = (id: string) => {
        const product = products.find(p => p.id === id)
        if (product) {
            setFormData({
                name: product.name,
                price: product.price.toString(),
                stock: product.stock.toString(),
                category: product.category
            })
            setIsEditing(id)
        }
    }

    const handleUpdateProduct = (e: React.FormEvent) => {
        e.preventDefault()
        setProducts(products.map(p =>
            p.id === isEditing
                ? { ...p, ...formData, price: parseFloat(formData.price), stock: parseInt(formData.stock) }
                : p
        ))
        setIsEditing(null)
        setFormData({ name: '', price: '', stock: '', category: '' })
    }

    const handleDeleteProduct = (id: string) => {
        setProducts(products.filter(p => p.id !== id))
    }

    return (
        <main className="min-h-screen bg-white pt-20">
            <Navbar />
            <div className="max-w-7xl mx-auto px-6 sm:px-12 py-20">

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
                    <div>
                        <h1 className="text-3xl font-display font-bold uppercase tracking-tight mb-2">Admin Dashboard</h1>
                        <p className="text-sm text-muted italic">Simulated Product Management Mode</p>
                    </div>
                    {!isAdding && !isEditing && (
                        <button
                            onClick={() => setIsAdding(true)}
                            className="button-shopify flex items-center space-x-2 mt-6 md:mt-0"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Add New Product</span>
                        </button>
                    )}
                </div>

                {/* Form for Add/Edit */}
                {(isAdding || isEditing) && (
                    <div className="bg-secondary/20 p-8 border border-gray-100 mb-12 animate-in fade-in slide-in-from-top-4 duration-500">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-accent">
                                {isAdding ? 'Add New Product' : 'Edit Product'}
                            </h2>
                            <button onClick={() => { setIsAdding(false); setIsEditing(null); }} className="text-muted hover:text-primary">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <form onSubmit={isAdding ? handleAddProduct : handleUpdateProduct} className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div className="md:col-span-2">
                                <label className="text-[10px] uppercase font-bold tracking-widest text-muted mb-2 block">Product Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    className="input-shopify"
                                    placeholder="Enter product name"
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-[10px] uppercase font-bold tracking-widest text-muted mb-2 block">Category</label>
                                <input
                                    type="text"
                                    value={formData.category}
                                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                                    className="input-shopify"
                                    placeholder="e.g. Tableware"
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] uppercase font-bold tracking-widest text-muted mb-2 block">Price</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={formData.price}
                                        onChange={e => setFormData({ ...formData, price: e.target.value })}
                                        className="input-shopify"
                                        placeholder="0.00"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] uppercase font-bold tracking-widest text-muted mb-2 block">Stock</label>
                                    <input
                                        type="number"
                                        value={formData.stock}
                                        onChange={e => setFormData({ ...formData, stock: e.target.value })}
                                        className="input-shopify"
                                        placeholder="0"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="md:col-span-4 flex justify-end pt-4">
                                <button type="submit" className="button-shopify px-12 flex items-center space-x-2">
                                    <Save className="w-4 h-4" />
                                    <span>{isAdding ? 'Create Product' : 'Save Changes'}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {[
                        { label: 'Total Sales (Sim)', value: '$4,250.00' },
                        { label: 'Active Orders', value: '12' },
                        { label: 'Products', value: products.length.toString() },
                        { label: 'Low Stock', value: products.filter(p => p.stock < 20).length.toString() }
                    ].map((stat, i) => (
                        <div key={i} className="bg-secondary/30 p-8 border border-gray-100">
                            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-muted mb-2">{stat.label}</p>
                            <p className="text-2xl font-display font-bold text-primary">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Product Table */}
                <div className="border border-gray-100 overflow-x-auto">
                    <table className="w-full text-left min-w-[600px]">
                        <thead className="bg-secondary/50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 text-[10px] uppercase font-bold tracking-widest text-muted">Product</th>
                                <th className="px-6 py-4 text-[10px] uppercase font-bold tracking-widest text-muted">Category</th>
                                <th className="px-6 py-4 text-[10px] uppercase font-bold tracking-widest text-muted">Price</th>
                                <th className="px-6 py-4 text-[10px] uppercase font-bold tracking-widest text-muted">Stock</th>
                                <th className="px-6 py-4 text-[10px] uppercase font-bold tracking-widest text-muted text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {products.map((p) => (
                                <tr key={p.id} className="hover:bg-secondary/10 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center space-x-4">
                                            <div className="w-10 h-10 bg-secondary flex items-center justify-center shrink-0">
                                                <Package className="w-5 h-5 text-muted opacity-50" />
                                            </div>
                                            <span className="text-sm font-bold text-primary uppercase">{p.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-xs font-medium text-muted uppercase tracking-widest">{p.category}</td>
                                    <td className="px-6 py-4 text-sm font-bold text-primary">${p.price.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <span className={`text-xs font-bold uppercase tracking-widest ${p.stock < 20 ? 'text-accent' : 'text-primary'}`}>
                                            {p.stock} units
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end space-x-4">
                                            <button
                                                onClick={() => handleEditProduct(p.id)}
                                                className="text-muted hover:text-primary transition-colors"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteProduct(p.id)}
                                                className="text-muted hover:text-accent transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {products.length === 0 && (
                    <div className="py-20 text-center border-x border-b border-gray-100">
                        <p className="text-muted italic">No products in inventory.</p>
                    </div>
                )}
            </div>
        </main>
    )
}
