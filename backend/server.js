require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();

app.use(cors());
app.use(express.json());

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);

// Route Reliability API
app.get("/api/reliability", async (req, res) => {

    const departure = req.query.departure;
    const arrival = req.query.arrival;

    const { data, error } = await supabase
        .from("Flights")
        .select("*")
        .eq("departure_airport", departure)
        .eq("arrival_airport", arrival);

    if (error) {
        return res.status(500).json(error);
    }

    let landed = 0;
    let cancelled = 0;
    let onTime = 0;

    let totalDepartureDelay = 0;
    let totalArrivalDelay = 0;

    let departureCount = 0;
    let arrivalCount = 0;

    for (const flight of data) {

        if (flight.flight_status === "cancelled") {
            cancelled++;
        }

        if (flight.flight_status === "landed") {
            landed++;

            if (flight.departure_delay !== null) {
                totalDepartureDelay += flight.departure_delay;
                departureCount++;
            }

            if (flight.arrival_delay !== null) {
                totalArrivalDelay += flight.arrival_delay;
                arrivalCount++;

                if (flight.arrival_delay < 15) {
                    onTime++;
                }
            }
        }
    }

    res.json({
        departure: departure,
        arrival: arrival,
        totalFlights: data.length,
        landedFlights: landed,
        cancelledFlights: cancelled,

        averageDepartureDelay: departureCount > 0
            ? totalDepartureDelay / departureCount : null,

        averageArrivalDelay: arrivalCount > 0
            ? totalArrivalDelay / arrivalCount : null,

        onTimePercentage: arrivalCount > 0
            ? (onTime / arrivalCount) * 100 : null,

        cancellationPercentage: landed + cancelled > 0
            ? (cancelled / (landed + cancelled)) * 100 : null
    });
});

// Flight Search API
app.get("/api/flights", async (req, res) => {

    const flightNumber = req.query.flight;
    const apiKey = process.env.AVIATIONSTACK_API_KEY;

    if (!flightNumber) {
        return res.status(400).json({
            error: "Please enter a flight number"
        });
    }

    const url = `https://api.aviationstack.com/v1/flights?access_key=${apiKey}&flight_iata=${encodeURIComponent(flightNumber)}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok || data.error) {
            return res.status(500).json({
                error: "Unable to retrieve flight data"
            });
        }

        res.json(data.data);

    } catch (error) {
        res.status(500).json({
            error: "Unable to connect to Aviationstack"
        });
    }
});

// Feedback API
app.post("/api/feedback", async (req, res) => {

    const name = req.body.name;
    const date = req.body.date;
    const message = req.body.message;

    if (!name || !date || !message) {
        return res.status(400).json({
            error: "Please fill out all fields"
        });
    }

    const { data, error } = await supabase
        .from("Feedback")
        .insert({
            name: name,
            date: date,
            message: message
        })
        .select();

    if (error) {
        return res.status(500).json({
            error: "Unable to save feedback"
        });
    }

    res.status(201).json({
        message: "Feedback submitted successfully",
        feedback: data
    });
});

// Export Express app for Vercel
module.exports = app;

// Start local server
if (require.main === module) {
    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
}
