// API Configuration
const API_KEY = '97941d3860024c1794185835252705'; // Replace with your WeatherAPI key
const API_BASE_URL = 'https://api.weatherapi.com/v1';

// DOM Elements
const elements = {
  cityInput: document.getElementById('cityInput'),
  searchBtn: document.getElementById('searchBtn'),
  weatherContainer: document.getElementById('weatherContainer'),
  hourlyForecast: document.getElementById('hourlyForecast'),
  dailyForecast: document.getElementById('dailyForecast'),
  weatherDetails: document.querySelector('.weather-details'),
  themeToggle: document.getElementById('themeToggle'),
  currentLocation: document.getElementById('currentLocation'),
  changeLocationBtn: document.getElementById('changeLocation'),
  privacyLink: document.getElementById('privacyLink'),
  privacyNote: document.querySelector('.privacy-note'),
  showPrivacyPolicy: document.getElementById('showPrivacyPolicy')
};

// State
let isLoading = false;
let currentLocation = {
  name: '',
  region: '',
  country: ''
};

// Initialize the app
function init() {
  // Set up event listeners
  elements.searchBtn.addEventListener('click', getWeather);
  elements.cityInput.addEventListener('keypress', handleKeyPress);
  elements.changeLocationBtn.addEventListener('click', showLocationInput);
  elements.privacyLink.addEventListener('click', togglePrivacyNote);
  if (elements.showPrivacyPolicy) {
    elements.showPrivacyPolicy.addEventListener('click', showFullPrivacyPolicy);
  }
  
  // Set up theme toggle
  elements.themeToggle.addEventListener('change', toggleTheme);
  
  // Load saved theme or use system preference
  const savedTheme = localStorage.getItem('theme') || 
                   (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', savedTheme);
  elements.themeToggle.checked = savedTheme === 'dark';
  
  // Try to get user's location first
  getLocation();
}

// Handle theme toggle
function updateTheme() {
  const isDark = elements.themeToggle.checked;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Toggle theme function
function toggleTheme() {
  updateTheme();
}

// Check for saved theme preference or use preferred color scheme
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
const currentTheme = localStorage.getItem('theme');

// Set theme based on preference or system setting
if (currentTheme === 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
  document.documentElement.setAttribute('data-theme', 'dark');
  elements.themeToggle.checked = true;
} else {
  document.documentElement.setAttribute('data-theme', 'light');
  elements.themeToggle.checked = false;
}

// Toggle theme function
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

// Get weather data from API
async function getWeather() {
  let city = elements.cityInput?.value?.trim();
  
  // If no city is provided, use current location
  if (!city) {
    if (currentLocation.name) {
      city = currentLocation.name;
    } else {
      getLocation();
      return;
    }
  }
  
  if (isLoading) return;
  
  isLoading = true;
  updateLoadingState(true);
  
  try {
    // Show loading state
    showLoading();
    
    // Hide error container if visible
    document.getElementById('errorContainer')?.classList.add('hidden');
    
    // Fetch current weather and forecast in parallel
    const [currentRes, forecastRes] = await Promise.all([
      fetch(`${API_BASE_URL}/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}`),
      fetch(`${API_BASE_URL}/forecast.json?key=${API_KEY}&q=${encodeURIComponent(city)}&days=5&aqi=no&alerts=no`)
    ]);
    
    // Check if responses are ok
    if (!currentRes.ok) {
      const errorData = await currentRes.json().catch(() => ({}));
      throw new Error(errorData.error?.message || 'Failed to fetch current weather data');
    }
    
    if (!forecastRes.ok) {
      const errorData = await forecastRes.json().catch(() => ({}));
      throw new Error(errorData.error?.message || 'Failed to fetch forecast data');
    }
    
    const currentData = await currentRes.json();
    const forecastData = await forecastRes.json();
    
    // Validate response data
    if (!currentData.location || !currentData.current || !forecastData.forecast) {
      throw new Error('Invalid weather data received from the server');
    }
    
    // Update current location
    const loc = currentData.location;
    currentLocation = {
      name: loc.name,
      region: loc.region,
      country: loc.country
    };
    
    // Add to search history if this was a new search
    if (city && city.toLowerCase() !== currentLocation.name.toLowerCase()) {
      addToSearchHistory(currentLocation.name);
    }
    
    // Update UI with weather data
    displayWeather(currentData, forecastData);
    
  } catch (error) {
    console.error('Error fetching weather data:', error);
    showError(error.message || 'Failed to load weather data. Please try again.');
  } finally {
    isLoading = false;
    updateLoadingState(false);
  }
}

// Update loading state
function updateLoadingState(isLoading) {
  const btnText = elements.searchBtn.querySelector('span');
  const btnIcon = elements.searchBtn.querySelector('i');
  
  if (isLoading) {
    elements.searchBtn.disabled = true;
    btnText.textContent = 'Searching...';
    btnIcon.className = 'wi wi-refresh wi-spin';
  } else {
    elements.searchBtn.disabled = false;
    btnText.textContent = 'Search';
    btnIcon.className = 'wi wi-search';
  }
}

// Add city to search history
function addToSearchHistory(city) {
  let history = JSON.parse(localStorage.getItem('searchHistory') || '[]');
  
  // Remove if already exists
  history = history.filter(item => item.toLowerCase() !== city.toLowerCase());
  
  // Add to the beginning
  history.unshift(city);
  
  // Keep only last 5 searches
  if (history.length > 5) {
    history = history.slice(0, 5);
  }
  
  localStorage.setItem('searchHistory', JSON.stringify(history));
}

// Display weather data
function displayWeather(currentData, forecastData) {
  const { current, location } = currentData;
  const forecastDays = forecastData.forecast.forecastday;
  const today = forecastDays[0];
  
  // Hide loading and error states
  document.getElementById('loading')?.classList.add('hidden');
  document.getElementById('errorContainer')?.classList.add('hidden');
  
  // Format date and time
  const currentDate = new Date(location.localtime);
  const formattedDate = currentDate.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  const formattedTime = currentDate.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
  
  // Get weather icon
  const weatherIcon = getWeatherIcon(current.condition.code, current.is_day);
  
  // Create weather stats
  const weatherStats = [
    { icon: 'wi-strong-wind', value: `${Math.round(current.wind_kph)} km/h`, label: 'Wind' },
    { icon: 'wi-humidity', value: `${current.humidity}%`, label: 'Humidity' },
    { icon: 'wi-barometer', value: `${current.pressure_mb} mb`, label: 'Pressure' },
    { icon: 'wi-umbrella', value: `${today.day.daily_chance_of_rain}%`, label: 'Precip' },
    { icon: 'wi-sunrise', value: formatTime12Hour(today.astro.sunrise), label: 'Sunrise' },
    { icon: 'wi-sunset', value: formatTime12Hour(today.astro.sunset), label: 'Sunset' }
  ];
  
  // Generate weather stats HTML
  const statsHTML = weatherStats.map(stat => `
    <div class="weather-stat">
      <i class="wi ${stat.icon}"></i>
      <div>
        <span class="weather-stat-value">${stat.value}</span>
        <span class="weather-stat-label">${stat.label}</span>
      </div>
    </div>
  `).join('');
  
  // Update the weather container with new layout
  elements.weatherContainer.innerHTML = `
    <div class="current-weather-header">
      <div class="current-weather-location">
        <div>
          <h2>${location.name}, ${location.country}</h2>
          <div class="date-time">${formattedDate} • ${formattedTime}</div>
        </div>
        <div class="current-weather-actions">
          <button class="btn btn-icon" id="refreshBtn" aria-label="Refresh">
            <i class="fas fa-sync-alt"></i>
          </button>
          <button class="btn btn-icon" id="favoriteBtn" aria-label="Add to favorites">
            <i class="far fa-heart"></i>
          </button>
        </div>
      </div>
    </div>
    
    <div class="current-weather-main">
      <div class="current-weather-temp">
        ${Math.round(current.temp_c)}<span class="unit">°C</span>
      </div>
      
      <div class="current-weather-icon">
        <i class="wi ${weatherIcon}"></i>
      </div>
      
      <div class="current-weather-details">
        <div class="current-weather-condition">${current.condition.text}</div>
        <div class="current-weather-feelslike">Feels like ${Math.round(current.feelslike_c)}°</div>
        <div class="current-weather-hilow">
          H: ${Math.round(today.day.maxtemp_c)}° 
          L: ${Math.round(today.day.mintemp_c)}°
        </div>
      </div>
    </div>
    
    <div class="weather-stats">
      ${statsHTML}
    </div>
  `;
  
  // Add event listeners
  const refreshBtn = document.getElementById('refreshBtn');
  const favoriteBtn = document.getElementById('favoriteBtn');
  
  if (refreshBtn) {
    refreshBtn.addEventListener('click', getWeather);
  }
  
  if (favoriteBtn) {
    favoriteBtn.addEventListener('click', () => {
      toggleFavorite(location.name, location.country);
    });
  }
  
  // Update forecast with the forecast data
  updateForecast(forecastData);
  
  // Show weather container and other sections
  elements.weatherContainer.classList.remove('hidden');
  elements.hourlyForecast?.classList.remove('hidden');
  elements.dailyForecast?.classList.remove('hidden');
  elements.weatherDetails?.classList.remove('hidden');
  
  // Update footer with current location
  updateLocationUI(`${location.name}, ${location.country}`);
  
  // Show hourly forecast if available
  if (today.hour) {
    updateHourlyForecast(today.hour);
  }
  
  // Update weather details
  updateWeatherDetails(current, today);
  
  // Add to search history
  addToSearchHistory(location.name);
}

// Update weather details section
function updateWeatherDetails(current, today) {
  const detailsContainer = document.querySelector('.weather-details');
  if (!detailsContainer) return;
  
  const details = [
    { label: 'Humidity', value: `${current.humidity}%`, icon: 'wi-humidity' },
    { label: 'Wind', value: `${Math.round(current.wind_kph)} km/h`, icon: 'wi-strong-wind' },
    { label: 'Pressure', value: `${current.pressure_mb} mb`, icon: 'wi-barometer' },
    { label: 'UV Index', value: current.uv, icon: 'wi-day-sunny' },
    { label: 'Visibility', value: `${current.vis_km} km`, icon: 'wi-day-sunny' },
    { label: 'Feels Like', value: `${Math.round(current.feelslike_c)}°C`, icon: 'wi-thermometer' },
    { label: 'Chance of Rain', value: `${today.day.daily_chance_of_rain}%`, icon: 'wi-umbrella' },
    { label: 'Precipitation', value: `${today.day.totalprecip_mm} mm`, icon: 'wi-raindrops' }
  ];
  
  detailsContainer.innerHTML = `
    <h3>Weather Details</h3>
    <div class="details-grid">
      ${details.map(detail => `
        <div class="detail-item">
          <i class="wi ${detail.icon}"></i>
          <div class="detail-info">
            <div class="detail-label">${detail.label}</div>
            <div class="detail-value">${detail.value}</div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// Helper function to format time in 12-hour format
function formatTime12Hour(timeString) {
  // Handle cases where timeString might be in "HH:MM AM/PM" format already
  if (timeString.includes('AM') || timeString.includes('PM')) {
    return timeString;
  }
  
  // Handle 24-hour format
  const [hours, minutes] = timeString.split(':');
  const hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

// Update forecast section
function updateForecast(forecast) {
  // Include today in the forecast for a complete 5-day view
  const forecastDays = forecast.forecastday.slice(0, 5);
  
  elements.forecastContainer.innerHTML = `
    <div class="forecast-header">
      <h3>5-Day Forecast</h3>
      <p class="forecast-update">Updated: ${new Date().toLocaleTimeString()}</p>
    </div>
    <div class="forecast-days">
      ${forecastDays.map(day => {
        const date = new Date(day.date);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const isToday = new Date().toDateString() === date.toDateString();
        
        return `
          <div class="forecast-day" aria-label="${dayName} forecast">
            <div class="forecast-day-header">
              <h4>${isToday ? 'Today' : dayName}</h4>
              <p class="forecast-date">${date.getDate()} ${date.toLocaleString('default', { month: 'short' })}</p>
            </div>
            <div class="forecast-weather">
              <i class="wi ${getWeatherIcon(day.day.condition.code, 1)}" aria-hidden="true"></i>
              <p class="forecast-condition">${day.day.condition.text}</p>
            </div>
            <div class="forecast-temps">
              <span class="temp-max">${Math.round(day.day.maxtemp_c)}°</span>
              <div class="temp-bar">
                <div class="temp-fill" style="width: ${Math.min(100, Math.max(0, (day.day.maxtemp_c + 10) * 3))}%"></div>
              </div>
              <span class="temp-min">${Math.round(day.day.mintemp_c)}°</span>
            </div>
            <div class="forecast-details">
              <div class="forecast-detail">
                <i class="wi wi-humidity" aria-hidden="true"></i>
                <span>${day.day.avghumidity}%</span>
              </div>
              <div class="forecast-detail">
                <i class="wi wi-umbrella" aria-hidden="true"></i>
                <span>${day.day.daily_chance_of_rain}%</span>
              </div>
              <div class="forecast-detail">
                <i class="wi wi-strong-wind" aria-hidden="true"></i>
                <span>${Math.round(day.day.maxwind_kph)} km/h</span>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>`;
  
  // Show the forecast container
  elements.forecastContainer.classList.remove('hidden');
  
  // Scroll to top for better mobile experience
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show loading state
function showLoading() {
  const city = elements.cityInput.value.trim() || 'your location';
  
  // Show the loading container
  const loadingContainer = document.getElementById('loading');
  if (loadingContainer) {
    loadingContainer.classList.remove('hidden');
    loadingContainer.querySelector('p').textContent = `Loading weather data for ${city}...`;
  }
  
  // Hide other containers
  elements.weatherContainer.classList.add('hidden');
  elements.hourlyForecast?.classList.add('hidden');
  elements.dailyForecast?.classList.add('hidden');
  elements.weatherDetails?.classList.add('hidden');
  document.getElementById('errorContainer')?.classList.add('hidden');
}

// Show error message
function showError(message) {
  const errorContainer = document.getElementById('errorContainer');
  if (errorContainer) {
    const errorMessage = errorContainer.querySelector('#errorMessage');
    if (errorMessage) {
      errorMessage.textContent = message;
    }
    errorContainer.classList.remove('hidden');
  }
  
  // Hide other containers
  elements.weatherContainer.classList.add('hidden');
  elements.hourlyForecast?.classList.add('hidden');
  elements.dailyForecast?.classList.add('hidden');
  elements.weatherDetails?.classList.add('hidden');
  
  // Add search history if available
  const history = JSON.parse(localStorage.getItem('searchHistory') || '[]');
  const historyContainer = document.querySelector('.search-history');
  
  if (history.length > 0 && historyContainer) {
    const historyHTML = `
      <p>Recent searches:</p>
      <div class="history-items">
        ${history.map(city => `
          <button class="history-item" onclick="setSearchCity('${city.replace(/'/g, "\'")}')">
            <i class="fas fa-history"></i> ${city}
          </button>
        `).join('')}
      </div>
    `;
    historyContainer.innerHTML = historyHTML;
    historyContainer.classList.remove('hidden');
  }
}

// Map WeatherAPI condition codes to Weather Icons
function getWeatherIcon(code, isDay) {
  // Default to day icon if isDay is not provided
  const timeOfDay = isDay === 1 ? 'day' : 'night';
  
  const iconMap = {
    1000: `wi-${timeOfDay}-sunny`, // Sunny/Clear
    1003: `wi-${timeOfDay}-cloudy`, // Partly cloudy
    1006: 'wi-cloud', // Cloudy
    1009: 'wi-cloudy', // Overcast
    1030: 'wi-fog', // Mist
    1063: `wi-${timeOfDay}-rain`, // Patchy rain possible
    1066: `wi-${timeOfDay}-snow`, // Patchy snow possible
    1069: 'wi-rain-mix', // Patchy sleet possible
    1072: 'wi-sprinkle', // Patchy freezing drizzle possible
    1087: 'wi-thunderstorm', // Thundery outbreaks possible
    1114: 'wi-snow-wind', // Blowing snow
    1117: 'wi-snow-wind', // Blizzard
    1135: 'wi-fog', // Fog
    1147: 'wi-fog', // Freezing fog
    1150: 'wi-sprinkle', // Patchy light drizzle
    1153: 'wi-sprinkle', // Light drizzle
    1168: 'wi-rain', // Freezing drizzle
    1171: 'wi-rain', // Heavy freezing drizzle
    1180: `wi-${timeOfDay}-rain`, // Patchy light rain
    1183: 'wi-sprinkle', // Light rain
    1186: 'wi-rain', // Moderate rain at times
    1189: 'wi-rain', // Moderate rain
    1192: 'wi-rain', // Heavy rain at times
    1195: 'wi-rain', // Heavy rain
    1198: 'wi-rain-mix', // Light freezing rain
    1201: 'wi-rain-mix', // Moderate or heavy freezing rain
    1204: 'wi-sleet', // Light sleet
    1207: 'wi-sleet', // Moderate or heavy sleet
    1210: `wi-${timeOfDay}-snow`, // Patchy light snow
    1213: 'wi-snow', // Light snow
    1216: 'wi-snow', // Patchy moderate snow
    1219: 'wi-snow', // Moderate snow
    1222: 'wi-snow', // Patchy heavy snow
    1225: 'wi-snow', // Heavy snow
    1237: 'wi-hail', // Ice pellets
    1240: 'wi-showers', // Light rain shower
    1243: 'wi-showers', // Moderate or heavy rain shower
    1246: 'wi-rain', // Torrential rain shower
    1249: 'wi-sleet', // Light sleet showers
    1252: 'wi-sleet', // Moderate or heavy sleet showers
    1255: 'wi-snow', // Light snow showers
    1258: 'wi-snow', // Moderate or heavy snow showers
    1261: 'wi-hail', // Light showers of ice pellets
    1264: 'wi-hail', // Moderate or heavy showers of ice pellets
    1273: 'wi-thunderstorm', // Patchy light rain with thunder
    1276: 'wi-thunderstorm', // Moderate or heavy rain with thunder
    1279: 'wi-snow-thunderstorm', // Patchy light snow with thunder
    1282: 'wi-snow-thunderstorm', // Moderate or heavy snow with thunder
  };
  
  return iconMap[code] || 'wi-day-sunny'; // Default to sunny if code not found
}

// Set search city from history
function setSearchCity(city) {
  elements.cityInput.value = city;
  getWeather();
}

// Handle Enter key press
function handleKeyPress(event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    getWeather();
  }
}

// Debounce function for search input
let typingTimer;
const doneTypingInterval = 1000; // 1 second

elements.cityInput.addEventListener('input', () => {
  clearTimeout(typingTimer);
  if (elements.cityInput.value.trim() !== '') {
    typingTimer = setTimeout(() => {
      // Optional: Enable auto-search as you type
      // getWeather();
    }, doneTypingInterval);
  }
});

// Get user's current location
async function getLocation() {
  updateLocationUI('Detecting your location...');
  
  if (navigator.geolocation) {
    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        });
      });
      
      const { latitude, longitude } = position.coords;
      const locationData = await getLocationFromCoords(latitude, longitude);
      
      if (locationData) {
        currentLocation = {
          name: locationData.name,
          region: locationData.region,
          country: locationData.country
        };
        updateLocationUI(`${currentLocation.name}, ${currentLocation.country}`);
        getWeatherByCoords(latitude, longitude);
      } else {
        throw new Error('Could not determine location name');
      }
    } catch (error) {
      console.error('Error getting location:', error);
      updateLocationUI('Location not available');
      // Fall back to default city
      if (!elements.cityInput.value) {
        elements.cityInput.value = 'Tel Aviv';
        getWeather();
      }
    }
  } else {
    console.error('Geolocation is not supported by this browser.');
    updateLocationUI('Geolocation not supported');
    if (!elements.cityInput.value) {
      elements.cityInput.value = 'Tel Aviv';
      getWeather();
    }
  }
}

// Get location name from coordinates
async function getLocationFromCoords(lat, lon) {
  try {
    const response = await fetch(`${API_BASE_URL}/current.json?key=${API_KEY}&q=${lat},${lon}`);
    const data = await response.json();
    return data?.location || null;
  } catch (error) {
    console.error('Error getting location name:', error);
    return null;
  }
}

// Update location display in UI
function updateLocationUI(text) {
  elements.currentLocation.textContent = text;
}

// Show location input for manual entry
function showLocationInput() {
  const newLocation = prompt('Enter a city name:');
  if (newLocation && newLocation.trim() !== '') {
    elements.cityInput.value = newLocation.trim();
    getWeather();
  }
}

// Toggle privacy note visibility
function togglePrivacyNote(e) {
  e.preventDefault();
  elements.privacyNote.style.display = elements.privacyNote.style.display === 'none' ? 'block' : 'none';
}

// Show full privacy policy
function showFullPrivacyPolicy(e) {
  e.preventDefault();
  alert(`SkyScope Privacy Policy\n\n` +
        `1. Location Data: We use your location to provide accurate weather information.\n` +
        `2. Data Storage: Your location data is only stored temporarily and is not saved on our servers.\n` +
        `3. Third Parties: We use WeatherAPI.com for weather data.\n` +
        `4. Changes: We may update this policy from time to time.`);
}

// Get weather by coordinates
async function getWeatherByCoords(lat, lon) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/current.json?key=${API_KEY}&q=${lat},${lon}&aqi=no`
    );
    
    if (!response.ok) {
      throw new Error('Failed to get location data');
    }
    
    const data = await response.json();
    cityInput.value = data.location.name;
    getWeather();
  } catch (error) {
    console.error('Error getting weather by coordinates:', error);
    showError('Unable to get weather for your location. Please try again.');
  }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
