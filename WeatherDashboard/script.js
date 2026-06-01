async function getWeather(){

    const city =
    document.getElementById("city").value;

    const weatherDiv =
    document.getElementById("weather");

    try{

        const response = await fetch(
        `https://wttr.in/${city}?format=j1`
        );

        if(!response.ok){
            throw new Error("Weather data not found");
        }

        const data = await response.json();

        weatherDiv.innerHTML = `
        <h2>${city}</h2>

        <p>
        Temperature:
        ${data.current_condition[0].temp_C}°C
        </p>

        <p>
        Humidity:
        ${data.current_condition[0].humidity}%
        </p>

        <p>
        Wind Speed:
        ${data.current_condition[0].windspeedKmph}
        km/h
        </p>
        `;

    }
    catch(error){

        weatherDiv.innerHTML =
        `<p>Error: ${error.message}</p>`;

    }
}