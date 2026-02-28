import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/ui/Navbar'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function AccountPage({
    searchParams,
}: {
    searchParams: { preview?: string }
}) {
    let session = null
    try {
        const supabase = createClient()
        const { data: { session: activeSession } } = await supabase.auth.getSession()
        session = activeSession
    } catch (e) {
        console.warn('Supabase not configured, using guest mode for preview.')
    }

    // If no session, redirect to login unless preview mode is explicitly requested.
    const isPreview = searchParams.preview === 'true'
    if (!session && !isPreview) {
        return redirect('/login')
    }

    // Dummy user for preview if no session
    const user = session?.user || { email: 'guest@example.com' }

    const signOut = async () => {
        'use server'
        const supabase = createClient()
        await supabase.auth.signOut()
        return redirect('/login')
    }

    return (
        <main className="min-h-screen bg-white pt-20">
            <Navbar />
            <div className="max-w-7xl mx-auto px-6 sm:px-12 py-20">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 border-b border-gray-100 pb-12">
                    <div>
                        <h1 className="text-3xl font-display font-bold uppercase tracking-tight mb-2">My Account</h1>
                        <p className="text-sm text-muted">Welcome back, {user.email}</p>
                    </div>
                    <form>
                        <button
                            formAction={signOut}
                            className="text-[10px] uppercase font-bold tracking-[0.2em] border-b-2 border-accent pb-1 hover:text-accent transition-colors mt-6 md:mt-0"
                        >
                            Logout
                        </button>
                    </form>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    <div className="lg:col-span-2 space-y-12">
                        <section>
                            <h2 className="text-xs uppercase tracking-[0.3em] font-bold mb-8 text-accent">Order History</h2>
                            <div className="bg-secondary/50 p-12 text-center border border-dashed border-gray-200">
                                <p className="text-sm text-muted font-medium italic">You haven't placed any orders yet.</p>
                            </div>
                        </section>
                    </div>

                    <div className="space-y-12">
                        <section>
                            <h2 className="text-xs uppercase tracking-[0.3em] font-bold mb-8 text-accent">Account Details</h2>
                            <div className="space-y-6">
                                <div>
                                    <p className="text-[10px] uppercase font-bold tracking-widest text-muted mb-1">Default Address</p>
                                    <p className="text-sm font-medium leading-relaxed italic">No address on file yet. Please add an address for faster checkout.</p>
                                </div>
                                <button className="text-[10px] uppercase font-bold tracking-widest border-b-2 border-gray-200 pb-1 hover:border-accent transition-colors">
                                    View Addresses (0)
                                </button>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </main>
    )
}
