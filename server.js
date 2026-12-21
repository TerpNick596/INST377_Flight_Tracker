const express = require("express");
const path = require("path");

const app = require("./backend/server");

app.use(express.static(path.join(__dirname, "frontend")));

module.exports = app;
