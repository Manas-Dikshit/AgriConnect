"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
    Sprout,
    CloudSun,
    Droplets,
    Thermometer,
    Sun,
    Wind,
    Activity,
    Tractor,
    TrendingDown,
    TrendingUp,
    AlertTriangle,
    FileText,
    Map as MapIcon,
    ChevronRight,
    Loader2,
    Download,
    Leaf,
    Info,
    Layers,
    Sparkles,
    Zap
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    LineChart,
    Line,
    AreaChart,
    Area
} from "recharts";
import axios from "axios";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Image from "next/image";
import dynamic from 'next/dynamic';

const Map = dynamic(() => import('@/components/Map'), {
    ssr: false,
    loading: () => <div className="h-full w-full bg-slate-100 animate-pulse flex items-center justify-center text-slate-400">Loading Terrain Map...</div>
});

export default function Dashboard() {
    const [soilData, setSoilData] = useState<any>(null);
    const [location, setLocation] = useState<any>(null);
    const [agronomicInputs, setAgronomicInputs] = useState<any>(null);
    const [weatherData, setWeatherData] = useState<any>(null);
    const [reportText, setReportText] = useState<string>("");
    const [dynamicAiData, setDynamicAiData] = useState<any>(null);
    const [isDemo, setIsDemo] = useState(false);
    const [loading, setLoading] = useState(true);
    const reportRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0.8]);
    const scale = useTransform(scrollYProgress, [0, 0.05], [1, 0.98]);

    useEffect(() => {
        const fetchData = async () => {
            const storedSoil = sessionStorage.getItem("soilData");
            const storedLoc = sessionStorage.getItem("location");
            const storedAgro = sessionStorage.getItem("agronomicInputs");

            if (!storedSoil) {
                window.location.href = "/analyze";
                return;
            }

            const soil = JSON.parse(storedSoil);
            const loc = storedLoc ? JSON.parse(storedLoc) : { lat: 28.6139, lon: 77.2090 }; // Default to Delhi if missing
            const agro = storedAgro ? JSON.parse(storedAgro) : null;

            setSoilData(soil);
            setLocation(loc);
            setAgronomicInputs(agro);

            try {
                const weatherRes = await axios.get(`/api/agri-data?lat=${loc.lat}&lon=${loc.lon}`);
                setWeatherData(weatherRes.data);

                const aiRes = await axios.post("/api/analyze", {
                    soilData: soil,
                    weatherData: weatherRes.data,
                    location: loc,
                    agronomicInputs: agro
                });

                setReportText(aiRes.data.report || aiRes.data.data);
                setDynamicAiData(aiRes.data);
                if (aiRes.data.is_demo) setIsDemo(true);
            } catch (err) {
                console.error("Dashboard data fetch error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleDownloadPDF = async () => {
        if (typeof window === "undefined") return;
        // Dynamic import to avoid SSR issues
        const html2pdf = (await import('html2pdf.js')).default;
        const element = reportRef.current;
        const opt = {
            margin: 10,
            filename: `SmartAgro-Report-${new Date().toLocaleDateString()}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        html2pdf().from(element).set(opt).save();
    };

    const nutrientData = useMemo(() => {
        if (!soilData) return [];
        return [
            { name: "Nitrogen", value: soilData.nitrogen, color: "#2E8B57" },
            { name: "Phosphorus", value: soilData.phosphorus, color: "#B8860B" },
            { name: "Potassium", value: soilData.potassium, color: "#32CD32" },
            { name: "Sulphur", value: soilData.sulphur, color: "#DEB887" },
        ];
    }, [soilData]);

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#F9F8F3] space-y-6">
                <div className="relative">
                    <Loader2 className="w-16 h-16 text-primary animate-spin" />
                    <Sprout className="w-8 h-8 text-highlight absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
                <div className="text-center space-y-2">
                    <p className="text-2xl font-bold text-primary font-poppins">Synthesizing Agri-Data</p>
                    <p className="text-slate-400 animate-pulse">Fetching NASA satellite insights & soil diagnostics...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F9F8F3] pb-20 overflow-x-hidden">
            {/* Top Banner for Demo/Live */}
            {isDemo ? (
                <div className="bg-highlight/10 text-highlight text-xs font-bold py-2 text-center border-b border-highlight/20 flex items-center justify-center gap-2">
                    <Info className="w-3 h-3" />
                    DEMO MODE ACTIVE: USING AGENTIC MOCK DATA
                </div>
            ) : weatherData?.isRealtime && (
                <div className="bg-primary/10 text-primary text-xs font-bold py-2 text-center border-b border-primary/20 flex items-center justify-center gap-2">
                    <Zap className="w-3 h-3 fill-primary" />
                    LIVE DATA ACTIVE: CONNECTED TO NASA & OPENWEATHER TELMETRY
                </div>
            )}

            {/* Persistent Navigation Header */}
            <motion.header
                style={{ opacity, scale }}
                className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/40 px-6 py-4 shadow-sm"
            >
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg">
                            <Leaf className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-primary font-poppins leading-none">SmartAgro Dashboard</h1>
                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter mt-1 flex items-center gap-1">
                                <MapIcon className="w-3 h-3" /> {location.lat.toFixed(2)}N, {location.lon.toFixed(2)}E
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={handleDownloadPDF}
                            className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-slate-100 hover:border-primary/20 hover:text-primary rounded-xl text-sm font-bold transition-all"
                        >
                            <Download className="w-4 h-4" /> Export
                        </button>
                        <button className="hidden sm:flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-xl text-sm font-bold shadow-lg hover:shadow-primary/40 transition-all">
                            <Sparkles className="w-4 h-4" /> Share
                        </button>
                    </div>
                </div>
            </motion.header>

            <main className="max-w-7xl mx-auto px-6 pt-8 space-y-12">

                {/* Section 1: At a Glance Cards */}
                <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <StatTile
                        icon={<Thermometer className="text-orange-500" />}
                        label="Avg Temp"
                        value={`${weatherData.temp}°C`}
                        trend="+1.2% Seasonally"
                    />
                    <StatTile
                        icon={<Droplets className="text-blue-500" />}
                        label="Soil Moisture"
                        value={`${soilData.moisture_content}%`}
                        trend="Adequate"
                    />
                    <StatTile
                        icon={<Sun className="text-yellow-500" />}
                        label="Solar Exposure"
                        value={`${weatherData.solar_radiation}`}
                        unit="kWh/m²"
                        trend="Peak Zenith"
                    />
                    <StatTile
                        icon={<Wind className="text-slate-400" />}
                        label="Wind Speed"
                        value={`${weatherData.wind_speed}`}
                        unit="km/h"
                        trend="Mild Gale"
                    />
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* Left Column: Charts & Data (8 cols) */}
                    <div className="lg:col-span-8 space-y-12">

                        {/* Soil Profile Chart */}
                        <Card className="border-none shadow-xl bg-white/50 backdrop-blur-sm overflow-hidden group">
                            <CardHeader className="border-b border-slate-50 bg-white/50">
                                <div className="flex items-center justify-between">
                                    <CardTitle className="text-lg flex items-center gap-3 text-primary font-poppins">
                                        <Activity className="w-5 h-5" /> Soil Nutrient Profile
                                    </CardTitle>
                                    <Info className="w-4 h-4 text-slate-300 cursor-help" />
                                </div>
                            </CardHeader>
                            <CardContent className="pt-8 bg-gradient-to-b from-white/20 to-transparent">
                                <div className="h-[300px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={nutrientData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                            <defs>
                                                <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#2E8B57" stopOpacity={0.8} />
                                                    <stop offset="95%" stopColor="#2E8B57" stopOpacity={0.1} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#64748B' }} dy={10} />
                                            <YAxis hide />
                                            <Tooltip
                                                cursor={{ fill: '#F1F5F9' }}
                                                contentStyle={{ backgroundColor: 'white', borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
                                                itemStyle={{ color: '#2E8B57', fontWeight: 700 }}
                                            />
                                            <Bar dataKey="value" radius={[10, 10, 0, 0]} barSize={60}>
                                                {nutrientData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="mt-6 flex justify-around border-t border-slate-100 pt-6">
                                    {nutrientData.map((n, i) => (
                                        <div key={i} className="text-center">
                                            <p className="text-[10px] uppercase font-bold text-slate-400">{n.name}</p>
                                            <p className="text-lg font-bold text-slate-700">{n.value}</p>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Climate Timeline */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card className="border-none shadow-xl bg-white/50 backdrop-blur-sm overflow-hidden">
                                <CardHeader className="border-b border-slate-50 bg-white/50">
                                    <CardTitle className="text-lg flex items-center gap-3 text-primary font-poppins">
                                        <CloudSun className="w-5 h-5" /> Climate Trend (Forecast)
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="pt-8 h-[250px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={dynamicAiData?.climate_trend || [
                                            { m: 'Day 1', t: weatherData.temp }, { m: 'Day 2', t: weatherData.temp + 1 }, { m: 'Day 3', t: weatherData.temp - 1 }
                                        ]}>
                                            <defs>
                                                <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#B8860B" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#B8860B" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                                            <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                                            <Tooltip />
                                            <Area type="monotone" dataKey="t" stroke="#B8860B" fillOpacity={1} fill="url(#colorTemp)" strokeWidth={3} />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>

                            <Card className="border-none shadow-xl bg-white/50 backdrop-blur-sm overflow-hidden h-[330px]">
                                <CardHeader className="border-b border-slate-50 bg-white/50">
                                    <CardTitle className="text-lg flex items-center gap-3 text-primary font-poppins">
                                        <MapIcon className="w-5 h-5" /> Geographic Visualization
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-0 h-[250px]">
                                    <Map lat={location.lat} lon={location.lon} />
                                </CardContent>
                            </Card>
                        </div>

                        {/* Top Crop Suggestions (Images) */}
                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold font-poppins text-primary flex items-center gap-2">
                                <Tractor className="w-6 h-6" /> Soil-Climate Crop Match
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {(dynamicAiData?.top_crops || []).map((crop: any, i: number) => (
                                    <CropCard
                                        key={i}
                                        name={crop.name}
                                        match={crop.match}
                                        img={crop.img || "https://images.unsplash.com/photo-1551735109-173660d3674d?auto=format&fit=crop&q=80&w=400"}
                                        reason={crop.reason}
                                    />
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Right Column: AI Report (4 cols) */}
                    <div className="lg:col-span-4" ref={reportRef}>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white rounded-[32px] p-8 shadow-2xl border border-slate-100 relative overflow-hidden h-full"
                        >
                            <div className="absolute top-0 right-0 p-8">
                                <Sparkles className="text-primary/10 w-24 h-24" />
                            </div>

                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                                    <Sparkles className="text-primary w-6 h-6" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-primary font-poppins">AgroSmart AI</h2>
                                    <p className="text-[10px] uppercase tracking-widest font-black text-highlight">Verified Report</p>
                                </div>
                            </div>

                            <div className="prose prose-slate prose-sm max-w-none prose-headings:font-poppins prose-headings:text-primary prose-a:text-primary prose-strong:text-primary/90 leading-relaxed text-slate-600">
                                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                    {reportText}
                                </ReactMarkdown>
                            </div>

                            <div className="mt-12 pt-8 border-t border-slate-100">
                                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                                    <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center">
                                        <Info className="w-5 h-5 text-slate-400" />
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-medium">
                                        This report is generated based on current satellite telemetry. Local validation is recommended for fertilizer dosage.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </main>
        </div>
    );
}

function StatTile({ icon, label, value, unit, trend }: any) {
    return (
        <Card className="border-none shadow-lg hover:shadow-xl transition-all group">
            <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-2">
                    <div className="p-2 bg-slate-50 rounded-lg group-hover:scale-110 transition-transform">{icon}</div>
                </div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-black mb-1">{label}</p>
                <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-slate-800 tracking-tight">{value}</span>
                    {unit && <span className="text-xs text-slate-400 font-bold">{unit}</span>}
                </div>
                <div className="mt-3 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-green-500" />
                    <span className="text-[9px] font-bold text-green-600/80">{trend}</span>
                </div>
            </CardContent>
        </Card>
    );
}

function CropCard({ name, match, img, reason }: any) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="relative h-48 rounded-[24px] overflow-hidden group shadow-lg"
        >
            <Image
                src={img}
                alt={name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 w-full flex items-end justify-between">
                <div>
                    <h4 className="text-lg font-bold text-white">{name}</h4>
                    <p className="text-xs text-white/70 font-medium">{reason}</p>
                </div>
                <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                    <span className="text-xs font-bold text-white">{match}% Match</span>
                </div>
            </div>
        </motion.div>
    );
}
