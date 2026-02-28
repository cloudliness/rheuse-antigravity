import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Navbar } from '@/components/ui/Navbar'

export default async function LoginPage({
    searchParams,
}: {
    searchParams: { message: string }
}) {
    let session = null
    try {
        const supabase = createClient()
        const { data: { session: activeSession } } = await supabase.auth.getSession()
        session = activeSession
    } catch (e) {
        console.warn('Supabase not configured')
    }

    if (session) {
        return redirect('/account')
    }

    const signIn = async (formData: FormData) => {
        'use server'

        const email = formData.get('email') as string
        const password = formData.get('password') as string
        const supabase = createClient()

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        })

        if (error) {
            return redirect('/login?message=Could not authenticate user')
        }

        return redirect('/account')
    }

    const signUp = async (formData: FormData) => {
        'use server'

        const email = formData.get('email') as string
        const password = formData.get('password') as string
        const supabase = createClient()

        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
            },
        })

        if (error) {
            return redirect('/login?message=Could not authenticate user')
        }

        return redirect('/login?message=Check email to continue sign in process')
    }

    return (
        <main className="min-h-screen bg-white pt-20">
            <Navbar />
            <div className="max-w-md mx-auto px-6 py-20 flex flex-col justify-center">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-display font-bold uppercase tracking-tight mb-2">Login</h1>
                    <p className="text-sm text-muted">Please enter your e-mail and password:</p>
                </div>

                <form className="space-y-6">
                    <div className="space-y-4">
                        <div>
                            <label className="text-[10px] uppercase font-bold tracking-widest mb-2 block" htmlFor="email">
                                E-mail
                            </label>
                            <input
                                className="input-shopify capitalize-none"
                                name="email"
                                placeholder="you@example.com"
                                required
                            />
                        </div>
                        <div>
                            <label className="text-[10px] uppercase font-bold tracking-widest mb-2 block" htmlFor="password">
                                Password
                            </label>
                            <input
                                className="input-shopify"
                                type="password"
                                name="password"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-3 pt-4">
                        <button
                            formAction={signIn}
                            className="button-shopify w-full py-4 text-xs"
                        >
                            Sign In
                        </button>
                        <button
                            formAction={signUp}
                            className="w-full py-4 text-xs uppercase font-bold tracking-[0.2em] border border-gray-200 hover:bg-secondary transition-colors"
                        >
                            Create Account
                        </button>
                    </div>

                    {searchParams?.message && (
                        <p className="mt-4 p-4 bg-secondary text-primary text-center text-xs font-semibold uppercase tracking-widest">
                            {searchParams.message}
                        </p>
                    )}

                    <div className="pt-8 text-center">
                        <button type="button" className="text-[10px] uppercase font-bold tracking-widest text-muted hover:text-accent">
                            Forgot your password?
                        </button>
                    </div>
                </form>
            </div>
        </main>
    )
}
