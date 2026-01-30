export interface DailyForecast {
    date: string;
    maxTemp: number;
    minTemp: number;
    condition: string;
    icon: string;
    rainChance: number;
}

export interface WeatherData {
    // Current
    temp: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    windDir: string;
    conditions: string;
    icon: string;
    uv: number;
    visibility: number;
    pressure: number;

    // Air Quality
    aqi: {
        score: number; // 1-10 or US EPA index
        pm2_5: number;
        pm10: number;
        'us-epa-index'?: number;
        'gb-defra-index'?: number;
    };

    // Alerts
    alerts: {
        headline: string;
        severity: string;
        areas: string;
        desc: string;
    }[];

    // Forecast
    forecast: DailyForecast[];
    hourly: HourlyForecast[];
    astro: AstroData;
}

export interface HourlyForecast {
    time_epoch: number;
    time: string;
    temp_c: number;
    condition: {
        text: string;
        icon: string;
    };
    wind_kph: number;
    wind_degree: number;
    wind_dir: string;
    pressure_mb: number;
    precip_mm: number;
    humidity: number;
    cloud: number;
    feelslike_c: number;
    will_it_rain: number;
    chance_of_rain: number;
    will_it_snow: number;
    chance_of_snow: number;
    vis_km: number;
    uv: number;
}

export interface AstroData {
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
    moon_phase: string;
    moon_illumination: string;
}

export interface ComfortScoreResult {
    score: number; // 0-100
    label: 'Excellent' | 'Good' | 'Moderate' | 'Poor' | 'Hazardous';
    breakdown: string[]; // Reasons for the score
}

export interface ScoringInput {
    temp: number;
    humidity: number;
    windSpeed: number;
    conditions: string;
}

export class WeatherScorer {
    /**
     * Calculates a DETERMINISTIC comfort score (0-100) based on weather metrics.
     * Ideal conditions (arbitrary baseline for "Perfect"):
     * - Temp: 20-25°C
     * - Humidity: 40-60%
     * - Wind: 0-10 km/h
     * - Clear sky / No rain
     */
    public static calculate(data: ScoringInput): ComfortScoreResult {
        let score = 100;

        const deductions: string[] = [];

        // 1. Temperature Deduction
        // Ideal: 20-25. Deduct 2 points per degree deviation.
        if (data.temp < 20 || data.temp > 25) {
            const diff = data.temp < 20 ? 20 - data.temp : data.temp - 25;
            const penalty = Math.min(Math.floor(diff * 2), 40); // Max 40 deduction
            score -= penalty;
            if (penalty > 0) deductions.push(`Temperature is not ideal (-${penalty})`);
        }

        // 2. Humidity Deduction
        // Ideal: 40-60%.
        if (data.humidity < 40 || data.humidity > 60) {
            const diff = data.humidity < 40 ? 40 - data.humidity : data.humidity - 60;
            const penalty = Math.min(Math.floor(diff * 0.5), 20); // Max 20 deduction
            score -= penalty;
            if (penalty > 0) deductions.push(`Humidity is uncomfortable (-${penalty})`);
        }

        // 3. Wind Deduction
        // Ideal: 0-10km/h. Heavy penalty for high wind.
        if (data.windSpeed > 10) {
            const penalty = Math.min(Math.floor((data.windSpeed - 10) * 1.5), 30);
            score -= penalty;
            deductions.push(`High wind speeds (-${penalty})`);
        }

        // 4. Condition Penalty (Rain/Snow)
        const badConditions = ['rain', 'snow', 'thunderstorm', 'drizzle'];
        const conditionLower = data.conditions.toLowerCase();
        if (badConditions.some(c => conditionLower.includes(c))) {
            score -= 20;
            deductions.push(`Adverse weather conditions: ${data.conditions} (-20)`);
        }

        // Clamp score 0-100
        score = Math.max(0, Math.min(100, score));

        return {
            score,
            label: this.getLabel(score),
            breakdown: deductions.length > 0 ? deductions : ['Conditions are ideal']
        };
    }

    private static getLabel(score: number): ComfortScoreResult['label'] {
        if (score >= 90) return 'Excellent';
        if (score >= 75) return 'Good';
        if (score >= 50) return 'Moderate';
        if (score >= 30) return 'Poor';
        return 'Hazardous';
    }
}
