<div align="center">

# 🌍 TERRA INTELLIGENCE

### A real-time, interactive 3D globe for live weather, air quality and climate insight.

Spin the planet, click anywhere on Earth, and get a full weather briefing in under a second.
No build step. No API keys. No backend. Just open it and fly.

![Three.js](https://img.shields.io/badge/Three.js-r160-000000?logo=threedotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-CDN-06B6D4?logo=tailwindcss&logoColor=white)
![Open-Meteo](https://img.shields.io/badge/Data-Open--Meteo-1E90FF)
![Vanilla JS](https://img.shields.io/badge/Vanilla-JavaScript-F7DF1E?logo=javascript&logoColor=black)
![No API key](https://img.shields.io/badge/API_key-not_required-2ea44f)
![Responsive](https://img.shields.io/badge/Layout-desktop_%26_mobile-8A2BE2)

</div>

---

## Overview

**TERRA INTELLIGENCE** is a global Earth weather and climate platform concept built around a WebGL globe. Instead of
typing a city into a search box and reading a table, you explore the planet the way it actually looks: a rotating
Earth with a live day/night terminator, an atmospheric glow and a starfield behind it. Select any point on the surface
and the side panel fills with current conditions, a 7-day forecast, hourly charts, air quality and a climate profile
for that exact spot.

The whole project is three static files (`index.html`, `style.css`, `script.js`). It runs straight from any static
host, and every data source it uses is free and key-less.

---

## Highlights

- **Interactive 3D Earth** – custom Three.js scene with orbit controls, smooth zoom limits, damping and animated
  fly-to transitions.
- **Day / night rendering** – a custom GLSL shader blends daytime and night-lights textures based on the sun's
  direction, which is calculated from the solar declination and the current UTC time when the page loads.
- **Atmosphere glow & starfield** – a shader-based atmospheric halo, a particle starfield and an optional lat/long grid
  overlay.
- **Click anywhere on Earth** – raycasting converts your click into latitude and longitude, then the app reverse
  geocodes the place and loads its weather.
- **Live weather** – temperature, feels-like, humidity, pressure, wind speed and direction, UV index, visibility,
  cloud cover and precipitation.
- **Forecast** – 7-day daily outlook plus an hourly strip, with three custom canvas charts (hourly temperature,
  temperature trend and rain probability).
- **Air quality** – US AQI with a colour-coded label and a progress bar, plus PM2.5, PM10 and ozone readings.
- **Climate profile** – a Köppen-style climate classification (code, name and description) with temperature range,
  rainfall and season for the selected location.
- **Sun tracker** – sunrise, sunset and a live sun-position arc.
- **City database & search** – 48 major world cities with instant search results.
- **Favorites** – pin locations to a quick-access list.
- **Geolocation** – one tap to fly to your own position.
- **Keyboard shortcut** – `Ctrl/⌘ + K` focuses search, `Esc` closes it.
- **Fully responsive** – a dedicated mobile layout with a bottom action bar and a slide-up weather drawer.
- **Graceful failure** – texture loading tries multiple CDNs, air quality is best-effort and a clear UI state is shown
  when weather data is unavailable.

---

## How it works

```text
          click / search / geolocate
                     │
                     ▼
        ┌──────────────────────────┐
        │  Raycaster → lat / lng   │   Three.js scene (Earth, atmosphere,
        └────────────┬─────────────┘   markers, grid, stars)
                     │
        ┌────────────┴─────────────┐
        ▼                          ▼
 Reverse geocoding          Nearest known city
 (BigDataCloud)             (built-in database)
        │                          │
        └────────────┬─────────────┘
                     ▼
        ┌──────────────────────────┐
        │  Open-Meteo Forecast API │──► current, hourly, 7-day daily
        │  Open-Meteo Air Quality  │──► US AQI, PM2.5, PM10, ozone
        └────────────┬─────────────┘
                     ▼
        Map → UI (panel, charts, climate, sun arc, mobile drawer)
```

1. You pick a location by clicking the globe, searching a city, choosing a favorite or using geolocation.
2. The camera flies to the point and a marker is placed on the surface.
3. The app fetches weather and air quality in the browser, directly from Open-Meteo.
4. Raw API data is normalised into one weather object, enriched with a climate classification and rendered across the
   side panel, the three charts and the mobile drawer.

---

## Tech stack

| Layer | Technology |
| --- | --- |
| 3D rendering | [Three.js](https://threejs.org/) `0.160.0` (ES modules via an import map) |
| Camera control | `OrbitControls` from Three.js addons |
| Shaders | Custom GLSL (day/night blend and atmosphere glow) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) (Play CDN) plus a small hand-written `style.css` |
| Typography | Space Grotesk and JetBrains Mono (Google Fonts) |
| Charts | Hand-drawn on `<canvas>`, no chart library |
| Weather & AQ data | [Open-Meteo](https://open-meteo.com/) |
| Reverse geocoding | [BigDataCloud](https://www.bigdatacloud.com/) client-side API |
| Earth textures | [three-globe](https://github.com/vasturiano/three-globe) example images (Blue Marble and Earth at night) |
| Language | Vanilla JavaScript, no framework, no bundler |

---

## Getting started

### Requirements

- A modern browser with WebGL support (Chrome, Edge, Firefox, Safari)
- An internet connection (libraries, textures and weather data load from CDNs and public APIs)
- Any static file server

### Run it locally

`script.js` is loaded as an ES module (`<script type="module">`). Browsers block module scripts opened directly from
disk (`file://`), so serve the folder over HTTP:

```bash
# Python (already installed on most systems)
python -m http.server 8080

# or Node.js
npx serve .

# or with VS Code: install the "Live Server" extension and click "Go Live"
```

Then open **http://localhost:8080**.

### Deploy it

There is nothing to build. Upload the three files to any static host and it works:

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- Any plain Apache or Nginx folder

---

## Project structure

```text
terra-intelligence/
├── index.html   # Markup: loader, globe container, side panel, mobile UI, import map
├── style.css    # Custom styles (glass panels, loader, animations, scrollbars, mobile)
└── script.js    # App logic: Three.js scene, shaders, data fetching, UI, charts
```

The import map at the bottom of `index.html` points `three` and `three/addons/` to Three.js `0.160.0` on unpkg. It has
to stay inline in the HTML file because browsers only accept inline import maps.

---

## Controls

| Action | Desktop | Mobile |
| --- | --- | --- |
| Rotate the globe | Click and drag | Drag |
| Zoom | Scroll wheel | Pinch |
| Select a location | Click on the globe | Tap on the globe |
| Search a city | Search box, or `Ctrl/⌘ + K` | Search box |
| Close search results | `Esc` | Tap outside |
| Fly to my location | Locate button | Locate button (bottom bar) |
| Toggle auto-rotation | Rotate button | Rotate button |
| Toggle city markers or grid | Layer buttons | Layers panel |
| Save to favorites | Star button in the location card | Same |
| Expand weather details | Always visible in the side panel | Expand button opens the drawer |

---

## Data sources & attribution

| Data | Provider | Notes |
| --- | --- | --- |
| Current weather, hourly and daily forecast | Open-Meteo Forecast API | Free, no API key, 7 forecast days, automatic timezone |
| Air quality (US AQI, PM2.5, PM10, ozone) | Open-Meteo Air Quality API | Best-effort: weather still works if it fails |
| Place names | BigDataCloud reverse geocoding | Client-side endpoint, no key |
| Earth imagery | three-globe example textures | Day (Blue Marble) and night-lights maps, with three CDN fallbacks |

Weather data by [Open-Meteo.com](https://open-meteo.com/), licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Open-Meteo's free tier is intended for non-commercial use.
If you use this project commercially, check each provider's current terms and consider a commercial plan.

---

## Customization

**Add or edit cities.** The searchable database is the `CITIES` array at the top of `script.js`:

```js
{
  name: "New York",
  country: "United States",
  region: "New York",
  lat: 40.7128,
  lng: -74.006,
  population: 8336817,
  timezone: -5,
}
```

Add an object in this shape and the city appears in search results and as a marker on the globe.

**Change the look of the globe.** Texture URLs live in `TEXTURE_SOURCES` (a list of fallbacks for `day` and `night`).
Camera limits are set where the `OrbitControls` are created: `minDistance` and `maxDistance`. The atmosphere colour
is the `glowColor` uniform in the glow shader.

**Change forecast fields.** The requested variables are in `fetchRealWeather()`, and the mapping to the UI is in
`mapOpenMeteoToWeather()` and `updateWeatherUI()`.

---

## Known limitations

- **Climate classification is an approximation.** `getClimate()` estimates a Köppen-style class from latitude,
  temperature, humidity and cloud cover. It is not a lookup against the official Köppen–Geiger dataset.
- **Search covers the built-in 48 cities.** Any other place is reached by clicking the globe.
- **Favorites live in memory.** They reset when the page is reloaded.
- **The sun position is set once on load**, so the day/night line does not move while the page stays open.
- **Online only.** Libraries, textures and data come from external services.
- **Page zoom is disabled** by the viewport meta tag (`user-scalable=no`), so pinch gestures control the globe only.

---

## Roadmap ideas

- [ ] Persist favorites with `localStorage`
- [ ] Full-world geocoding search (for example Open-Meteo's geocoding API)
- [ ] Temperature, wind and cloud overlay layers on the globe
- [ ] °C / °F and km/h / mph / m/s unit switcher
- [ ] Weather alerts and severe-weather markers
- [ ] Shareable URLs for a selected location
- [ ] Offline-friendly texture caching with a service worker

---

## Credits

- Concept and design: **Mohammadreza Asadpour**
- 3D engine: [Three.js](https://threejs.org/)
- Globe textures: [three-globe](https://github.com/vasturiano/three-globe) by Vasco Asturiano
- Weather data: [Open-Meteo](https://open-meteo.com/)
- Reverse geocoding: [BigDataCloud](https://www.bigdatacloud.com/)

<div align="center">

**Built to make the weather feel like the planet it comes from.** 🌐

</div>
