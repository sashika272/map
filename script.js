async function getWeather() {

    const city = document.getElementById("city").value;

    if(city === ""){
        document.getElementById("weather-result").innerHTML =
        "Please enter a city name";
        return;
    }

    try {

        // Get city coordinates
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData = await geoResponse.json();

        if(!geoData.results){
            throw new Error("City not found");
        }

        const lat = geoData.results[0].latitude;
        const lon = geoData.results[0].longitude;

        // Get weather
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m`
        );

        const weatherData = await weatherResponse.json();

        document.getElementById("weather-result").innerHTML = `
            <h2>${city}</h2>
            <p>Temperature: ${weatherData.current.temperature_2m} °C</p>
            <p>Wind Speed: ${weatherData.current.wind_speed_10m} km/h</p>
        `;

    } catch(error) {

        document.getElementById("weather-result").innerHTML =
        error.message;
    }
}