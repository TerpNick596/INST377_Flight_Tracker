# INST377_Flight_Tracker
## About 
FlightTrack is a web application designed to help travelers check real-time flight information and explore the reliability of different routes.
Air travelers may find it hard to find reliable route information in the same place as flight statuses. Airlines could benefit from this by using it to pinpoint weaknesses in their system and improving them.
Our goal is to make air travel more predictable and less stressful by combining current flight data with historical analysis.
With this file you can:
- Access a page to search up flight information
- View route reliability between two destinations
- Type in feedback and information using a "Help" page.

To access the full sight, use this link: https://flighttracker-iyjn-doxxbq5px-flight-track2.vercel.app/

## Flight Developer Manual
[Click here to view the Developer Manual](#developer-manual)

## Targeted Browsers
FlightTrack is designed for modern desktop and mobile web browsers. The intended target browsers include:
- Google Chrome
- Firefox
- Safari
- Microsoft Edge

## Page Segments
Our Home page gives a basic description of the function of our site. Users will have two options: checking a real-time flight status or exploring historical route reliability. There is also a contact form where users can type in a name and an email.
<br>
<br>
Our About Me page gives a paragraph of information designed to enhance the user's understanding of our website.
<br>
<br>
The Flight Search tool allows users to enter an airline flight number and retrieve information such as airline, flight date, departure and arrival airports etc. 
This information is retrieved using the Aviationstack API, and has the capability to automatically update itself based on future flights.
<br>
<br>
The Route Reliability Finder allows users to compare historical flight performance between two airports. Users enter departure and arrival airport codes to view statistics such as total flights, the average departure and arrival delays, and cancellation percentages. This information is stored and retrieved through a Supabase database.
<br>
<br>
The application also includes a feedback form where users can submit comments or questions, which are saved to the Supabase database.
<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>

# Developer Manual
## Overview
FlightTrack's frontend uses HTML, CSS, and JavaScript files, and the backend uses Node.js and Express to connect to the API and Supabase tables.

The application uses two external services:
- Aviationstack API: Provides flight information for the Flight Search feature.
- Supabase: Stores historical flight records and submitted user feedback.

# Installation
Before installing FlightTrack, the following should also be installed:
- Node.js
- npm (included with Node.js)
- Git
- A code editor
- A Supabase account: https://supabase.com
- An Aviationstack API account: https://aviationstack.com

After everything is installed, clone this GitHub repository and navigate to the project directory.

Within the terminal of the project folder, type in the command:
- ```npm install```

In order to connect FlightTrack to the API and Supabase:
- Create a file name .env, and make sure it is in the same project directory from earlier
- Create three variables: One for your SUPABASE Url, another for its secret key, and one containing the Aviation API key
- Place your designated URL, and acquired keys in their respective spots

The final result should look similar to:
## - SUPABASE_URL= url_name
## - SUPABASE_SECRET_KEY= secret_key
## - AVIATIONSTACK_API_KEY= api_key

# Running the Application
In order to run FlightTrack, both ends must run locally.

## Backend
Open a terminal in the project directory and run the follow command:
- ```node server.js```

If everything is configured correctly, the terminal should display:
"Server running on port 3000"

Keep this terminal running while using the application.

## Frontend
For those using Visual Studio Code, use the Live Server Extension capabilities.

For those using Python, use the command:
- ```python3 -m http.server 8000```
