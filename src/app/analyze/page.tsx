"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FileJson,
    MapPin,
    Loader2,
    CheckCircle2,
    AlertCircle,
    Sprout,
    ChevronRight,
    Database,
    CloudLightning,
    Tractor,
    Calendar,
    FlaskConical,
    Activity,
    Droplets,
    TrendingUp,
    Dna,
    Search,
    AlertTriangle
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SoilData } from "@/types";
import { useRouter } from "next/navigation";

const DEFAULT_SOIL_JSON = {
    "pH": 6.8,
    "organic_carbon": 1.2,
    "nitrogen": 45,
    "phosphorus": 20,
    "potassium": 210,
    "sulphur": 12,
    "zinc": 1.1,
    "iron": 4.2,
    "manganese": 3.5,
    "copper": 0.4,
    "boron": 0.7,
    "electrical_conductivity": 0.3,
    "bulk_density": 1.4,
    "soil_texture": "sandy loam",
    "moisture_content": 18
};

export default function AnalyzePage() {
    const router = useRouter();
    const [jsonInput, setJsonInput] = useState(JSON.stringify(DEFAULT_SOIL_JSON, null, 2));
    const [isLocating, setIsLocating] = useState(false);
    const [location, setLocation] = useState<{ lat: number, lon: number } | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Agronomic Inputs
    const [agronomicInputs, setAgronomicInputs] = useState({
        crop_type: "Maize - Pioneer 3368",
        sowing_date: "2026-06-10",
        harvesting_date: "2026-10-05",
        planting_density: "60x25 cm",
        fertilizer_type_quantity: "Urea 120kg/ha, DAP 80kg/ha",
        pesticide_use: "Pre-emergence herbicide (Atrazine 2%)",
        pest_incidence: "Minor aphid attack observed",
        irrigation_access: "Partial",
        market_demand: "High demand in local mandis",
        seed_type: "Hybrid"
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setAgronomicInputs(prev => ({ ...prev, [name]: value }));
    };

    const handleGetLocation = () => {
        setIsLocating(true);
        setError(null);
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({
                        lat: position.coords.latitude,
                        lon: position.coords.longitude
                    });
                    setIsLocating(false);
                },
                (err) => {
                    setError("Failed to get location. Please allow location access.");
                    setIsLocating(false);
                }
            );
        } else {
            setError("Geolocation is not supported by your browser.");
            setIsLocating(false);
        }
    };

    const handleAnalyze = async () => {
        try {
            setIsAnalyzing(true);
            setError(null);

            const parsedSoil = JSON.parse(jsonInput) as SoilData;
            sessionStorage.setItem("soilData", JSON.stringify(parsedSoil));
            sessionStorage.setItem("location", JSON.stringify(location));
            sessionStorage.setItem("agronomicInputs", JSON.stringify(agronomicInputs));

            // Simulate analysis delay for UX
            await new Promise(resolve => setTimeout(resolve, 2000));
            router.push("/dashboard");
        } catch (err) {
            setError("Invalid JSON format. Please check your soil data input.");
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F9F8F3] p-6 lg:p-12 relative overflow-x-hidden pt-24">
            {/* Background Orbs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -mr-64 -mt-32 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-highlight/5 rounded-full blur-[120px] -ml-64 -mb-32 pointer-events-none" />

            <div className="max-w-7xl mx-auto space-y-12">
                <header className="text-center space-y-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto shadow-xl mb-4"
                    >
                        <Search className="w-8 h-8 text-white" />
                    </motion.div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-primary font-poppins tracking-tight">Farm Diagnostics & Advisory</h1>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">
                        Complete the sections below to generate your comprehensive SmartAgro AI report.
                    </p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Column 1: Soil & Location */}
                    <div className="lg:col-span-1 space-y-8">
                        <Card className="border-none shadow-xl bg-white/70 backdrop-blur-2xl overflow-hidden">
                            <CardHeader className="bg-primary/5 border-b border-primary/10">
                                <CardTitle className="text-lg flex items-center gap-2 text-primary font-poppins">
                                    <Database className="w-5 h-5" /> 1️⃣ Soil & Position
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6 space-y-6">
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <label className="text-sm font-bold text-slate-700">Soil Data (JSON)</label>
                                        <button
                                            onClick={() => setJsonInput(JSON.stringify(DEFAULT_SOIL_JSON, null, 2))}
                                            className="text-[10px] uppercase font-bold text-primary hover:underline"
                                        >
                                            Reset Demo
                                        </button>
                                    </div>
                                    <textarea
                                        value={jsonInput}
                                        onChange={(e) => setJsonInput(e.target.value)}
                                        className="w-full h-[250px] p-4 font-mono text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                                        placeholder="Paste JSON here..."
                                    />
                                </div>

                                <div className="pt-4 border-t border-slate-100">
                                    <label className="text-sm font-bold text-slate-700 block mb-3">Farm Location</label>
                                    <div className={`p-4 rounded-xl border transition-all ${location ? 'bg-green-50 border-green-200' : 'bg-white border-slate-200'}`}>
                                        {location ? (
                                            <div className="flex items-center gap-3">
                                                <CheckCircle2 className="text-green-600 w-5 h-5" />
                                                <div>
                                                    <p className="text-xs font-bold text-green-700">Location Synchronized</p>
                                                    <p className="text-[10px] text-green-600 font-mono">{location.lat.toFixed(4)}, {location.lon.toFixed(4)}</p>
                                                </div>
                                            </div>
                                        ) : (
                                            <button
                                                onClick={handleGetLocation}
                                                disabled={isLocating}
                                                className="w-full flex items-center justify-center gap-2 py-3 bg-white border border-primary/20 text-primary rounded-lg text-sm font-bold hover:bg-primary/5 transition-all"
                                            >
                                                {isLocating ? <Loader2 className="w-4 h-4 animate-spin" /> : <MapPin className="w-4 h-4" />}
                                                {isLocating ? "Detecting..." : "Pinpoint Location"}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Column 2 & 3: Agronomic Inputs */}
                    <div className="lg:col-span-2 space-y-8">
                        <Card className="border-none shadow-xl bg-white/70 backdrop-blur-2xl">
                            <CardHeader className="bg-earth/5 border-b border-earth/10">
                                <CardTitle className="text-lg flex items-center gap-2 text-earth font-poppins">
                                    <Tractor className="w-5 h-5" /> 2️⃣ Agronomic & Management Inputs
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                                    {/* Agronomic Practices */}
                                    <div className="space-y-6">
                                        <h4 className="text-md font-bold text-primary flex items-center gap-2 border-b border-slate-100 pb-2">
                                            <Sprout className="w-4 h-4" /> Agronomic Practices
                                        </h4>
                                        <div className="space-y-4">
                                            <InputField label="Crop Type & Variety" name="crop_type" value={agronomicInputs.crop_type} onChange={handleInputChange} placeholder="e.g. Maize - Pioneer 3368" icon={<Tractor className="w-4 h-4" />} />
                                            <div className="grid grid-cols-2 gap-4">
                                                <InputField label="Sowing Date" name="sowing_date" type="date" value={agronomicInputs.sowing_date} onChange={handleInputChange} icon={<Calendar className="w-4 h-4" />} />
                                                <InputField label="Harvesting Date" name="harvesting_date" type="date" value={agronomicInputs.harvesting_date} onChange={handleInputChange} icon={<Calendar className="w-4 h-4" />} />
                                            </div>
                                            <InputField label="Planting Density" name="planting_density" value={agronomicInputs.planting_density} onChange={handleInputChange} placeholder="e.g. 60x25 cm" icon={<Activity className="w-4 h-4" />} />
                                        </div>
                                    </div>

                                    {/* Fertilizer & Inputs */}
                                    <div className="space-y-6">
                                        <h4 className="text-md font-bold text-primary flex items-center gap-2 border-b border-slate-100 pb-2">
                                            <FlaskConical className="w-4 h-4" /> Fertilizer & Inputs
                                        </h4>
                                        <div className="space-y-4">
                                            <InputField label="Fertilizer Type & Quantity" name="fertilizer_type_quantity" value={agronomicInputs.fertilizer_type_quantity} onChange={handleInputChange} placeholder="e.g. Urea 120kg/ha" icon={<FlaskConical className="w-4 h-4" />} />
                                            <InputField label="Pesticide / Herbicide Use" name="pesticide_use" value={agronomicInputs.pesticide_use} onChange={handleInputChange} placeholder="e.g. Atrazine 2%" icon={<AlertTriangle className="w-4 h-4" />} />
                                        </div>

                                        <h4 className="text-md font-bold text-primary flex items-center gap-2 border-b border-slate-100 pb-2 mt-8">
                                            <Activity className="w-4 h-4" /> Biological Health
                                        </h4>
                                        <InputField label="Pest or Disease Incidence" name="pest_incidence" value={agronomicInputs.pest_incidence} onChange={handleInputChange} placeholder="Existing issues..." icon={<AlertTriangle className="w-4 h-4" />} />
                                    </div>

                                    {/* Socio-Economic */}
                                    <div className="space-y-6">
                                        <h4 className="text-md font-bold text-primary flex items-center gap-2 border-b border-slate-100 pb-2">
                                            <TrendingUp className="w-4 h-4" /> Management & Market
                                        </h4>
                                        <div className="space-y-4">
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                                                    <Droplets className="w-4 h-4" /> Access to Irrigation
                                                </label>
                                                <select
                                                    name="irrigation_access"
                                                    value={agronomicInputs.irrigation_access}
                                                    onChange={handleInputChange}
                                                    className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none transition-all"
                                                >
                                                    <option value="Yes">Yes</option>
                                                    <option value="No">No</option>
                                                    <option value="Partial">Partial</option>
                                                </select>
                                            </div>
                                            <InputField label="Market Price or Demand" name="market_demand" value={agronomicInputs.market_demand} onChange={handleInputChange} placeholder="Local market signals..." icon={<TrendingUp className="w-4 h-4" />} />
                                        </div>
                                    </div>

                                    {/* Genetic */}
                                    <div className="space-y-6">
                                        <h4 className="text-md font-bold text-primary flex items-center gap-2 border-b border-slate-100 pb-2">
                                            <Dna className="w-4 h-4" /> Technological & Genetic
                                        </h4>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                                                <Dna className="w-4 h-4" /> Seed Type
                                            </label>
                                            <select
                                                name="seed_type"
                                                value={agronomicInputs.seed_type}
                                                onChange={handleInputChange}
                                                className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none transition-all"
                                            >
                                                <option value="Hybrid">Hybrid</option>
                                                <option value="Local">Local</option>
                                                <option value="GMO">GMO</option>
                                            </select>
                                        </div>
                                    </div>

                                </div>

                                <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
                                    <div className="text-sm text-slate-500 flex items-center gap-2">
                                        <CheckCircle2 className="text-primary w-4 h-4" />
                                        All inputs will be analyzed by Gemini Pro AI
                                    </div>

                                    <button
                                        onClick={handleAnalyze}
                                        disabled={isAnalyzing || !location}
                                        className="group relative w-full md:w-80 h-16 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all disabled:opacity-50 disabled:grayscale overflow-hidden"
                                    >
                                        <AnimatePresence mode="wait">
                                            {isAnalyzing ? (
                                                <motion.div
                                                    key="loading"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    className="flex items-center justify-center gap-3"
                                                >
                                                    <Loader2 className="w-6 h-6 animate-spin" />
                                                    Running AI Diagnostics...
                                                </motion.div>
                                            ) : (
                                                <motion.div
                                                    key="ready"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    className="flex items-center justify-center gap-3"
                                                >
                                                    Generate Advisory Report
                                                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                        {isAnalyzing && (
                                            <motion.div
                                                initial={{ x: "-100%" }}
                                                animate={{ x: "100%" }}
                                                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                                            />
                                        )}
                                    </button>
                                </div>

                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-6 p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-3 border border-red-100"
                                    >
                                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                        <p className="text-sm font-medium">{error}</p>
                                    </motion.div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                </div>
            </div>
        </div>
    );
}

function InputField({ label, icon, ...props }: any) {
    return (
        <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                {icon}
                {label}
            </label>
            <input
                {...props}
                className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-slate-300"
            />
        </div>
    );
}
