// DOM Elements
const searchBtn = document.getElementById('search-btn');
const locationBtn = document.getElementById('location-btn');
const locationInput = document.getElementById('location-input');
const weatherCard = document.getElementById('weather-card');
const loadingElement = document.getElementById('loading');
const errorElement = document.getElementById('error');
const weatherContent = document.getElementById('weather-content');

// Weather data elements
const cityElement = document.getElementById('city');
const countryElement = document.getElementById('country');
const weatherIcon = document.getElementById('weather-icon');
const tempElement = document.getElementById('temp');
const conditionElement = document.getElementById('condition');
const humidityElement = document.getElementById('humidity');
const windElement = document.getElementById('wind');
const feelsLikeElement = document.getElementById('feels-like');
const visibilityElement = document.getElementById('visibility');
const lastUpdatedElement = document.getElementById('last-updated');

// Cache and update configuration
const weatherConfig = {
    data: null,
    lastUpdate: 0,
    updateInterval: 5 * 60 * 1000, // 5 minutes in milliseconds
    isTracking: false,
    trackingInterval: null,
    
    setData: function(data) {
        this.data = data;
        this.lastUpdate = Date.now();
        localStorage.setItem('lastWeatherData', JSON.stringify({
            data: data,
            timestamp: this.lastUpdate
        }));
    },
    
    getData: function() {
        // Check memory cache first
        if (this.data && (Date.now() - this.lastUpdate) < this.updateInterval) {
            return this.data;
        }
        
        // Check localStorage
        const cached = localStorage.getItem('lastWeatherData');
        if (cached) {
            try {
                const { data, timestamp } = JSON.parse(cached);
                if (data && (Date.now() - timestamp) < this.updateInterval) {
                    this.data = data;
                    this.lastUpdate = timestamp;
                    return data;
                }
            } catch (e) {
                console.error('Error parsing cached data:', e);
            }
        }
        
        return null;
    },
    
    startTracking: function(callback) {
        if (this.isTracking) return;
        
        this.isTracking = true;
        this.trackingInterval = setInterval(() => {
            if (this.data?.location?.name) {
                fetchWeather(this.data.location.name, true)
                    .then(callback)
                    .catch(console.error);
            }
        }, this.updateInterval);
        
        // Also track page visibility changes to save resources
        document.addEventListener('visibilitychange', this.handleVisibilityChange);
    },
    
    stopTracking: function() {
        if (!this.isTracking) return;
        
        clearInterval(this.trackingInterval);
        this.isTracking = false;
        document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    },
    
    handleVisibilityChange: function() {
        if (document.visibilityState === 'visible') {
            // Page became visible, refresh data
            if (weatherConfig.data?.location?.name) {
                fetchWeather(weatherConfig.data.location.name, true)
                    .catch(console.error);
            }
        }
    }
};

// API Configuration
const API_KEY = '97941d3860024c1794185835252705'; // Replace with your WeatherAPI key
const API_URL = 'https://api.weatherapi.com/v1/current.json';

// Initialize the app
function init() {
    // Add event listeners
    searchBtn.addEventListener('click', handleSearch);
    locationBtn.addEventListener('click', getCurrentLocation);
    
    locationInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    
    // Check for cached weather data
    const cachedData = weatherConfig.getData();
    if (cachedData) {
        displayWeather(cachedData);
        // Start tracking with cached data
        weatherConfig.startTracking(displayWeather);
    } else {
        // Try to get user's location, fallback to default
        if (navigator.geolocation) {
            getCurrentLocation();
        } else {
            fetchWeather('London');
        }
    }
    
    // Update the "last updated" time every minute
    setInterval(updateLastUpdatedTime, 60000);
    
    // Add service worker for offline support
    registerServiceWorker();
}

// Handle search button click
function handleSearch() {
    const location = locationInput.value.trim();
    if (location) {
        fetchWeather(location);
    } else {
        showError('Please enter a city name');
    }
}

