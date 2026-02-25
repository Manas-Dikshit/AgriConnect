import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY || "");

export async function POST(req: NextRequest) {
    const body = await req.json();
    const { soilData, weatherData, location } = body;

    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
        // Return a sample response if no API key is provided for demonstration
        return NextResponse.json({
            recommendations: {
                crop_suitability: [
                    { name: "Maize", score: 92, potential_yield: "6.5 tons/ha", profitability_index: 0.85 },
                    { name: "Chickpea", score: 88, potential_yield: "2.1 tons/ha", profitability_index: 0.78 },
                    { name: "Soybean", score: 84, potential_yield: "3.2 tons/ha", profitability_index: 0.72 }
                ],
                fertilizer_plan: "Apply 35 kg/ha Nitrogen before sowing. Use organic compost to improve carbon levels.",
                irrigation_advice: "Moderate irrigation required. Monitor soil moisture weekly as rainfall is 15% below average.",
                climate_risk: "Expected rainfall next month is 15% below average — irrigation needed. CO₂ levels trending upward.",
                soil_health_score: 78,
                agronomic_tips: [
                    "Use drought-tolerant hybrids for Maize.",
                    "Ensure proper drainage to prevent waterlogging during peak monsoon.",
                    "Consider crop rotation with legumes to improve soil Nitrogen naturally."
                ]
            }
        });
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const prompt = `
      As an expert agricultural scientist, analyze the following data and provide a comprehensive agronomic advisory report.
      
      SOIL DATA:
      ${JSON.stringify(soilData, null, 2)}
      
      WEATHER & ENVIRONMENTAL DATA:
      ${JSON.stringify(weatherData, null, 2)}
      
      LOCATION:
      Lat: ${location.lat}, Lon: ${location.lon}
      
      Please provide:
      1. Top 3 crop recommendations with suitability scores (0-100), potential yield, and profitability index.
      2. A specific fertilizer plan (N-P-K-S suggestions).
      3. Irrigation scheduling advice based on current evapotranspiration (ET0) and weather.
      4. Climate risk predictions.
      5. Practical agronomic tips.
      
      Format the response as a JSON object strictly following this structure:
      {
        "crop_suitability": [{"name": "...", "score": 0, "potential_yield": "...", "profitability_index": 0}],
        "fertilizer_plan": "...",
        "irrigation_advice": "...",
        "climate_risk": "...",
        "soil_health_score": 0,
        "agronomic_tips": ["...", "..."]
      }
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Extract JSON from text (sometimes Gemini wraps it in markdown)
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        const resultJson = jsonMatch ? JSON.parse(jsonMatch[0]) : JSON.parse(text);

        return NextResponse.json({ recommendations: resultJson });
    } catch (error) {
        console.error("Gemini API Error:", error);
        return NextResponse.json({ error: "AI analysis failed" }, { status: 500 });
    }
}
