async function getReliability(event) {
    event.preventDefault();

    const departure = document.getElementById("departure").value.trim().toUpperCase();
    const arrival = document.getElementById("arrival").value.trim().toUpperCase();

    const response = await fetch(
        `http://localhost:3000/api/reliability?departure=${departure}&arrival=${arrival}`
    );

    const data = await response.json();

    if (!response.ok) {
        alert("Unable to retrieve flight data.");
        return;
    }

    document.getElementById("totalFlights").innerText = data.totalFlights;
    document.getElementById("landedFlights").innerText = data.landedFlights;
    document.getElementById("cancelledFlights").innerText = data.cancelledFlights;

    document.getElementById("departureDelay").innerText =
        formatResult(data.averageDepartureDelay, " min");

    document.getElementById("arrivalDelay").innerText =
        formatResult(data.averageArrivalDelay, " min");

    document.getElementById("onTime").innerText =
        formatResult(data.onTimePercentage, "%");

    document.getElementById("cancellation").innerText =
        formatResult(data.cancellationPercentage, "%");
}

function formatResult(value, unit) {
    if (value === null) {
        return "N/A";
    }

    return value.toFixed(2) + unit;
}

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("reliability-form")
        .addEventListener("submit", getReliability);
});