// Get user's current location
function getCurrentLocation() {
    if (!navigator.geolocation) {
        showError('Geolocation is not supported by your browser');
        return;
    }
    
    showLoading();
    
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            fetchWeather(`${latitude},${longitude}`);
        },
        (error) => {
            console.error('Error getting location:', error);
            fetchWeather('London'); // Fallback to default location
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

// Fetch weather data from WeatherAPI
async function fetchWeather(location, isAutoUpdate = false) {
    if (!isAutoUpdate) {
        showLoading();
    }
    
    try {
        // For auto-updates, check if we really need to update
        if (isAutoUpdate && weatherConfig.data?.location?.name.toLowerCase() === location.toString().toLowerCase()) {
            const timeSinceLastUpdate = Date.now() - weatherConfig.lastUpdate;
            if (timeSinceLastUpdate < weatherConfig.updateInterval) {
                return; // Skip update if it's too soon
            }
        }
        
        const response = await fetch(
            `${API_URL}?key=${API_KEY}&q=${encodeURIComponent(location)}&aqi=no&_=${Date.now()}`
        );
        
        if (!response.ok) {
            if (!isAutoUpdate) { // Only show error for user-initiated updates
                if (response.status === 400) {
                    throw new Error('Location not found. Please try another city.');
                } else {
                    throw new Error('Failed to fetch weather data. Please try again later.');
                }
            }
            return; // Silent fail for auto-updates
        }
        
        const data = await response.json();
        
        // Only update if the data has changed
        if (!weatherConfig.data || 
            JSON.stringify(weatherConfig.data.current) !== JSON.stringify(data.current)) {
            weatherConfig.setData(data);
            if (!isAutoUpdate || document.visibilityState === 'visible') {
                displayWeather(data);
            }
        } else if (isAutoUpdate) {
            // Update just the timestamp for the "last updated" display
            weatherConfig.lastUpdate = Date.now();
            updateLastUpdatedTime();
        }
        
        // Start/continue auto-updates
        weatherConfig.startTracking(displayWeather);
        
        return data;
    } catch (error) {
        if (!isAutoUpdate) {
            showError(error.message);
        }
        console.error('Weather fetch error:', error);
    }
}

// Format date and time
function formatDateTime(dateString) {
    const options = { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    };
    return new Date(dateString).toLocaleString(undefined, options);
}

// Display weather data in the UI
function displayWeather(data) {
    // Extract data from API response
    const { location, current } = data;
    const { 
        name, 
        country, 
        localtime 
    } = location;
    
    const { 
        temp_c, 
        condition: { text, icon },
        humidity, 
        wind_kph,
        feelslike_c,
        vis_km,
        last_updated
    } = current;
    
    // Update UI with weather data
    cityElement.textContent = name;
    countryElement.textContent = country;
    weatherIcon.src = icon.replace('//cdn.weatherapi.com', 'https://cdn.weatherapi.com');
    weatherIcon.alt = text;
    tempElement.textContent = Math.round(temp_c);
    conditionElement.textContent = text;
    
    // Update additional weather details
    humidityElement.textContent = `${humidity}%`;
    windElement.textContent = `${wind_kph} km/h`;
    feelsLikeElement.textContent = `${Math.round(feelslike_c)}°C`;
    visibilityElement.textContent = `${vis_km} km`;
    
    // Update last updated time
    lastUpdatedElement.textContent = `Last updated: ${formatDateTime(last_updated)}`;
    
    // Show weather content and hide loading/error
    loadingElement.style.display = 'none';
    errorElement.style.display = 'none';
    weatherContent.style.display = 'flex';
    
    // Update page title with current location and temperature
    document.title = `${name} | ${Math.round(temp_c)}°C | SkyScope`;
    
    // Add fade-in animation
    weatherCard.style.animation = 'fadeIn 0.5s ease-in-out';
    setTimeout(() => {
        weatherCard.style.animation = '';
    }, 500);
}

// Show loading state
function showLoading() {
    loadingElement.style.display = 'flex';
    errorElement.style.display = 'none';
    weatherContent.style.display = 'none';
    
    // Show a subtle pulse animation on the refresh button
    if (lastUpdatedElement) {
        lastUpdatedElement.style.animation = 'pulse 1.5s infinite';
    }
}

// Update the "last updated" time display
function updateLastUpdatedTime() {
    if (weatherConfig.data?.current?.last_updated) {
        const lastUpdated = new Date(weatherConfig.data.current.last_updated);
        const now = new Date();
        const diffMinutes = Math.floor((now - lastUpdated) / 60000);
        
        let timeText;
        if (diffMinutes < 1) {
            timeText = 'Just now';
        } else if (diffMinutes < 60) {
            timeText = `${diffMinutes} ${diffMinutes === 1 ? 'minute' : 'minutes'} ago`;
        } else {
            const diffHours = Math.floor(diffMinutes / 60);
            timeText = `${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`;
        }
        
        lastUpdatedElement.textContent = `Updated ${timeText}`;
        lastUpdatedElement.title = `Last updated: ${formatDateTime(weatherConfig.data.current.last_updated)}`;
        
        // Remove pulse animation when not loading
        if (loadingElement.style.display !== 'flex') {
            lastUpdatedElement.style.animation = '';
        }
    }
}

// Register Service Worker for offline support
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('ServiceWorker registration successful');
                })
                .catch(err => {
                    console.log('ServiceWorker registration failed: ', err);
                });
        });
    }
}

// Show error message
function showError(message) {
    errorElement.innerHTML = `<p>${message}</p>`;
    loadingElement.style.display = 'none';
    errorElement.style.display = 'flex';
    weatherContent.style.display = 'none';
    
    // Add shake animation
    weatherCard.style.animation = 'shake 0.5s';
    setTimeout(() => {
        weatherCard.style.animation = '';
    }, 500);
}

// Add animation keyframes to the document
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Initialize the app when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);
