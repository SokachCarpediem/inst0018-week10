/**
 * @fileoverview This program is a simple example of how to use the Open-Meteo API
 * to get the current weather forecast for a given location.
 */

// Our classroom coordinates
var latitude = 51.521876;
var longitude = -0.134675;

// Define the Open-Meteo URL endpoint for a daily forecast
var url =
  "https://api.open-meteo.com/v1/forecast?latitude=" +
  latitude +
  "&longitude=" +
  longitude +
  "&daily=temperature_2m_max,temperature_2m_min&timezone=auto";

// Reference the HTML element where the output will go
var outputDiv = document.getElementById("weather-output");

// Converts a date string (e.g., "2024-01-15") to a full day name (e.g., "Monday")
// Returns the weekday name in British English format
function convertCodeToDay(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", { weekday: "long" });
}

// Fetches 7-day weather forecast data from Open-Meteo API and displays it in the HTML
// Handles errors gracefully and shows user-friendly error messages
async function getWeatherData() {
  outputDiv.innerHTML = "<p>Sending request to Open-Meteo API.</p>";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("HTTP error! Status: " + response.status);
    }

    const data = await response.json();
    // To see the data returned by the API, we log it to the console:
    // console.log(data);
    // Open the console in the browser to see the data:
    // Press F12 or right-click and select 'Inspect'
    // Select the "Console" tab
    console.log(data);

    // Open-Meteo returns daily data as arrays
    const dates = data.daily.time;
    const maxTemps = data.daily.temperature_2m_max;
    const minTemps = data.daily.temperature_2m_min;
    const unit = data.daily_units.temperature_2m_max; // °C or °F

    var htmlContent =
      "<h2>7-Day Forecast for the weather outside the classroom</h2>";

    // Loop through the 7 days of forecast data
    for (var i = 0; i < dates.length; i++) {
      const dayName = i === 0 ? "Today" : convertCodeToDay(dates[i]);

      htmlContent +=
        '<div class="day">' +
        "<strong>" +
        dayName +
        "</strong>: " +
        "High: " +
        maxTemps[i].toFixed(1) +
        unit +
        " / " +
        "Low: " +
        minTemps[i].toFixed(1) +
        unit +
        "</div>";
    }

    // Insert the generated content into the HTML
    outputDiv.innerHTML = htmlContent;
  } catch (error) {
    console.error("Fetch error:", error);
    outputDiv.innerHTML =
      '<p style="color: red;">Error: ' +
      error.message +
      "</p><p>Check the console for details.</p>";
  }
}

// Run the asynchronous function
getWeatherData();
