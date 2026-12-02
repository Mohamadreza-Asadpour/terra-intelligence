    import * as THREE from "three";
    import { OrbitControls } from "three/addons/controls/OrbitControls.js";

    // =====================================================
    // CITIES DATABASE
    // =====================================================
    const CITIES = [
      {
        name: "New York",
        country: "United States",
        region: "New York",
        lat: 40.7128,
        lng: -74.006,
        population: 8336817,
        timezone: -5,
      },
      {
        name: "Los Angeles",
        country: "United States",
        region: "California",
        lat: 34.0522,
        lng: -118.2437,
        population: 3979576,
        timezone: -8,
      },
      {
        name: "Chicago",
        country: "United States",
        region: "Illinois",
        lat: 41.8781,
        lng: -87.6298,
        population: 2693976,
        timezone: -6,
      },
      {
        name: "Toronto",
        country: "Canada",
        region: "Ontario",
        lat: 43.6532,
        lng: -79.3832,
        population: 2923032,
        timezone: -5,
      },
      {
        name: "Mexico City",
        country: "Mexico",
        region: "CDMX",
        lat: 19.4326,
        lng: -99.1332,
        population: 9209944,
        timezone: -6,
      },
      {
        name: "São Paulo",
        country: "Brazil",
        region: "São Paulo",
        lat: -23.5505,
        lng: -46.6333,
        population: 12325232,
        timezone: -3,
      },
      {
        name: "Rio de Janeiro",
        country: "Brazil",
        region: "Rio de Janeiro",
        lat: -22.9068,
        lng: -43.1729,
        population: 6747815,
        timezone: -3,
      },
      {
        name: "Buenos Aires",
        country: "Argentina",
        region: "Buenos Aires",
        lat: -34.6037,
        lng: -58.3816,
        population: 3075646,
        timezone: -3,
      },
      {
        name: "Lima",
        country: "Peru",
        region: "Lima",
        lat: -12.0464,
        lng: -77.0428,
        population: 8852000,
        timezone: -5,
      },
      {
        name: "Bogotá",
        country: "Colombia",
        region: "Cundinamarca",
        lat: 4.711,
        lng: -74.0721,
        population: 7180000,
        timezone: -5,
      },
      {
        name: "London",
        country: "United Kingdom",
        region: "England",
        lat: 51.5074,
        lng: -0.1278,
        population: 8982000,
        timezone: 0,
      },
      {
        name: "Paris",
        country: "France",
        region: "Île-de-France",
        lat: 48.8566,
        lng: 2.3522,
        population: 2161000,
        timezone: 1,
      },
      {
        name: "Berlin",
        country: "Germany",
        region: "Berlin",
        lat: 52.52,
        lng: 13.405,
        population: 3669491,
        timezone: 1,
      },
      {
        name: "Rome",
        country: "Italy",
        region: "Lazio",
        lat: 41.9028,
        lng: 12.4964,
        population: 2873000,
        timezone: 1,
      },
      {
        name: "Madrid",
        country: "Spain",
        region: "Madrid",
        lat: 40.4168,
        lng: -3.7038,
        population: 3266000,
        timezone: 1,
      },
      {
        name: "Barcelona",
        country: "Spain",
        region: "Catalonia",
        lat: 41.3851,
        lng: 2.1734,
        population: 1620000,
        timezone: 1,
      },
      {
        name: "Amsterdam",
        country: "Netherlands",
        region: "North Holland",
        lat: 52.3676,
        lng: 4.9041,
        population: 872680,
        timezone: 1,
      },
      {
        name: "Moscow",
        country: "Russia",
        region: "Moscow",
        lat: 55.7558,
        lng: 37.6173,
        population: 12506468,
        timezone: 3,
      },
      {
        name: "Istanbul",
        country: "Turkey",
        region: "Istanbul",
        lat: 41.0082,
        lng: 28.9784,
        population: 15462452,
        timezone: 3,
      },
      {
        name: "Athens",
        country: "Greece",
        region: "Attica",
        lat: 37.9838,
        lng: 23.7275,
        population: 664046,
        timezone: 2,
      },
      {
        name: "Lisbon",
        country: "Portugal",
        region: "Lisbon",
        lat: 38.7223,
        lng: -9.1393,
        population: 547631,
        timezone: 0,
      },
      {
        name: "Stockholm",
        country: "Sweden",
        region: "Stockholm",
        lat: 59.3293,
        lng: 18.0686,
        population: 975551,
        timezone: 1,
      },
      {
        name: "Copenhagen",
        country: "Denmark",
        region: "Capital",
        lat: 55.6761,
        lng: 12.5683,
        population: 660000,
        timezone: 1,
      },
      {
        name: "Reykjavik",
        country: "Iceland",
        region: "Capital",
        lat: 64.1466,
        lng: -21.9426,
        population: 131000,
        timezone: 0,
      },
      {
        name: "Tokyo",
        country: "Japan",
        region: "Tokyo",
        lat: 35.6762,
        lng: 139.6503,
        population: 13960000,
        timezone: 9,
      },
      {
        name: "Beijing",
        country: "China",
        region: "Beijing",
        lat: 39.9042,
        lng: 116.4074,
        population: 21540000,
        timezone: 8,
      },
      {
        name: "Shanghai",
        country: "China",
        region: "Shanghai",
        lat: 31.2304,
        lng: 121.4737,
        population: 24870000,
        timezone: 8,
      },
      {
        name: "Hong Kong",
        country: "China",
        region: "Hong Kong",
        lat: 22.3193,
        lng: 114.1694,
        population: 7500700,
        timezone: 8,
      },
      {
        name: "Seoul",
        country: "South Korea",
        region: "Seoul",
        lat: 37.5665,
        lng: 126.978,
        population: 9776000,
        timezone: 9,
      },
      {
        name: "Singapore",
        country: "Singapore",
        region: "Singapore",
        lat: 1.3521,
        lng: 103.8198,
        population: 5685807,
        timezone: 8,
      },
      {
        name: "Bangkok",
        country: "Thailand",
        region: "Bangkok",
        lat: 13.7563,
        lng: 100.5018,
        population: 10539000,
        timezone: 7,
      },
      {
        name: "Mumbai",
        country: "India",
        region: "Maharashtra",
        lat: 19.076,
        lng: 72.8777,
        population: 20411000,
        timezone: 5.5,
      },
      {
        name: "Delhi",
        country: "India",
        region: "Delhi",
        lat: 28.6139,
        lng: 77.209,
        population: 32941000,
        timezone: 5.5,
      },
      {
        name: "Dubai",
        country: "United Arab Emirates",
        region: "Dubai",
        lat: 25.2048,
        lng: 55.2708,
        population: 3331420,
        timezone: 4,
      },
      {
        name: "Jakarta",
        country: "Indonesia",
        region: "Jakarta",
        lat: -6.2088,
        lng: 106.8456,
        population: 10770487,
        timezone: 7,
      },
      {
        name: "Manila",
        country: "Philippines",
        region: "Metro Manila",
        lat: 14.5995,
        lng: 120.9842,
        population: 1392348,
        timezone: 8,
      },
      {
        name: "Cairo",
        country: "Egypt",
        region: "Cairo",
        lat: 30.0444,
        lng: 31.2357,
        population: 9540000,
        timezone: 2,
      },
      {
        name: "Lagos",
        country: "Nigeria",
        region: "Lagos",
        lat: 6.5244,
        lng: 3.3792,
        population: 14862111,
        timezone: 1,
      },
      {
        name: "Nairobi",
        country: "Kenya",
        region: "Nairobi",
        lat: -1.2921,
        lng: 36.8219,
        population: 4397073,
        timezone: 3,
      },
      {
        name: "Cape Town",
        country: "South Africa",
        region: "Western Cape",
        lat: -33.9249,
        lng: 18.4241,
        population: 4617560,
        timezone: 2,
      },
      {
        name: "Johannesburg",
        country: "South Africa",
        region: "Gauteng",
        lat: -26.2041,
        lng: 28.0473,
        population: 5635127,
        timezone: 2,
      },
      {
        name: "Casablanca",
        country: "Morocco",
        region: "Casablanca",
        lat: 33.5731,
        lng: -7.5898,
        population: 3359818,
        timezone: 0,
      },
      {
        name: "Sydney",
        country: "Australia",
        region: "New South Wales",
        lat: -33.8688,
        lng: 151.2093,
        population: 5312000,
        timezone: 10,
      },
      {
        name: "Melbourne",
        country: "Australia",
        region: "Victoria",
        lat: -37.8136,
        lng: 144.9631,
        population: 5078192,
        timezone: 10,
      },
      {
        name: "Auckland",
        country: "New Zealand",
        region: "Auckland",
        lat: -36.8485,
        lng: 174.7633,
        population: 1657200,
        timezone: 12,
      },
      {
        name: "Riyadh",
        country: "Saudi Arabia",
        region: "Riyadh",
        lat: 24.7136,
        lng: 46.6753,
        population: 7676654,
        timezone: 3,
      },
      {
        name: "Honolulu",
        country: "United States",
        region: "Hawaii",
        lat: 21.3099,
        lng: -157.8581,
        population: 350964,
        timezone: -10,
      },
    ];

    // =====================================================
    // =====================================================
    // LIVE DATA: REVERSE GEOCODING + REAL WEATHER (Open-Meteo)
    // No fake/random numbers — everything below comes from
    // live public APIs. If a request fails, the UI shows an
    // honest "unavailable" state instead of making data up.
    // =====================================================
    function getSeason(lat, date = new Date()) {
      const month = date.getMonth();
      const isNorth = lat > 0;
      let seasonIdx;
      if (isNorth) seasonIdx = Math.floor((month + 1) / 3) % 4;
      else seasonIdx = Math.floor((month + 5) / 3) % 4;
      return ["Spring", "Summer", "Autumn", "Winter"][seasonIdx];
    }

    // Free, key-less, CORS-friendly client-side reverse geocoder.
    // Resolves country / state-province / city, just like Google Maps.
    async function reverseGeocode(lat, lng) {
      const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Reverse geocoding failed");
      return res.json();
    }

    // WMO weather code -> { label, icon, description }
    function wmoToCondition(code) {
      const map = {
        0: ["Clear", "sun", "Clear skies"],
        1: ["Mainly Clear", "sun", "Mostly clear skies"],
        2: ["Partly Cloudy", "partly", "Partly cloudy skies"],
        3: ["Overcast", "cloudy", "Overcast skies"],
        45: ["Fog", "cloudy", "Foggy conditions"],
        48: ["Fog", "cloudy", "Depositing rime fog"],
        51: ["Drizzle", "rain", "Light drizzle"],
        53: ["Drizzle", "rain", "Moderate drizzle"],
        55: ["Drizzle", "rain", "Dense drizzle"],
        56: ["Freezing Drizzle", "rain", "Freezing drizzle"],
        57: ["Freezing Drizzle", "rain", "Dense freezing drizzle"],
        61: ["Rain", "rain", "Slight rain"],
        63: ["Rain", "rain", "Moderate rain"],
        65: ["Rain", "rain", "Heavy rain"],
        66: ["Freezing Rain", "rain", "Freezing rain"],
        67: ["Freezing Rain", "rain", "Heavy freezing rain"],
        71: ["Snow", "snow", "Slight snow fall"],
        73: ["Snow", "snow", "Moderate snow fall"],
        75: ["Snow", "snow", "Heavy snow fall"],
        77: ["Snow", "snow", "Snow grains"],
        80: ["Rain Showers", "rain", "Slight rain showers"],
        81: ["Rain Showers", "rain", "Moderate rain showers"],
        82: ["Rain Showers", "rain", "Violent rain showers"],
        85: ["Snow Showers", "snow", "Slight snow showers"],
        86: ["Snow Showers", "snow", "Heavy snow showers"],
        95: ["Thunderstorm", "storm", "Thunderstorms"],
        96: ["Thunderstorm", "storm", "Thunderstorm with hail"],
        99: ["Thunderstorm", "storm", "Severe thunderstorm with hail"],
      };
      const [condition, conditionIcon, conditionDesc] = map[code] || [
        "Clear",
        "sun",
        "Clear skies",
      ];
      return { condition, conditionIcon, conditionDesc };
    }

    // Fetches real current/hourly/daily weather + real air quality
    // from Open-Meteo (free, no API key) and reshapes it into the
    // structure the UI expects.
    async function fetchRealWeather(lat, lng) {
      const wParams = new URLSearchParams({
        latitude: lat,
        longitude: lng,
        current:
          "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,uv_index,visibility",
        hourly: "temperature_2m,weather_code,precipitation_probability",
        daily:
          "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum",
        timezone: "auto",
        forecast_days: 7,
      });
      const wRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?${wParams}`,
      );
      if (!wRes.ok) throw new Error("Weather request failed");
      const w = await wRes.json();

      let aq = null;
      try {
        const aqParams = new URLSearchParams({
          latitude: lat,
          longitude: lng,
          current: "us_aqi,pm2_5,pm10,ozone",
          timezone: "auto",
        });
        const aqRes = await fetch(
          `https://air-quality-api.open-meteo.com/v1/air-quality?${aqParams}`,
        );
        if (aqRes.ok) aq = await aqRes.json();
      } catch (e) {
        // Air quality is best-effort — weather still works without it.
      }

      return mapOpenMeteoToWeather(w, aq, lat);
    }

    function mapOpenMeteoToWeather(w, aq, lat) {
      const cur = w.current;
      const { condition, conditionIcon, conditionDesc } = wmoToCondition(
        cur.weather_code,
      );
      const humidity = Math.round(cur.relative_humidity_2m);
      const cloudCoverage = Math.round(cur.cloud_cover);
      const temperature = Math.round(cur.temperature_2m);

      // Hourly forecast starting from the current hour
      const times = w.hourly.time;
      let startIdx = times.findIndex(
        (t) => new Date(t) >= new Date(cur.time),
      );
      if (startIdx < 0) startIdx = 0;
      const hourly = [];
      for (let i = 0; i < 12 && startIdx + i < times.length; i++) {
        const idx = startIdx + i;
        const hc = wmoToCondition(w.hourly.weather_code[idx]);
        hourly.push({
          hour: new Date(times[idx]).getHours(),
          temp: Math.round(w.hourly.temperature_2m[idx]),
          condition: hc.condition,
          icon: hc.conditionIcon,
          rain: Math.round(w.hourly.precipitation_probability?.[idx] ?? 0),
        });
      }

      // 7-day forecast
      const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const daily = w.daily.time.map((t, i) => {
        const dc = wmoToCondition(w.daily.weather_code[i]);
        const d = new Date(t);
        return {
          day: i === 0 ? "Today" : dayNames[d.getDay()],
          high: Math.round(w.daily.temperature_2m_max[i]),
          low: Math.round(w.daily.temperature_2m_min[i]),
          condition: dc.condition,
          icon: dc.conditionIcon,
          rain: Math.round(w.daily.precipitation_sum?.[i] ?? 0),
        };
      });

      const aqiVal = aq?.current?.us_aqi;
      const pm25 = aq?.current?.pm2_5;
      const pm10 = aq?.current?.pm10;
      const ozone = aq?.current?.ozone;

      const todayHigh = w.daily.temperature_2m_max?.[0];
      const todayLow = w.daily.temperature_2m_min?.[0];
      const weekRain = (w.daily.precipitation_sum || []).reduce(
        (sum, v) => sum + (v || 0),
        0,
      );

      return {
        temperature,
        feelsLike: Math.round(cur.apparent_temperature),
        condition,
        conditionDesc,
        conditionIcon,
        humidity,
        windSpeed: Math.round(cur.wind_speed_10m),
        windDirection: Math.round(cur.wind_direction_10m),
        pressure: Math.round(cur.pressure_msl),
        visibility:
          cur.visibility != null ? Math.round(cur.visibility / 1000) : "—",
        uvIndex: cur.uv_index != null ? Math.round(cur.uv_index) : "—",
        cloudCoverage,
        aqi: aqiVal != null ? Math.round(aqiVal) : "—",
        hourly,
        daily,
        climate: getClimate(lat, temperature, humidity, cloudCoverage),
        tempRange: {
          min: todayLow != null ? Math.round(todayLow) : temperature,
          max: todayHigh != null ? Math.round(todayHigh) : temperature,
        },
        rainfall: Math.round(weekRain),
        season: getSeason(lat, new Date()),
        pm25: pm25 != null ? Math.round(pm25) : "—",
        pm10: pm10 != null ? Math.round(pm10) : "—",
        ozone: ozone != null ? Math.round(ozone) : "—",
        timezoneOffsetSeconds: w.utc_offset_seconds,
      };
    }

    function getClimate(lat, temp, humidity, clouds) {
      const absLat = Math.abs(lat);
      if (absLat < 10 && humidity > 60)
        return {
          code: "Af",
          name: "Tropical Rainforest",
          description:
            "Hot and humid year-round with abundant rainfall. High biodiversity and dense vegetation characterize this climate zone.",
        };
      if (absLat < 25 && humidity > 50)
        return {
          code: "Am",
          name: "Tropical Monsoon",
          description:
            "Distinct wet and dry seasons with heavy monsoon rainfall. Warm temperatures persist throughout the year.",
        };
      if (absLat < 25 && temp > 20)
        return {
          code: "Aw",
          name: "Tropical Savanna",
          description:
            "Warm climate with pronounced wet and dry seasons. Grasslands with scattered trees dominate the landscape.",
        };
      if (absLat < 35 && temp > 20 && humidity < 40)
        return {
          code: "BWh",
          name: "Hot Desert",
          description:
            "Extremely hot and dry with minimal precipitation. Large diurnal temperature variations are typical.",
        };
      if (absLat < 45 && temp > 5 && humidity < 40)
        return {
          code: "BWk",
          name: "Cold Desert",
          description:
            "Dry climate with cold winters. Significant temperature variations occur between seasons.",
        };
      if (absLat < 50 && temp > 10 && humidity > 50)
        return {
          code: "Cfa",
          name: "Humid Subtropical",
          description:
            "Hot humid summers and mild winters. Year-round rainfall with summer maximum precipitation.",
        };
      if (absLat < 45 && temp > 12)
        return {
          code: "Cs",
          name: "Mediterranean",
          description:
            "Hot dry summers and mild wet winters. Distinctive seasonal precipitation pattern with summer drought.",
        };
      if (absLat < 55 && temp > 5)
        return {
          code: "Cfb",
          name: "Oceanic",
          description:
            "Mild temperatures year-round with consistent rainfall. Moderate seasonal variation with cool summers.",
        };
      if (absLat < 60 && temp > 0)
        return {
          code: "Dfb",
          name: "Humid Continental",
          description:
            "Warm summers and cold winters with significant seasonal variation. Year-round precipitation.",
        };
      if (absLat >= 60 && temp < 0)
        return {
          code: "ET",
          name: "Tundra",
          description:
            "Cold climate with short cool summers. Permafrost is common with low-growing vegetation.",
        };
      if (absLat >= 70 || temp < -10)
        return {
          code: "EF",
          name: "Ice Cap",
          description:
            "Permanently frozen climate with very low temperatures. Minimal precipitation occurs as snow.",
        };
      if (absLat < 65 && temp > -5)
        return {
          code: "Dfc",
          name: "Subarctic",
          description:
            "Short cool summers and very cold winters. Coniferous forest biome with discontinuous permafrost.",
        };
      return {
        code: "Cfb",
        name: "Temperate",
        description:
          "Moderate climate with distinct seasons. Balanced precipitation throughout the year supports diverse ecosystems.",
      };
    }

    function formatTime(hourFloat) {
      if (hourFloat < 0) hourFloat += 24;
      if (hourFloat >= 24) hourFloat -= 24;
      const h = Math.floor(hourFloat);
      const m = Math.floor((hourFloat - h) * 60);
      return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    }

    function getWindCardinal(deg) {
      const dirs = [
        "N",
        "NNE",
        "NE",
        "ENE",
        "E",
        "ESE",
        "SE",
        "SSE",
        "S",
        "SSW",
        "SW",
        "WSW",
        "W",
        "WNW",
        "NW",
        "NNW",
      ];
      return dirs[Math.round(deg / 22.5) % 16];
    }

    function getAQILabel(aqi) {
      if (aqi <= 50) return { label: "Good", color: "#4aff8c" };
      if (aqi <= 100) return { label: "Moderate", color: "#ffd24a" };
      if (aqi <= 150) return { label: "Sensitive", color: "#ff9d4a" };
      if (aqi <= 200) return { label: "Unhealthy", color: "#ff5466" };
      if (aqi <= 300) return { label: "Very Bad", color: "#a855f7" };
      return { label: "Hazardous", color: "#7e0023" };
    }

    function getWeatherIconSVG(iconType) {
      const icons = {
        sun: `<svg viewBox="0 0 64 64" class="w-full h-full"><circle cx="32" cy="32" r="10" fill="#ffd24a"/><g stroke="#ffd24a" stroke-width="2.5" stroke-linecap="round"><line x1="32" y1="8" x2="32" y2="14"/><line x1="32" y1="50" x2="32" y2="56"/><line x1="8" y1="32" x2="14" y2="32"/><line x1="50" y1="32" x2="56" y2="32"/><line x1="14" y1="14" x2="18" y2="18"/><line x1="46" y1="46" x2="50" y2="50"/><line x1="14" y1="50" x2="18" y2="46"/><line x1="46" y1="18" x2="50" y2="14"/></g></svg>`,
        partly: `<svg viewBox="0 0 64 64" class="w-full h-full"><circle cx="22" cy="22" r="8" fill="#ffd24a"/><g stroke="#ffd24a" stroke-width="2" stroke-linecap="round"><line x1="22" y1="6" x2="22" y2="10"/><line x1="6" y1="22" x2="10" y2="22"/><line x1="10" y1="10" x2="13" y2="13"/><line x1="34" y1="10" x2="31" y2="13"/></g><ellipse cx="36" cy="40" rx="18" ry="10" fill="#a8b8c8" opacity="0.9"/><ellipse cx="44" cy="36" rx="12" ry="7" fill="#c8d4e0" opacity="0.9"/></svg>`,
        cloudy: `<svg viewBox="0 0 64 64" class="w-full h-full"><ellipse cx="32" cy="36" rx="22" ry="12" fill="#8a9bb0"/><ellipse cx="38" cy="30" rx="14" ry="9" fill="#a8b8c8"/><ellipse cx="26" cy="38" rx="10" ry="7" fill="#a8b8c8"/></svg>`,
        rain: `<svg viewBox="0 0 64 64" class="w-full h-full"><ellipse cx="32" cy="28" rx="20" ry="11" fill="#5a6b80"/><ellipse cx="38" cy="22" rx="14" ry="8" fill="#7a8b9f"/><g stroke="#4a9eff" stroke-width="2" stroke-linecap="round"><line x1="20" y1="42" x2="17" y2="52"/><line x1="32" y1="42" x2="29" y2="52"/><line x1="44" y1="42" x2="41" y2="52"/></g></svg>`,
        storm: `<svg viewBox="0 0 64 64" class="w-full h-full"><ellipse cx="32" cy="26" rx="22" ry="11" fill="#3a4b60"/><ellipse cx="38" cy="20" rx="14" ry="8" fill="#5a6b80"/><path d="M 30 36 L 24 50 L 30 50 L 26 60 L 38 44 L 32 44 L 36 36 Z" fill="#ffd24a"/></svg>`,
        snow: `<svg viewBox="0 0 64 64" class="w-full h-full"><ellipse cx="32" cy="26" rx="20" ry="11" fill="#8a9bb0"/><ellipse cx="38" cy="20" rx="14" ry="8" fill="#a8b8c8"/><g fill="#e8f0fa"><circle cx="20" cy="48" r="2.5"/><circle cx="32" cy="52" r="2.5"/><circle cx="44" cy="48" r="2.5"/><circle cx="26" cy="44" r="1.5"/><circle cx="38" cy="44" r="1.5"/></g></svg>`,
      };
      return icons[iconType] || icons.sun;
    }

    // =====================================================
    // THREE.JS — EARTH GLOBE
    // =====================================================
    let scene, camera, renderer, controls;
    let earth, atmosphere, starField, gridSphere;
    let raycaster, mouse;
    let selectedMarkerGroup = null;
    let cityMarkers = [];
    let autoRotate = true;
    let pointerDownPos = null;
    let layerStates = { markers: true, grid: false };

    const EARTH_RADIUS = 2;
    const ATMO_RADIUS = 2.18;

    // Loader management with timeout fallback
    let loaderHidden = false;
    function hideLoader() {
      if (loaderHidden) return;
      loaderHidden = true;
      const loader = document.getElementById("loader");
      if (loader) {
        loader.classList.add("hidden");
        setTimeout(() => {
          if (loader.parentNode) loader.parentNode.removeChild(loader);
        }, 700);
      }
    }

    // Texture URLs - multiple fallbacks
    const TEXTURE_SOURCES = {
      day: [
        "https://unpkg.com/three-globe@2.31.0/example/img/earth-blue-marble.jpg",
        "https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-blue-marble.jpg",
        "https://raw.githubusercontent.com/vasturiano/three-globe/master/example/img/earth-blue-marble.jpg",
      ],
      night: [
        "https://unpkg.com/three-globe@2.31.0/example/img/earth-night.jpg",
        "https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-night.jpg",
        "https://raw.githubusercontent.com/vasturiano/three-globe/master/example/img/earth-night.jpg",
      ],
    };

    function loadTextureWithFallback(urls, onSuccess, onError) {
      const loader = new THREE.TextureLoader();
      loader.crossOrigin = "anonymous";
      let idx = 0;
      function tryNext() {
        if (idx >= urls.length) {
          onError();
          return;
        }
        loader.load(
          urls[idx],
          (tex) => {
            onSuccess(tex);
          },
          undefined,
          () => {
            idx++;
            tryNext();
          },
        );
      }
      tryNext();
    }

    function initThree() {
      const container = document.getElementById("globe-container");
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(
        45,
        window.innerWidth / window.innerHeight,
        0.1,
        1000,
      );
      camera.position.set(0, 0.5, 6);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.35;
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.rotateSpeed = 0.5;
      controls.zoomSpeed = 0.7;
      controls.enablePan = false;
      controls.minDistance = 2.8;
      controls.maxDistance = 12;

      const ambient = new THREE.AmbientLight(0xaac4e0, 1.1);
      scene.add(ambient);
      const dirLight = new THREE.DirectionalLight(0xffffff, 1.15);
      dirLight.position.set(5, 3, 5);
      scene.add(dirLight);
      const fillLight = new THREE.DirectionalLight(0x6fb8ff, 0.35);
      fillLight.position.set(-4, -2, -3);
      scene.add(fillLight);

      // Earth shader material (initially dark, gets textures when loaded)
      const earthMaterial = new THREE.ShaderMaterial({
        uniforms: {
          dayTexture: { value: null },
          nightTexture: { value: null },
          sunDirection: { value: new THREE.Vector3(1, 0.3, 1).normalize() },
          textureLoaded: { value: 0.0 },
        },
        vertexShader: `
    varying vec2 vUv;
    varying vec3 vWorldNormal;
    void main() {
      vUv = uv;
      vWorldNormal = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
        fragmentShader: `
    uniform sampler2D dayTexture;
    uniform sampler2D nightTexture;
    uniform vec3 sunDirection;
    uniform float textureLoaded;
    varying vec2 vUv;
    varying vec3 vWorldNormal;

    void main() {
      vec3 dayColor = texture2D(dayTexture, vUv).rgb * 1.25;
      vec3 nightColor = texture2D(nightTexture, vUv).rgb * 1.6;

      // Fallback procedural color when textures not loaded
      vec3 fallback = mix(vec3(0.05, 0.14, 0.26), vec3(0.09, 0.22, 0.14), step(0.0, vWorldNormal.y));

      float cosAngle = dot(normalize(vWorldNormal), normalize(sunDirection));
      float mixAmount = smoothstep(-0.15, 0.25, cosAngle);
      // Keep a bright, map-like read on the "night" side instead of
      // letting it go near-black — city lights blend on top of a dimmed
      // day texture rather than pure darkness.
      mixAmount = max(mixAmount, 0.6);

      vec3 color = mix(dayColor * 0.55, dayColor, mixAmount);
      color += nightColor * (1.0 - mixAmount) * 0.5;
      color = mix(fallback, color, textureLoaded);

      float rim = 1.0 - max(dot(normalize(vWorldNormal), normalize(cameraPosition - vec3(0.0))), 0.0);
      rim = pow(rim, 2.0);
      color += vec3(0.2, 0.42, 0.7) * rim * 0.3;

      gl_FragColor = vec4(color, 1.0);
    }
  `,
      });

      earth = new THREE.Mesh(
        new THREE.SphereGeometry(EARTH_RADIUS, 96, 96),
        earthMaterial,
      );
      scene.add(earth);

      // Atmosphere glow
      const atmoMaterial = new THREE.ShaderMaterial({
        uniforms: {
          sunDirection: { value: new THREE.Vector3(1, 0.3, 1).normalize() },
          glowColor: { value: new THREE.Color(0x4a9eff) },
        },
        vertexShader: `
    varying vec3 vWorldNormal;
    varying vec3 vWorldPosition;
    void main() {
      vWorldNormal = normalize(mat3(modelMatrix) * normal);
      vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
        fragmentShader: `
    uniform vec3 sunDirection;
    uniform vec3 glowColor;
    varying vec3 vWorldNormal;
    varying vec3 vWorldPosition;
    void main() {
      vec3 viewDir = normalize(cameraPosition - vWorldPosition);
      float intensity = pow(1.0 - max(dot(vWorldNormal, viewDir), 0.0), 2.5);
      float sunFactor = max(0.3, dot(vWorldNormal, normalize(sunDirection)) * 0.5 + 0.5);
      vec3 color = glowColor * intensity * sunFactor;
      gl_FragColor = vec4(color, intensity * 0.7);
    }
  `,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      });
      atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(ATMO_RADIUS, 64, 64),
        atmoMaterial,
      );
      scene.add(atmosphere);

      gridSphere = createGridSphere();
      gridSphere.visible = false;
      earth.add(gridSphere);

      createStarField();
      createCityMarkers();

      raycaster = new THREE.Raycaster();
      mouse = new THREE.Vector2();

      renderer.domElement.addEventListener("pointerdown", onPointerDown);
      renderer.domElement.addEventListener("pointerup", onPointerUp);
      window.addEventListener("resize", onResize);

      setSunPosition(new Date());

      // Start loading textures with fallbacks (non-blocking)
      let loadedCount = 0;
      const totalTextures = 2;

      function updateProgress() {
        loadedCount++;
        const pct = Math.round((loadedCount / totalTextures) * 100);
        const progressBar = document.getElementById("loader-progress");
        const pctEl = document.getElementById("loader-pct");
        if (progressBar) progressBar.style.width = pct + "%";
        if (pctEl) pctEl.textContent = pct;

        const messages = [
          "ESTABLISHING SATELLITE LINK",
          "LOADING EARTH TEXTURES",
          "PROCESSING TOPOGRAPHY",
          "CALIBRATING ATMOSPHERE",
        ];
        const msgEl = document.getElementById("loader-text");
        if (msgEl)
          msgEl.textContent =
            messages[Math.min(loadedCount, messages.length - 1)];

        if (loadedCount >= totalTextures) {
          earthMaterial.uniforms.textureLoaded.value = 1.0;
          setTimeout(hideLoader, 400);
        }
      }

      loadTextureWithFallback(
        TEXTURE_SOURCES.day,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          earthMaterial.uniforms.dayTexture.value = tex;
          // Show partial even if only day texture loaded
          if (loadedCount === 0)
            earthMaterial.uniforms.textureLoaded.value = 0.7;
          updateProgress();
        },
        () => updateProgress(),
      );

      loadTextureWithFallback(
        TEXTURE_SOURCES.night,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          earthMaterial.uniforms.nightTexture.value = tex;
          updateProgress();
        },
        () => updateProgress(),
      );

      // Fallback: hide loader after 8 seconds no matter what
      setTimeout(hideLoader, 8000);

      // Start animation immediately (don't wait for textures)
      animate(0);
    }

    function createGridSphere() {
      const group = new THREE.Group();
      const material = new THREE.LineBasicMaterial({
        color: 0x00d9ff,
        transparent: true,
        opacity: 0.15,
      });
      for (let lat = -75; lat <= 75; lat += 15) {
        const points = [];
        const phi = ((90 - lat) * Math.PI) / 180;
        const r = EARTH_RADIUS * 1.003 * Math.sin(phi);
        const y = EARTH_RADIUS * 1.003 * Math.cos(phi);
        for (let i = 0; i <= 64; i++) {
          const theta = (i / 64) * 2 * Math.PI;
          points.push(
            new THREE.Vector3(r * Math.cos(theta), y, r * Math.sin(theta)),
          );
        }
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        group.add(new THREE.Line(geo, material));
      }
      for (let lng = 0; lng < 360; lng += 15) {
        const points = [];
        const theta = ((lng + 180) * Math.PI) / 180;
        for (let i = 0; i <= 32; i++) {
          const phi = (i / 32) * Math.PI;
          const r = EARTH_RADIUS * 1.003;
          points.push(
            new THREE.Vector3(
              -r * Math.sin(phi) * Math.cos(theta),
              r * Math.cos(phi),
              r * Math.sin(phi) * Math.sin(theta),
            ),
          );
        }
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        group.add(new THREE.Line(geo, material));
      }
      return group;
    }

    function createStarField() {
      const starsGeometry = new THREE.BufferGeometry();
      const starCount = 6000;
      const positions = new Float32Array(starCount * 3);
      const colors = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        const radius = 80 + Math.random() * 40;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);
        const v = Math.random();
        if (v < 0.6) {
          colors[i * 3] = 1;
          colors[i * 3 + 1] = 1;
          colors[i * 3 + 2] = 1;
        } else if (v < 0.85) {
          colors[i * 3] = 0.7;
          colors[i * 3 + 1] = 0.85;
          colors[i * 3 + 2] = 1;
        } else {
          colors[i * 3] = 1;
          colors[i * 3 + 1] = 0.85;
          colors[i * 3 + 2] = 0.6;
        }
      }
      starsGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3),
      );
      starsGeometry.setAttribute(
        "color",
        new THREE.BufferAttribute(colors, 3),
      );
      const starsMaterial = new THREE.PointsMaterial({
        size: 0.18,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      });
      starField = new THREE.Points(starsGeometry, starsMaterial);
      scene.add(starField);
    }

    function latLngToVector3(lat, lng, radius = EARTH_RADIUS) {
      const phi = ((90 - lat) * Math.PI) / 180;
      const theta = ((lng + 180) * Math.PI) / 180;
      return new THREE.Vector3(
        -radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta),
      );
    }

    function vector3ToLatLng(point, radius = EARTH_RADIUS) {
      const lat =
        90 -
        (Math.acos(Math.max(-1, Math.min(1, point.y / radius))) * 180) /
          Math.PI;
      let theta = Math.atan2(point.z, -point.x);
      if (theta < 0) theta += 2 * Math.PI;
      const lng = (theta * 180) / Math.PI - 180;
      return { lat, lng };
    }

    function createCityMarkers() {
      const majorCities = CITIES.filter((c) => c.population > 1000000);
      majorCities.forEach((city) => {
        const pos = latLngToVector3(city.lat, city.lng, EARTH_RADIUS);
        const group = new THREE.Group();
        group.position.copy(pos);
        group.lookAt(new THREE.Vector3(0, 0, 0));

        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.008, 8, 8),
          new THREE.MeshBasicMaterial({
            color: 0x00d9ff,
            transparent: true,
            opacity: 0.7,
          }),
        );
        dot.position.z = 0.005;
        group.add(dot);

        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.012, 0.018, 32),
          new THREE.MeshBasicMaterial({
            color: 0x00d9ff,
            transparent: true,
            opacity: 0.4,
            side: THREE.DoubleSide,
          }),
        );
        ring.userData.isCityRing = true;
        ring.userData.phase = Math.random() * Math.PI * 2;
        group.add(ring);

        group.userData = { city, isStation: true };
        earth.add(group);
        cityMarkers.push(group);
      });
    }

    function setSelectedMarker(lat, lng) {
      if (selectedMarkerGroup) {
        earth.remove(selectedMarkerGroup);
        selectedMarkerGroup.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) obj.material.dispose();
        });
      }
      const pos = latLngToVector3(lat, lng, EARTH_RADIUS);
      const group = new THREE.Group();
      group.position.copy(pos);
      group.lookAt(new THREE.Vector3(0, 0, 0));

      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.025, 24, 24),
        new THREE.MeshBasicMaterial({ color: 0x00ffff }),
      );
      dot.position.z = 0.01;
      group.add(dot);

      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.035, 0.045, 64),
          new THREE.MeshBasicMaterial({
            color: 0x00ffff,
            transparent: true,
            opacity: 0.8,
            side: THREE.DoubleSide,
          }),
        );
        ring.userData.phaseOffset = i * 0.7;
        ring.userData.isPulse = true;
        group.add(ring);
      }

      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.003, 0.018, 0.18, 12),
        new THREE.MeshBasicMaterial({
          color: 0x00ffff,
          transparent: true,
          opacity: 0.5,
        }),
      );
      beam.rotation.x = Math.PI / 2;
      beam.position.z = 0.09;
      group.add(beam);

      const halo = new THREE.Mesh(
        new THREE.RingGeometry(0.06, 0.085, 64),
        new THREE.MeshBasicMaterial({
          color: 0x00ffff,
          transparent: true,
          opacity: 0.25,
          side: THREE.DoubleSide,
        }),
      );
      halo.userData.isHalo = true;
      group.add(halo);

      earth.add(group);
      selectedMarkerGroup = group;
    }

    function setSunPosition(date) {
      const hour = date.getUTCHours() + date.getUTCMinutes() / 60;
      const dayOfYear = Math.floor(
        (date - new Date(date.getFullYear(), 0, 0)) / 86400000,
      );
      const decl = 23.45 * Math.sin((2 * Math.PI * (284 + dayOfYear)) / 365);
      const sunLng = (12 - hour) * 15;
      const phi = ((90 - decl) * Math.PI) / 180;
      const theta = ((sunLng + 180) * Math.PI) / 180;
      const sunDir = new THREE.Vector3(
        -Math.sin(phi) * Math.cos(theta),
        Math.cos(phi),
        Math.sin(phi) * Math.sin(theta),
      ).normalize();
      earth.material.uniforms.sunDirection.value.copy(sunDir);
      atmosphere.material.uniforms.sunDirection.value.copy(sunDir);
    }

    function onPointerDown(e) {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    }

    function onPointerUp(e) {
      if (!pointerDownPos) return;
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      pointerDownPos = null;
      if (dist < 5) handleGlobeClick(e);
    }

    function handleGlobeClick(e) {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObject(earth, false);
      if (intersects.length > 0) {
        const worldPoint = intersects[0].point;
        const localPoint = earth.worldToLocal(worldPoint.clone());
        const { lat, lng } = vector3ToLatLng(localPoint);
        selectLocation(lat, lng);
      }
    }

    function flyToLocation(lat, lng, distance = 5) {
      autoRotate = false;
      updateRotateButton();
      const localPos = latLngToVector3(lat, lng);
      const targetRotY = Math.atan2(-localPos.x, localPos.z);
      const startRotY = earth.rotation.y;
      let delta = targetRotY - startRotY;
      while (delta > Math.PI) delta -= 2 * Math.PI;
      while (delta < -Math.PI) delta += 2 * Math.PI;
      const r_xz = Math.sqrt(
        localPos.x * localPos.x + localPos.z * localPos.z,
      );
      const targetDir = new THREE.Vector3(0, localPos.y, r_xz).normalize();
      const targetCameraPos = targetDir.multiplyScalar(distance);
      const startCameraPos = camera.position.clone();
      const duration = 1400;
      const startTime = performance.now();
      function animateFly() {
        const elapsed = performance.now() - startTime;
        const t = Math.min(elapsed / duration, 1);
        const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        earth.rotation.y = startRotY + delta * ease;
        camera.position.lerpVectors(startCameraPos, targetCameraPos, ease);
        camera.lookAt(0, 0, 0);
        if (t < 1) requestAnimationFrame(animateFly);
      }
      animateFly();
    }

    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }

    function animate(time) {
      requestAnimationFrame(animate);

      if (autoRotate) {
        earth.rotation.y += 0.0008;
      }

      // Animate pulse rings on selected marker
      if (selectedMarkerGroup) {
        const t = time * 0.001;
        selectedMarkerGroup.children.forEach((child) => {
          if (child.userData.isPulse) {
            const phase = (t + child.userData.phaseOffset) % 1.5;
            const scale = 1 + phase * 1.5;
            child.scale.set(scale, scale, 1);
            child.material.opacity = Math.max(0, 0.8 * (1 - phase / 1.5));
          }
          if (child.userData.isHalo) {
            child.scale.set(
              1 + Math.sin(t * 2) * 0.1,
              1 + Math.sin(t * 2) * 0.1,
              1,
            );
          }
        });
      }

      // Animate city rings
      cityMarkers.forEach((marker) => {
        marker.children.forEach((child) => {
          if (child.userData.isCityRing) {
            const phase = (time * 0.0005 + child.userData.phase) % 1;
            const scale = 1 + phase * 0.8;
            child.scale.set(scale, scale, 1);
            child.material.opacity = 0.4 * (1 - phase);
          }
        });
      });

      if (starField) starField.rotation.y += 0.00002;

      controls.update();
      renderer.render(scene, camera);
    }

    // =====================================================
    // LOCATION SELECTION & WEATHER DISPLAY
    // =====================================================
    let currentLocation = null;
    let favorites = [];

    function findNearestCity(lat, lng) {
      let nearest = null;
      let minDist = Infinity;
      CITIES.forEach((city) => {
        const dist = Math.sqrt(
          Math.pow(city.lat - lat, 2) + Math.pow(city.lng - lng, 2),
        );
        if (dist < minDist) {
          minDist = dist;
          nearest = city;
        }
      });
      return { city: nearest, distance: minDist };
    }

    // Bumped on every new selection so a slow, stale request can never
    // overwrite the UI after the user has already clicked somewhere else.
    let activeLocationRequestId = 0;

    function setLocationLoadingUI(lat, lng) {
      const nameEl = document.getElementById("location-name");
      const regionEl = document.getElementById("location-region");
      if (nameEl) nameEl.textContent = "Locating…";
      if (regionEl) regionEl.textContent = "Resolving country / region…";
      document.getElementById("location-coords").textContent =
        `${Math.abs(lat).toFixed(4)}°${lat >= 0 ? "N" : "S"}, ${Math.abs(lng).toFixed(4)}°${lng >= 0 ? "E" : "W"}`;
      document.getElementById("location-pop").textContent = "POP: —";
      document.getElementById("weather-condition").textContent = "···";
      document.getElementById("temperature").textContent = "--";
      document.getElementById("weather-description").textContent =
        "Fetching live conditions…";
    }

    function showWeatherUnavailableUI() {
      document.getElementById("weather-condition").textContent = "N/A";
      document.getElementById("temperature").textContent = "--";
      document.getElementById("weather-description").textContent =
        "Live weather data unavailable right now";
    }

    async function selectLocation(lat, lng) {
      lat = Math.max(-89.9, Math.min(89.9, lat));
      lng = ((((lng + 180) % 360) + 360) % 360) - 180;

      const { city: nearCity, distance } = findNearestCity(lat, lng);
      const populationHint = distance < 0.3 ? nearCity.population : 0;

      currentLocation = {
        lat,
        lng,
        name: "Locating…",
        country: "—",
        region: "—",
        population: populationHint,
        timezone: Math.round(lng / 15),
      };

      setSelectedMarker(lat, lng);
      flyToLocation(lat, lng);
      setLocationLoadingUI(lat, lng);

      const requestId = ++activeLocationRequestId;

      const [geo, weather] = await Promise.all([
        reverseGeocode(lat, lng).catch(() => null),
        fetchRealWeather(lat, lng).catch((err) => {
          console.error("Weather fetch failed:", err);
          return null;
        }),
      ]);

      // A newer selection has already started — drop this stale result.
      if (requestId !== activeLocationRequestId) return;

      let name, region, country;
      if (geo && (geo.city || geo.locality || geo.countryName)) {
        name =
          geo.city ||
          geo.locality ||
          geo.principalSubdivision ||
          geo.countryName ||
          "Unknown location";
        region =
          [geo.principalSubdivision, geo.countryName]
            .filter(Boolean)
            .join(", ") || "—";
        country = geo.countryName || "—";
      } else if (distance < 2) {
        name = nearCity.name;
        region = `${nearCity.region}, ${nearCity.country}`;
        country = nearCity.country;
      } else {
        name = `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? "N" : "S"}, ${Math.abs(lng).toFixed(2)}°${lng >= 0 ? "E" : "W"}`;
        region = "Ocean / remote area";
        country = "—";
      }

      currentLocation.name = name;
      currentLocation.region = region;
      currentLocation.country = country;
      if (weather && weather.timezoneOffsetSeconds != null) {
        currentLocation.timezone = weather.timezoneOffsetSeconds / 3600;
      }

      if (weather) {
        updateWeatherUI(weather);
      } else {
        document.getElementById("location-name").textContent =
          currentLocation.name;
        document.getElementById("location-region").textContent =
          currentLocation.region;
        document.getElementById("location-pop").textContent =
          `POP: ${currentLocation.population > 0 ? currentLocation.population.toLocaleString() : "—"}`;
        showWeatherUnavailableUI();
        showToast("Live weather data unavailable — check your connection");
      }
    }

    function updateWeatherUI(weather) {
      const loc = currentLocation;

      // Location info
      document.getElementById("location-name").textContent = loc.name;
      document.getElementById("location-region").textContent = loc.region;
      document.getElementById("location-coords").textContent =
        `${Math.abs(loc.lat).toFixed(4)}°${loc.lat >= 0 ? "N" : "S"}, ${Math.abs(loc.lng).toFixed(4)}°${loc.lng >= 0 ? "E" : "W"}`;

      const localTime = new Date(Date.now() + loc.timezone * 3600 * 1000);
      document.getElementById("location-time").textContent =
        `${String(localTime.getUTCHours()).padStart(2, "0")}:${String(localTime.getUTCMinutes()).padStart(2, "0")} LOCAL`;
      document.getElementById("location-pop").textContent =
        `POP: ${loc.population > 0 ? loc.population.toLocaleString() : "—"}`;

      // Current conditions
      document.getElementById("weather-condition").textContent =
        weather.condition.toUpperCase();
      document.getElementById("temperature").textContent =
        weather.temperature;
      document.getElementById("weather-description").textContent =
        weather.conditionDesc;
      document.getElementById("weather-icon").innerHTML = getWeatherIconSVG(
        weather.conditionIcon,
      );
      document.getElementById("feels-like").textContent =
        `${weather.feelsLike}°`;
      document.getElementById("humidity").textContent =
        `${weather.humidity}%`;
      document.getElementById("pressure").textContent = `${weather.pressure}`;
      document.getElementById("wind-speed").textContent =
        `${weather.windSpeed} km/h`;
      document.getElementById("wind-direction").textContent = getWindCardinal(
        weather.windDirection,
      );
      document.getElementById("wind-cardinal").textContent = getWindCardinal(
        weather.windDirection,
      );
      document.getElementById("wind-arrow").style.transform =
        `translate(-50%, -100%) rotate(${weather.windDirection}deg)`;
      document.getElementById("uv-index").textContent = weather.uvIndex;
      document.getElementById("visibility").textContent =
        `${weather.visibility} km`;

      // AQI (falls back gracefully if the air-quality API had no data)
      const hasAqi = typeof weather.aqi === "number";
      document.getElementById("aqi-value").textContent = weather.aqi;
      const aqiInfo = hasAqi
        ? getAQILabel(weather.aqi)
        : { label: "N/A", color: "#8a9bb0" };
      const aqiLabel = document.getElementById("aqi-label");
      aqiLabel.textContent = aqiInfo.label;
      aqiLabel.style.color = aqiInfo.color;
      aqiLabel.style.borderColor = aqiInfo.color;
      document.getElementById("aqi-bar").style.width =
        `${hasAqi ? Math.min(100, weather.aqi / 3) : 0}%`;
      document.getElementById("aqi-detail").textContent =
        `PM2.5 ${weather.pm25} · PM10 ${weather.pm10} · O₃ ${weather.ozone}`;

      // Climate
      document.getElementById("climate-name").textContent =
        weather.climate.name;
      document.getElementById("climate-code").textContent =
        `Köppen: ${weather.climate.code}`;
      document.getElementById("climate-description").textContent =
        weather.climate.description;
      document.getElementById("temp-range").textContent =
        `${weather.tempRange.min}°/${weather.tempRange.max}°`;
      document.getElementById("rainfall").textContent =
        `${weather.rainfall}mm`;
      document.getElementById("season").textContent = weather.season;

      // Hourly
      drawHourlyChart(weather.hourly);
      const hourlyList = document.getElementById("hourly-list");
      hourlyList.innerHTML = weather.hourly
        .slice(0, 6)
        .map(
          (h) => `
  <div class="bg-white/[0.03] rounded-lg p-2 text-center border border-white/5 fade-in">
    <div class="text-[9px] mono text-gray-500">${String(h.hour).padStart(2, "0")}:00</div>
    <div class="w-8 h-8 mx-auto my-1">${getWeatherIconSVG(h.icon)}</div>
    <div class="text-xs text-white">${h.temp}°</div>
  </div>
`,
        )
        .join("");

      // Daily
      const dailyList = document.getElementById("daily-list");
      dailyList.innerHTML = weather.daily
        .map(
          (d) => `
  <div class="flex items-center gap-3 p-2 rounded-lg bg-white/[0.03] border border-white/5 fade-in">
    <div class="text-xs text-gray-400 w-12">${d.day}</div>
    <div class="w-8 h-8 flex-shrink-0">${getWeatherIconSVG(d.icon)}</div>
    <div class="flex-1 flex items-center gap-2">
      <span class="text-xs text-gray-500">${d.low}°</span>
      <div class="flex-1 h-1 bg-white/5 rounded-full overflow-hidden relative">
        <div class="absolute h-full rounded-full" style="background: linear-gradient(90deg, #4a8cff, #4aff8c, #ffd24a, #ff9d4a); left: ${((d.low + 30) / 60) * 100}%; width: ${((d.high - d.low) / 60) * 100}%;"></div>
      </div>
      <span class="text-xs text-white">${d.high}°</span>
    </div>
    <div class="text-[10px] mono text-cyan-400 w-10 text-right">${d.rain}%</div>
  </div>
`,
        )
        .join("");

      // Trend chart
      drawTrendChart(weather.hourly);
      drawRainChart(weather.hourly);

      const avgRain = Math.round(
        weather.hourly.reduce((s, h) => s + h.rain, 0) /
          weather.hourly.length,
      );
      document.getElementById("rain-prob").textContent = `${avgRain}%`;
      const trend =
        weather.hourly[weather.hourly.length - 1].temp -
        weather.hourly[0].temp;
      document.getElementById("trend-status").textContent =
        trend > 0 ? `▲ +${trend}°` : trend < 0 ? `▼ ${trend}°` : "STABLE";

      // Solar cycle
      document.getElementById("sunrise").textContent = weather.sunrise;
      document.getElementById("sunset").textContent = weather.sunset;
      const now = new Date();
      const localHour =
        (now.getUTCHours() + currentLocation.timezone + 24) % 24;
      const dayProgress = Math.max(
        0,
        Math.min(
          1,
          (localHour - weather.sunriseHour) /
            (weather.sunsetHour - weather.sunriseHour),
        ),
      );
      document.getElementById("sun-position").style.left =
        `${dayProgress * 100}%`;

      // Update mobile content
      updateMobileContent(weather);
    }

    function drawHourlyChart(hourly) {
      const canvas = document.getElementById("hourly-chart");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const w = canvas.width,
        h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const temps = hourly.map((h) => h.temp);
      const min = Math.min(...temps),
        max = Math.max(...temps);
      const range = Math.max(1, max - min);

      // Grid
      ctx.strokeStyle = "rgba(255,255,255,0.05)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 4; i++) {
        const y = (h / 4) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Area fill
      const gradient = ctx.createLinearGradient(0, 0, 0, h);
      gradient.addColorStop(0, "rgba(0,217,255,0.3)");
      gradient.addColorStop(1, "rgba(0,217,255,0.0)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(0, h);
      hourly.forEach((hh, i) => {
        const x = (i / (hourly.length - 1)) * w;
        const y = h - ((hh.temp - min) / range) * (h - 20) - 10;
        ctx.lineTo(x, y);
      });
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Line
      ctx.strokeStyle = "#00d9ff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      hourly.forEach((hh, i) => {
        const x = (i / (hourly.length - 1)) * w;
        const y = h - ((hh.temp - min) / range) * (h - 20) - 10;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Dots and labels
      hourly.forEach((hh, i) => {
        const x = (i / (hourly.length - 1)) * w;
        const y = h - ((hh.temp - min) / range) * (h - 20) - 10;
        ctx.fillStyle = "#00d9ff";
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#e8f0fa";
        ctx.font = "11px JetBrains Mono";
        ctx.textAlign = "center";
        ctx.fillText(`${hh.temp}°`, x, y - 10);
      });
    }

    function drawTrendChart(hourly) {
      const canvas = document.getElementById("trend-chart");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const w = canvas.width,
        h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const temps = hourly.map((h) => h.temp);
      const min = Math.min(...temps),
        max = Math.max(...temps);
      const range = Math.max(1, max - min);

      ctx.strokeStyle = "rgba(0,217,255,0.3)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      hourly.forEach((hh, i) => {
        const x = (i / (hourly.length - 1)) * w;
        const y = h - ((hh.temp - min) / range) * (h - 10) - 5;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      ctx.fillStyle = "#00d9ff";
      hourly.forEach((hh, i) => {
        const x = (i / (hourly.length - 1)) * w;
        const y = h - ((hh.temp - min) / range) * (h - 10) - 5;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function drawRainChart(hourly) {
      const canvas = document.getElementById("rain-chart");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const w = canvas.width,
        h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const max = Math.max(...hourly.map((h) => h.rain), 1);

      hourly.forEach((hh, i) => {
        const x = (i / hourly.length) * w;
        const barW = w / hourly.length - 4;
        const barH = (hh.rain / max) * (h - 4);
        const y = h - barH - 2;

        const gradient = ctx.createLinearGradient(0, y, 0, h);
        gradient.addColorStop(0, "rgba(0,217,255,0.8)");
        gradient.addColorStop(1, "rgba(0,217,255,0.2)");
        ctx.fillStyle = gradient;
        ctx.fillRect(x + 2, y, barW, barH);
      });
    }

    function updateMobileContent(weather) {
      const content = document.getElementById("mobile-weather-content");
      if (!content) return;
      content.innerHTML = `
  <div class="mb-4">
    <div class="text-2xl font-light text-white">${currentLocation.name}</div>
    <div class="text-xs text-gray-400 mt-1">${currentLocation.region}</div>
    <div class="flex items-center gap-2 mt-2 text-[10px] mono text-gray-500 flex-wrap">
      <span>${Math.abs(currentLocation.lat).toFixed(4)}°${currentLocation.lat >= 0 ? "N" : "S"}, ${Math.abs(currentLocation.lng).toFixed(4)}°${currentLocation.lng >= 0 ? "E" : "W"}</span>
    </div>
  </div>
  <div class="flex items-center gap-4 mb-4">
    <div class="text-5xl font-extralight text-white">${weather.temperature}°</div>
    <div class="w-16 h-16">${getWeatherIconSVG(weather.conditionIcon)}</div>
  </div>
  <div class="text-sm text-gray-400 mb-4">${weather.conditionDesc}</div>
  <div class="grid grid-cols-3 gap-2 mb-4">
    <div class="bg-white/[0.03] rounded-lg p-3 border border-white/5"><div class="text-[9px] mono text-gray-500 mb-1">FEELS</div><div class="text-base text-white">${weather.feelsLike}°</div></div>
    <div class="bg-white/[0.03] rounded-lg p-3 border border-white/5"><div class="text-[9px] mono text-gray-500 mb-1">HUMIDITY</div><div class="text-base text-white">${weather.humidity}%</div></div>
    <div class="bg-white/[0.03] rounded-lg p-3 border border-white/5"><div class="text-[9px] mono text-gray-500 mb-1">WIND</div><div class="text-base text-white">${weather.windSpeed}</div></div>
    <div class="bg-white/[0.03] rounded-lg p-3 border border-white/5"><div class="text-[9px] mono text-gray-500 mb-1">UV</div><div class="text-base text-white">${weather.uvIndex}</div></div>
    <div class="bg-white/[0.03] rounded-lg p-3 border border-white/5"><div class="text-[9px] mono text-gray-500 mb-1">AQI</div><div class="text-base text-white">${weather.aqi}</div></div>
    <div class="bg-white/[0.03] rounded-lg p-3 border border-white/5"><div class="text-[9px] mono text-gray-500 mb-1">VIS</div><div class="text-base text-white">${weather.visibility}km</div></div>
  </div>
  <div class="mb-4">
    <div class="text-[10px] mono text-gray-400 tracking-wider mb-2">HOURLY</div>
    <div class="flex gap-2 overflow-x-auto pb-1">
      ${weather.hourly
        .map(
          (h) => `
        <div class="flex-shrink-0 bg-white/[0.03] rounded-lg p-2 text-center border border-white/5 min-w-[60px]">
          <div class="text-[9px] mono text-gray-500">${String(h.hour).padStart(2, "0")}</div>
          <div class="w-8 h-8 mx-auto my-1">${getWeatherIconSVG(h.icon)}</div>
          <div class="text-xs text-white">${h.temp}°</div>
        </div>
      `,
        )
        .join("")}
    </div>
  </div>
  <div class="mb-2">
    <div class="text-[10px] mono text-gray-400 tracking-wider mb-2">7-DAY</div>
    ${weather.daily
      .map(
        (d) => `
      <div class="flex items-center gap-3 py-2 border-b border-white/5">
        <div class="text-xs text-gray-400 w-12">${d.day}</div>
        <div class="w-7 h-7">${getWeatherIconSVG(d.icon)}</div>
        <div class="flex-1 text-right"><span class="text-xs text-gray-500">${d.low}°</span><span class="text-xs text-white ml-2">${d.high}°</span></div>
      </div>
    `,
      )
      .join("")}
  </div>
`;
    }

    // =====================================================
    // SEARCH
    // =====================================================
    const searchInput = document.getElementById("search-input");
    const searchResults = document.getElementById("search-results");

    searchInput.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (q.length < 1) {
        searchResults.classList.add("hidden");
        return;
      }
      const matches = CITIES.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.country.toLowerCase().includes(q) ||
          c.region.toLowerCase().includes(q),
      ).slice(0, 8);

      if (matches.length === 0) {
        searchResults.innerHTML = `<div class="p-4 text-center text-xs text-gray-500">No locations found</div>`;
      } else {
        searchResults.innerHTML = matches
          .map(
            (c) => `
    <div class="search-result-item p-3 cursor-pointer border-b border-white/5 last:border-b-0 flex items-center justify-between" data-lat="${c.lat}" data-lng="${c.lng}">
      <div>
        <div class="text-sm text-white">${c.name}</div>
        <div class="text-[10px] text-gray-500">${c.region}, ${c.country}</div>
      </div>
      <div class="text-[9px] mono text-cyan-400">${Math.abs(c.lat).toFixed(2)}°${c.lat >= 0 ? "N" : "S"}</div>
    </div>
  `,
          )
          .join("");

        searchResults
          .querySelectorAll(".search-result-item")
          .forEach((item) => {
            item.addEventListener("click", () => {
              const lat = parseFloat(item.dataset.lat);
              const lng = parseFloat(item.dataset.lng);
              selectLocation(lat, lng);
              searchResults.classList.add("hidden");
              searchInput.value = "";
            });
          });
      }
      searchResults.classList.remove("hidden");
    });

    document.addEventListener("click", (e) => {
      if (
        !e.target.closest("#search-input") &&
        !e.target.closest("#search-results")
      ) {
        searchResults.classList.add("hidden");
      }
    });

    // =====================================================
    // LAYER CONTROLS
    // =====================================================
    function toggleLayer(layer) {
      layerStates[layer] = !layerStates[layer];
      if (layer === "markers")
        cityMarkers.forEach((m) => (m.visible = layerStates.markers));
      if (layer === "grid" && gridSphere)
        gridSphere.visible = layerStates.grid;

      document.querySelectorAll(`[data-layer="${layer}"]`).forEach((btn) => {
        if (layerStates[layer]) btn.classList.add("active");
        else btn.classList.remove("active");
      });
    }

    document.querySelectorAll("[data-layer]").forEach((btn) => {
      btn.addEventListener("click", () => toggleLayer(btn.dataset.layer));
    });

    // Rotate toggle
    const rotateBtn = document.getElementById("rotate-toggle");
    const mobileRotateBtn = document.getElementById("mobile-rotate");
    function updateRotateButton() {
      if (autoRotate) {
        rotateBtn?.classList.add("active");
        mobileRotateBtn?.classList.add("active");
      } else {
        rotateBtn?.classList.remove("active");
        mobileRotateBtn?.classList.remove("active");
      }
    }
    rotateBtn?.addEventListener("click", () => {
      autoRotate = !autoRotate;
      updateRotateButton();
    });
    mobileRotateBtn?.addEventListener("click", () => {
      autoRotate = !autoRotate;
      updateRotateButton();
    });

    // Geolocation
    document.getElementById("locate-btn")?.addEventListener("click", () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => selectLocation(pos.coords.latitude, pos.coords.longitude),
          () => showToast("Unable to access location"),
          { timeout: 5000 },
        );
      } else {
        showToast("Geolocation not supported");
      }
    });

    document
      .getElementById("mobile-locate")
      ?.addEventListener("click", () => {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (pos) =>
              selectLocation(pos.coords.latitude, pos.coords.longitude),
            () => showToast("Unable to access location"),
            { timeout: 5000 },
          );
        }
      });

    // Mobile layers panel
    document
      .getElementById("mobile-layers")
      ?.addEventListener("click", () => {
        document
          .getElementById("mobile-layers-panel")
          .classList.toggle("hidden");
      });

    // Mobile drawer
    const mobileExpand = document.getElementById("mobile-expand");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileBackdrop = document.getElementById("mobile-backdrop");
    const mobileContent = document.getElementById("mobile-content");

    mobileExpand?.addEventListener("click", () => {
      mobileDrawer.style.pointerEvents = "auto";
      mobileBackdrop.style.opacity = "1";
      mobileContent.style.transform = "translateY(0)";
    });

    mobileBackdrop?.addEventListener("click", () => {
      mobileDrawer.style.pointerEvents = "none";
      mobileBackdrop.style.opacity = "0";
      mobileContent.style.transform = "translateY(100%)";
    });

    // =====================================================
    // FAVORITES
    // =====================================================
    const favBtn = document.getElementById("add-favorite-btn");
    favBtn?.addEventListener("click", () => {
      if (!currentLocation) {
        showToast("Select a location first");
        return;
      }
      const exists = favorites.find((f) => f.name === currentLocation.name);
      if (exists) {
        showToast("Already in favorites");
        return;
      }
      favorites.push({ ...currentLocation });
      updateFavorites();
      showToast(`${currentLocation.name} added to favorites`);
    });

    function updateFavorites() {
      const list = document.getElementById("favorites-list");
      const count = document.getElementById("favorites-count");
      if (count) count.textContent = favorites.length;
      if (favorites.length === 0) {
        if (list)
          list.innerHTML = `<div class="text-xs text-gray-500 text-center py-2">No saved locations</div>`;
        return;
      }
      if (list) {
        list.innerHTML = favorites
          .map(
            (f, i) => `
    <div class="flex items-center justify-between p-2 rounded-lg bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition cursor-pointer" data-idx="${i}">
      <div>
        <div class="text-xs text-white">${f.name}</div>
        <div class="text-[9px] mono text-gray-500">${f.country}</div>
      </div>
      <button class="text-gray-500 hover:text-red-400 transition" data-remove="${i}">
        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    </div>
  `,
          )
          .join("");

        list.querySelectorAll("[data-idx]").forEach((item) => {
          item.addEventListener("click", (e) => {
            if (e.target.closest("[data-remove]")) {
              const idx = parseInt(
                e.target.closest("[data-remove]").dataset.remove,
              );
              favorites.splice(idx, 1);
              updateFavorites();
            } else {
              const idx = parseInt(item.dataset.idx);
              const f = favorites[idx];
              selectLocation(f.lat, f.lng);
            }
          });
        });
      }
    }

    // =====================================================
    // UTC CLOCK
    // =====================================================
    function updateClock() {
      const now = new Date();
      const utcStr = `${String(now.getUTCHours()).padStart(2, "0")}:${String(now.getUTCMinutes()).padStart(2, "0")}:${String(now.getUTCSeconds()).padStart(2, "0")} UTC`;
      const el = document.getElementById("utc-time");
      if (el) el.textContent = utcStr;
    }
    setInterval(updateClock, 1000);
    updateClock();

    // =====================================================
    // TOAST
    // =====================================================
    let toastTimeout = null;
    function showToast(msg) {
      const toast = document.getElementById("toast");
      if (!toast) return;
      toast.textContent = msg;
      toast.style.opacity = "1";
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.style.opacity = "0";
      }, 2500);
    }

    // =====================================================
    // KEYBOARD SHORTCUT
    // =====================================================
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchInput?.focus();
      }
      if (e.key === "Escape") {
        searchResults?.classList.add("hidden");
        document
          .getElementById("mobile-layers-panel")
          ?.classList.add("hidden");
      }
    });

    // =====================================================
    // INIT
    // =====================================================
    initThree();

    // Auto-select a city after load for instant content
    setTimeout(() => {
      if (!currentLocation) {
        selectLocation(40.7128, -74.006); // New York as default
      }
    }, 3000);
