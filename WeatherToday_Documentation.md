# WeatherToday App Documentation

## Overview
WeatherToday is a React-based web application that allows users to add multiple cities and view a 7-day weather forecast for each city. Each city's forecast is displayed in a separate flash card with a spreadsheet-style table for daily details.

## Features
- Add any city to view its weekly weather forecast
- Each city appears in its own card
- Weather details (max/min temperature, precipitation, weather code) are shown in a table
- Remove cities individually
- iOS-inspired UI with pastel backgrounds and rounded cards

## How It Works
- Enter a city name in the input field and click "Add City"
- The app fetches geolocation and weather data using the Open-Meteo API
- The forecast for the next 7 days is displayed in a table inside a card for each city
- You can add multiple cities and remove them as needed

## Key Files
- `src/App.js`: Main logic and UI for city management and weather display
- `src/App.css`, `src/index.css`: Styling for the app
- `public/index.html`: HTML template
- `.github/copilot-instructions.md`: AI agent instructions for contributing

## Developer Workflow
- Start development server: `npm start`
- Build for production: `npm run build`
- Run tests: `npm test`

## API Integration
- Geocoding: `https://geocoding-api.open-meteo.com/v1/search?name={city}`
- Weather: `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&daily=...`
- No API key required for demo purposes

## Customization
- To change UI, edit styles in `App.css` or inline styles in `App.js`
- To add more weather details, update the API call and table columns in `App.js`

## Example Usage
1. Type "London" in the input and click "Add City"
2. View the forecast for London in a card
3. Add more cities as needed
4. Remove a city by clicking the ✕ button on its card

---
For questions or contributions, see `.github/copilot-instructions.md` or open an issue.
