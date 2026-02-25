"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    Sprout,
    MapPin,
    Zap,
    ArrowRight,
    Leaf,
    CloudSun,
    Database,
    CheckCircle2
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-[#F9F8F3] overflow-hidden font-sans">
            {/* Animated Background */}
            <div className="fixed inset-0 -z-10 bg-gradient-to-br from-green-500/10 via-amber-200/5 to-transparent animate-gradient-slow" />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6">
                <div className="max-w-7xl mx-auto text-center space-y-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium text-sm mb-4"
                    >
                        <Zap className="w-4 h-4 fill-primary" />
                        AI-Powered Agricultural Intelligence
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-6xl md:text-8xl font-bold font-poppins text-primary tracking-tight"
                    >
                        Smarter Fields. <br />
                        <span className="text-highlight">Higher Yields.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
                    >
                        SmartAgro combines deep soil diagnostics with real-time NASA climate data
                        to give you precision agronomic advice in seconds.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-6 justify-center pt-8"
                    >
                        <Link href="/analyze">
                            <button className="px-10 py-5 bg-primary text-white rounded-2xl font-bold text-xl hover:shadow-2xl hover:bg-primary/95 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3 shadow-xl">
                                Get Your Report
                                <ArrowRight className="w-6 h-6" />
                            </button>
                        </Link>
                        <Link href="/about">
                            <button className="px-10 py-5 bg-white text-primary border-2 border-primary/20 rounded-2xl font-bold text-xl hover:bg-white/50 transition-all shadow-lg">
                                How it Works
                            </button>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* 3-Step Guide */}
            <section className="py-24 px-6 relative">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-primary font-poppins mb-4">Precision in 3 Steps</h2>
                        <div className="h-1 w-20 bg-highlight mx-auto rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <StepCard
                            num="01"
                            icon={<Database className="w-8 h-8 text-primary" />}
                            title="Input Soil Data"
                            desc="Upload or paste your 15-parameter soil JSON for a deep chemical analysis."
                        />
                        <StepCard
                            num="02"
                            icon={<MapPin className="w-8 h-8 text-highlight" />}
                            title="Detect Location"
                            desc="We automatically pull climate, topography, and air data based on your GPS."
                        />
                        <StepCard
                            num="03"
                            icon={<Leaf className="w-8 h-8 text-accent" />}
                            title="Get AI Advisory"
                            desc="Receive a narrative-style report with crop suited for your specific land."
                        />
                    </div>
                </div>
            </section>

            {/* Trust Metrics */}
            <section className="py-20 bg-primary/5 border-y border-primary/10">
                <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 px-6">
                    <div className="text-center">
                        <div className="text-4xl font-bold text-primary mb-2">15+</div>
                        <div className="text-sm text-slate-500 font-medium">Soil Indicators</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-primary mb-2">NASA</div>
                        <div className="text-sm text-slate-500 font-medium">Satellite Data</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-primary mb-2">Gemini</div>
                        <div className="text-sm text-slate-500 font-medium">AI Reasoning</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-primary mb-2">98%</div>
                        <div className="text-sm text-slate-500 font-medium">Response Accuracy</div>
                    </div>
                </div>
            </section>

            <footer className="py-12 text-center text-slate-400 text-sm">
                <div className="flex justify-center gap-6 mb-4">
                    <Link href="/about" className="hover:text-primary transition-colors">About</Link>
                    <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
                    <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
                </div>
                <p>© 2026 SmartAgro. Empowering Agricultural Resilience.</p>
            </footer>
        </div>
    );
}

function StepCard({ num, icon, title, desc }: { num: string, icon: any, title: string, desc: string }) {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="relative p-8 rounded-3xl bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl overflow-hidden group"
        >
            <div className="absolute top-0 right-0 p-4 text-6xl font-black text-primary/5 select-none transition-all group-hover:text-primary/10">
                {num}
            </div>
            <div className="mb-6 p-4 bg-background rounded-2xl w-fit shadow-inner">
                {icon}
            </div>
            <h3 className="text-2xl font-bold mb-4 text-primary font-poppins">{title}</h3>
            <p className="text-slate-600 leading-relaxed">{desc}</p>
        </motion.div>
    );
}
