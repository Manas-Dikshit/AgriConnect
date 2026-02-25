"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Info, Target, Users, Code, ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-[#F7F5E9] p-8">
            <div className="max-w-4xl mx-auto space-y-12">
                <Link href="/" className="inline-flex items-center gap-2 text-primary hover:underline group">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Home
                </Link>

                <header className="text-center space-y-4">
                    <h1 className="text-4xl font-bold text-primary font-poppins">About SmartAgro</h1>
                    <p className="text-xl text-muted-foreground">
                        Bridging the gap between cutting-edge AI and traditional farming.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card className="hover:border-primary/30 transition-all">
                        <CardContent className="pt-8 space-y-4">
                            <div className="p-3 bg-primary/10 rounded-xl w-fit">
                                <Target className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold">Our Mission</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                To provide farmers with accessible, high-precision agronomic intelligence.
                                By combining local soil data with global satellite observations, we enable
                                sustainable and profitable decision-making.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="hover:border-earth/30 transition-all">
                        <CardContent className="pt-8 space-y-4">
                            <div className="p-3 bg-earth/10 rounded-xl w-fit">
                                <Code className="w-6 h-6 text-earth" />
                            </div>
                            <h3 className="text-xl font-bold">Our Technology</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                Powered by Next.js 14, Google Gemini AI, and data from NASA POWER,
                                Copernicus, and OpenWeather. Our platform utilizes advanced agentic
                                reasoning to synthesize complex environmental variables into actionable plans.
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <section className="bg-white/50 border border-border rounded-3xl p-8 md:p-12 space-y-8">
                    <h2 className="text-2xl font-bold text-primary">Key Indicators We Track</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <Indicator icon={<Info />} label="15+ Soil Parameters" />
                        <Indicator icon={<Info />} label="Daily ET₀ Data" />
                        <Indicator icon={<Info />} label="Slope & DEM" />
                        <Indicator icon={<Info />} label="Market Trends" />
                        <Indicator icon={<Info />} label="CO₂ Concentration" />
                        <Indicator icon={<Info />} label="Drought Indices" />
                        <Indicator icon={<Info />} label="Fertilizer NPV" />
                        <Indicator icon={<Info />} label="Pest Alerts" />
                    </div>
                </section>

                <footer className="text-center py-8 text-muted-foreground">
                    <p>Created by the Antigravity AI Team for Advanced Agentic Coding.</p>
                </footer>
            </div>
        </div>
    );
}

function Indicator({ icon, label }: { icon: any, label: string }) {
    return (
        <div className="flex flex-col items-center text-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-sm font-medium">{label}</span>
        </div>
    );
}
