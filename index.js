const express = require("express");
const axios = require("axios");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello Open Source Lab");
});

// JSON Route
app.get("/api/info", (req, res) => {
  res.json({
    name: "NPM Lab",
    subject: "Open Source Technology",
    semester: "BE 6th Sem"
  });
});

// Axios Demo Route
app.get("/api/user", (req, res) => {
  res.json({
    id: 1,
    name: "Rutvi Patel",
    email: "rutvi001@email.com",
    subject: "Open Source Technology",
    college: "Marwadi University",
    semester: "CE 6th Sem"
  });
});

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});