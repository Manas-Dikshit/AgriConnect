export interface SoilData {
    pH: number;
    organic_carbon: number;
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    sulphur: number;
    zinc: number;
    iron: number;
    manganese: number;
    copper: number;
    boron: number;
    electrical_conductivity: number;
    bulk_density: number;
    soil_texture: string;
    moisture_content: number;
}

export interface WeatherData {
    temp: number;
    humidity: number;
    rainfall: number;
    wind_speed: number;
    solar_radiation: number;
    et0: number;
}

export interface ClimateTrend {
    year: number;
    temp_anomaly: number;
    co2_level: number;
}

export interface Recommendation {
    crop_suitability: {
        name: string;
        score: number;
        potential_yield: string;
        profitability_index: number;
    }[];
    fertilizer_plan: string;
    irrigation_advice: string;
    climate_risk: string;
}
