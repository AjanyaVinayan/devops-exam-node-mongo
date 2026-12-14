const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("DevOps Exam Node.js Application is Running!");
});

app.get("/health", (req, res) => {
    res.json({ status: "OK", message: "Application is healthy" });
});

const PORT = 3000;

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/devopsdb")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log("MongoDB connection pending:", err.message));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;