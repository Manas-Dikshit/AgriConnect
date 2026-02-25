import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY || "");

export async function POST(req: NextRequest) {
    const body = await req.json();
    const { soilData, weatherData, location, agronomicInputs } = body;

    const demoResponse = {
        soil_score: 78,
        is_demo: true,
        top_crops: [
            { name: "Maize (Hybrid)", match: 92, reason: "Optimal pH & Solar", img: "https://images.unsplash.com/photo-1551735109-173660d3674d?w=400" },
            { name: "Soybean", match: 84, reason: "Phosphate Availability", img: "https://images.unsplash.com/photo-1594751414186-fd9f44619ca9?w=400" }
        ],
        climate_trend: [
            { m: 'May', t: 28 }, { m: 'Jun', t: 31 }, { m: 'Jul', t: 29 }, { m: 'Aug', t: 28 }, { m: 'Sep', t: 27 }
        ],
        report: `
# SmartAgro AI - Comprehensive Advisory (DEMO)

🌱 **1. Soil Health Diagnostic**
Your soil exhibits a healthy **pH of 6.8**, which is near-optimal. The **organic carbon level (1.2%)** is moderate. The **sandy loam texture** ensures excellent drainage.

�️ **2. Climate & Environmental Overview**
Currently, your location records temperature ranges (24.5°C) and solar radiation (5.2 kWh/m²). rainfall anomalies (120mm) suggest a deficit.

🌾 **3. Agronomic Practices Evaluation**
Your choice of **${agronomicInputs?.crop_type || "Maize"}** is compatible with the current conditions.

... (This is a simplified demo report. Add your Gemini API key for a full custom analysis)
    `
    };

    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY === "your_gemini_api_key_here") {
        return NextResponse.json(demoResponse);
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const prompt = `
      You are SmartAgroAI. Analyze the data below and return a JSON object.
      
      DATA:
      Soil: ${JSON.stringify(soilData)}
      Weather: ${JSON.stringify(weatherData)}
      Agronomic: ${JSON.stringify(agronomicInputs)}
      
      REQUIRED JSON STRUCTURE:
      {
        "soil_score": number (0-100),
        "top_crops": [{"name": "String", "match": number, "reason": "Short string", "img": "Unsplash URL for crop"}],
        "climate_trend": [{"m": "Month", "t": number (temp forecast)}],
        "report": "Full Markdown narrative report as specified in previous instructions including all sections (Soil, Climate, Practices, Fertilizer, Biological, Irrigation, Risk, Market, Genetic, Sustainability, Summary)."
      }
      
      Ensure "top_crops" contains 2-3 items.
      The "report" field must be a long, detailed Markdown string.
      Do not return anything except the JSON.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        const jsonMatch = text.match(/\{[\s\S]*\}/);
        const resultJson = jsonMatch ? JSON.parse(jsonMatch[0]) : JSON.parse(text);

        return NextResponse.json({ ...resultJson, is_demo: false });
    } catch (error) {
        console.error("Gemini API Error:", error);
        return NextResponse.json(demoResponse);
    }
}
