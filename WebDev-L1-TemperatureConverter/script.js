/* =========================================
   TEMP/CORE — TEMPERATURE CONVERTER
   PHASE 3: JAVASCRIPT ENGINE
========================================= */

// 1. SELECT HTML ELEMENTS

const temperatureInput = document.getElementById("temperature");
const inputUnit = document.getElementById("input-unit");

const convertButton = document.getElementById("convert-btn");
const resetButton = document.getElementById("reset-btn");

const errorMessage = document.getElementById("error-message");

const celsiusResult = document.getElementById("celsius-result");
const fahrenheitResult = document.getElementById("fahrenheit-result");
const kelvinResult = document.getElementById("kelvin-result");

const resultCards = document.querySelectorAll(".result-card");


// 2. CONVERT TEMPERATURE INTO CELSIUS

function convertToCelsius(value, unit) {
    if (unit === "fahrenheit") return (value - 32) * 5 / 9;
    if (unit === "kelvin") return value - 273.15;
    return value;
}


// 3. CALCULATE ALL TEMPERATURE SCALES

function calculateTemperatures(celsius) {
    return {
        celsius: celsius,
        fahrenheit: (celsius * 9 / 5) + 32,
        kelvin: celsius + 273.15
    };
}


// 4. DISPLAY RESULTS

// Two decimals, without showing "-0.00"
function formatValue(number) {
    return (Math.abs(number) < 0.005 ? 0 : number).toFixed(2);
}

function displayResults(results) {
    celsiusResult.textContent = formatValue(results.celsius) + " °C";
    fahrenheitResult.textContent = formatValue(results.fahrenheit) + " °F";
    kelvinResult.textContent = formatValue(results.kelvin) + " K";

    // Animate result cards
    resultCards.forEach((card, index) => {
        card.style.transition = "none"; // hide instantly, every time
        card.style.opacity = "0";
        card.style.transform = "translateY(10px)";

        setTimeout(() => {
            card.style.transition = "all 0.4s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 120);
    });
}

// Add a visual highlight whenever results update
function highlightResults() {
    resultCards.forEach(card => {
        card.classList.remove("updated");
        void card.offsetWidth; // restart the CSS animation
        card.classList.add("updated");
    });
}

function clearResults() {
    celsiusResult.textContent = "--.--";
    fahrenheitResult.textContent = "--.--";
    kelvinResult.textContent = "--.--";
}

// Show an error and remove old results
function showError(message) {
    errorMessage.textContent = "ERROR: " + message;
    clearResults();
}


// 5. MAIN CONVERSION FUNCTION

function convertTemperature() {
    // A number box reports "" for text like "-" or "5-5", so check this first
    if (temperatureInput.validity.badInput) {
        showError("ENTER A VALID NUMBER.");
        return;
    }

    if (temperatureInput.value.trim() === "") {
        showError("PLEASE ENTER A TEMPERATURE.");
        return;
    }

    const value = Number(temperatureInput.value);

    if (!Number.isFinite(value)) {
        showError("ENTER A VALID NUMBER.");
        return;
    }

    const celsius = convertToCelsius(value, inputUnit.value);

    // Check absolute zero
    if (celsius < -273.15 - 1e-9) {
        showError("TEMPERATURE CANNOT BE BELOW ABSOLUTE ZERO.");
        return;
    }

    errorMessage.textContent = "";
    displayResults(calculateTemperatures(celsius));
    highlightResults();
}


// 6. RESET FUNCTION

function resetConverter() {
    temperatureInput.value = "";
    inputUnit.value = "celsius";
    errorMessage.textContent = "";
    clearResults();

    resultCards.forEach(card => {
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
    });

    temperatureInput.focus({ preventScroll: true });
}


// 7. BUTTON EVENTS

convertButton.addEventListener("click", convertTemperature);
resetButton.addEventListener("click", resetConverter);


// 8. ENTER KEY SUPPORT

temperatureInput.addEventListener("keydown", event => {
    if (event.key === "Enter") convertTemperature();
});


// 9. CLEAR ERROR WHEN USER CHANGES INPUT

temperatureInput.addEventListener("input", () => {
    errorMessage.textContent = "";
});

inputUnit.addEventListener("change", () => {
    errorMessage.textContent = "";
});


// 10. INITIAL SYSTEM MESSAGE

console.log("TEMP/CORE SYSTEM INITIALIZED.");
console.log("Temperature conversion engine is ready.");


// =====================================
// 3D SCROLL ANIMATION ENGINE
// =====================================

const threeDTargets = document.querySelectorAll(
    ".input-panel, .results-panel, .about-card"
);

const threeDObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show-3d");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

threeDTargets.forEach(element => threeDObserver.observe(element));