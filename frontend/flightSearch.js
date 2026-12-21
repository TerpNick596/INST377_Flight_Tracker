async function getFlight(event) {
    event.preventDefault();

    const flightNumber = document.getElementById("flightNumber")
        .value.trim().toUpperCase();

    const response = await fetch(
        `http://localhost:3000/api/flights?flight=${encodeURIComponent(flightNumber)}`
    );

    const data = await response.json();

    const results = document.getElementById("flightResults");

    results.innerHTML = "";

    if (!response.ok) {
        results.innerText = "Unable to retrieve flight data.";
        return;
    }

    if (data.length === 0) {
        results.innerText = "No flights found.";
        return;
    }

    for (const flight of data) {
        const flightInfo = document.createElement("div");

        flightInfo.innerText = `
            Flight: ${flight.flight.iata}
            Airline: ${flight.airline.name}
            Date: ${flight.flight_date}
            Status: ${flight.flight_status}
            Departure: ${flight.departure.airport}
            Arrival: ${flight.arrival.airport}
            Departure Delay: ${flight.departure.delay ?? "N/A"}
            Arrival Delay: ${flight.arrival.delay ?? "N/A"}
            Departure Gate: ${flight.departure.gate ?? "N/A"}
            Arrival Gate: ${flight.arrival.gate ?? "N/A"}
        `;

        results.appendChild(flightInfo);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("flight-form")
        .addEventListener("submit", getFlight);
});
