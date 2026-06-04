# 3D Atmosphere - Advanced Weather Experience

A premium, professional weather application built with **React.js** focusing on hyper-local accuracy and stunning 3D aesthetics.

## 🌟 Key Features
- **Hyper-Local Search**: Find weather for cities, small villages, local areas, or Indian pincodes.
- **Smart Geocoding**: Automatically converts any location name into Latitude & Longitude for precise results.
- **GPS Integration**: One-click "Use My Location" feature using the browser Geolocation API.
- **3D Weather Cards**: Interactive cards with tilt effects and smooth floating animations.
- **Dynamic Theming**: Background colors and accents change based on the weather condition (Sunny, Rainy, Stormy, etc.).
- **Glassmorphism UI**: Modern frosted-glass aesthetic with dark/light mode support.
- **Real-time Data**:
  - Temperature (°C)
  - Feels Like Temperature
  - Humidity & Wind Speed
  - High/Low Daily Range
  - Precise Weather Descriptions (e.g., "Dense Drizzle", "Cloudy")

## 🚀 Tech Stack
- **React.js**: Functional components & Hooks (useState, useEffect).
- **Framer Motion**: For 3D animations and page transitions.
- **Lucide React**: Premium minimal iconography.
- **APIs**:
  - **Open-Meteo**: Weather data and global geocoding.
  - **Zippopotam**: Specialized Indian pincode lookup.

## 🛠️ Implementation Notes
- **Search Logic**: Implements a multi-stage fallback system. If a pincode isn't found in the ZIP database, it falls back to global geocoding. If a complex location string (Village, City) is entered, it parses segments to find the best match.
- **Strictly Lat/Lon**: All weather data is fetched using precise coordinates obtained from the Geocoding phase.
- **State Management**: Clean handling of loading, error, and weather states.

## 📦 How to Run
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the development server.
4. Access at `http://localhost:5173`.
