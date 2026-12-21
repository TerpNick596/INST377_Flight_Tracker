console.log("JavaScript is running!");
require("dotenv").config();
const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);
async function getFlights() {
    const apiKey = process.env.AVIATIONSTACK_API_KEY;

    const url = `https://api.aviationstack.com/v1/flights?access_key=${apiKey}&dep_iata=BWI&arr_iata=DTW`;

    const response = await fetch(url);
    const flightData = await response.json();

    if (!response.ok || flightData.error) {
        console.log("Aviationstack error:", flightData.error || response.status);
        return;
    }

    console.log(flightData.data);
    await saveFlights(flightData.data);
}

getFlights();

async function saveFlights(flights) {
    for (const flight of flights) {
        const { error } = await supabase
            .from("Flights")
            .upsert({
                flight_date: flight.flight_date,
                flight_number: flight.flight?.iata,
                airline: flight.airline?.name,
                departure_airport: flight.departure?.iata,
                arrival_airport: flight.arrival?.iata,
                flight_status: flight.flight_status,
                scheduled_departure: flight.departure?.scheduled,
                actual_departure: flight.departure?.actual,
                departure_delay: flight.departure?.delay,
                arrival_delay: flight.arrival?.delay
            });

        if (error) {
            console.log("Supabase error:", error.message);
        } else {
            console.log("Flight saved!");
        }
    }
}
