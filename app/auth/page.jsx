"use client"
import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { supabase } from '@/services/supabaseClient'

const Login = () => {
    const signInWithGoogle = async() => {
        const {error} = await supabase.auth.signInWithOAuth({
            provider: 'google',
        })

        if (error) {
            console.error('Error signing in with Google:', error.message)
        }
    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 relative overflow-hidden">
            <div className="absolute inset-0 w-full h-full pointer-events-none">
                <div className="absolute top-[10%] left-[10%] w-[300px] h-[300px] md:w-[400px] md:h-[400px] bg-purple-400/30 rounded-full mix-blend-multiply filter blur-2xl animate-blob"></div>
                <div className="absolute top-[30%] right-[10%] w-[250px] h-[250px] md:w-[350px] md:h-[350px] bg-indigo-300/30 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-[10%] left-[30%] w-[200px] h-[200px] md:w-[300px] md:h-[300px] bg-pink-300/30 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-4000"></div>
            </div>

            <div className="relative z-10 w-full max-w-4xl mx-auto px-4">
                <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-8 md:gap-12">
                    <div className="flex-1 text-center md:text-left mt-8 md:mt-0">
                        <Image
                            className="w-[140px] md:w-[180px] mx-auto md:mx-0 mb-4 drop-shadow-2xl animate-float"
                            src={'/logo.png'}
                            alt="logo"
                            width={180}
                            height={180}
                            priority
                        />
                        <h1 className="text-3xl md:text-5xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200">
                            Welcome to <span className="text-purple-300">Aicruiter</span>
                        </h1>
                        <p className="text-base md:text-lg text-purple-100/90 max-w-md mx-auto md:mx-0">
                            Your next-generation AI-powered recruitment platform. Streamline your hiring process with intelligent automation.
                        </p>
                    </div>

                    <div className="flex-1 w-full max-w-md">
                        <div className="backdrop-blur-lg bg-white/10 p-6 md:p-8 rounded-2xl border border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] hover:shadow-[0_8px_32px_0_rgba(31,38,135,0.57)] transition-all duration-500">
                            <div className="relative w-full aspect-video mb-6 md:mb-8 rounded-xl overflow-hidden group">
                                <Image
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                    src={'/login.png'}
                                    alt="login"
                                    width={600}
                                    height={400}
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            </div>

                            <div className="space-y-5 md:space-y-6">
                                <div className="text-center">
                                    <h2 className="text-2xl md:text-3xl font-bold mb-1 md:mb-2 text-white">
                                        Welcome Back
                                    </h2>
                                    <p className="text-purple-100/80 text-sm md:text-base">
                                        Continue with your Google Account
                                    </p>
                                </div>

                                <Button
                                onClick={signInWithGoogle}
                                    className="w-full bg-white hover:bg-purple-50 text-purple-900 font-semibold px-6 py-4 md:px-8 md:py-6 rounded-xl md:rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-xl group relative overflow-hidden cursor-pointer"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    <div className="relative flex items-center justify-center gap-2 md:gap-3">
                                        <svg className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24">
                                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                                        </svg>
                                        <span className="text-sm md:text-base">Sign in with Google</span>
                                    </div>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
