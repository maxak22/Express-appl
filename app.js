const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// Serve HTML files
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "form.html"));
});

app.post("/submit", (req, res) => {
  const { name, email, message } = req.body;

  res.send(`
    <h2>Form Submitted Successfully!</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Message:</strong> ${message}</p>
    <a href="/">Go Back</a>
  `);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
