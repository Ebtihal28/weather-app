const APIKey = 'a7f941cf2d3d8bcdb3a5a49e70727fdf'; // Replace with your API key
const searchButton = document.querySelector('.search-box button');
const weatherBox = document.querySelector('.weather-box');
const weatherDetails = document.querySelector('.weather-details');
const errorMessage = document.querySelector('.not-found');
const container = document.querySelector('.container');

searchButton.addEventListener('click', () => {
    const city = document.querySelector('.search-box input').value.trim();

    if (city === '') {
        alert('Please enter a city name.');
        return;
    }

    fetchWeather(city);
});

async function fetchWeather(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${APIKey}`);
        const data = await response.json();

        if (data.cod === '404') {
            showError();
            return;
        }

        updateWeatherUI(data);
    } catch (error) {
        console.error('Error fetching weather:', error);
        showError();
    }
}

// Function to display an error message
function showError() {
    container.style.height = '400px';
    weatherBox.style.display = 'none';
    weatherDetails.style.display = 'none';
    errorMessage.style.display = 'block';
    errorMessage.classList.add('fadeIn');
}

// Function to update UI with weather data
function updateWeatherUI(data) {
    errorMessage.style.display = 'none';
    errorMessage.classList.remove('fadeIn');

    const image = document.querySelector('.weather-box img');
    const temperature = document.querySelector('.weather-box .temperature');
    const description = document.querySelector('.weather-box .description');
    const humidity = document.querySelector('.weather-details .humidity span');
    const wind = document.querySelector('.weather-details .wind span');

    // Weather condition images
    const weatherIcons = {
        'Clear': 'images/clear.png',
        'Rain': 'images/rain.png',
        'Snow': 'images/snow.png',
        'Clouds': 'images/cloud.png',
        'Haze': 'images/mist.png',
        'Mist': 'images/mist.png',
        'Thunderstorm': 'images/thunderstorm.png'
    };

    image.src = weatherIcons[data.weather[0].main] || 'images/default.png';

    // Update text content
    temperature.innerHTML = `${Math.round(data.main.temp)}<span>°C</span>`;
    description.innerHTML = data.weather[0].description;
    humidity.innerHTML = `${data.main.humidity}%`;
    wind.innerHTML = `${Math.round(data.wind.speed)} Km/h`;

    // Show weather details
    weatherBox.style.display = 'block';
    weatherDetails.style.display = 'flex';
    weatherBox.classList.add('fadeIn');
    weatherDetails.classList.add('fadeIn');
    container.style.height = '590px';
}
