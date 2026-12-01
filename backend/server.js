
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

require("dotenv").config({
  path: path.join(__dirname, ".env")
});

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Property Schema
const propertySchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  pricePerNight: {
    type: Number,
    required: true
  },
  bedrooms: {
    type: Number,
    required: true
  }
}, { timestamps: true });

const Property = mongoose.model("Property", propertySchema);

// Default properties
const defaultProperties = [
  {
    id: "1",
    title: "Cozy City Apartment",
    location: "Noida, Uttar Pradesh",
    pricePerNight: 2500,
    bedrooms: 2
  },
  {
    id: "2",
    title: "Modern Family Home",
    location: "Greater Noida, Uttar Pradesh",
    pricePerNight: 3500,
    bedrooms: 3
  },
  {
    id: "3",
    title: "Peaceful Studio",
    location: "Ghaziabad, Uttar Pradesh",
    pricePerNight: 1800,
    bedrooms: 1
  }
];

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "HomelyHub backend is running successfully!"
  });
});

// Health route
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "HomelyHub API is connected!",
    database: mongoose.connection.readyState === 1
      ? "Connected"
      : "Disconnected"
  });
});

// Get properties from MongoDB
app.get("/api/properties", async (req, res) => {
  try {
    const properties = await Property.find();

    res.json({
      success: true,
      count: properties.length,
      properties
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch properties",
      error: error.message
    });
  }
});

// Connect database and start server
async function startServer() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from backend/.env");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");

    // Insert sample properties only if database is empty
    const count = await Property.countDocuments();

    if (count === 0) {
      await Property.insertMany(defaultProperties);
      console.log("Default properties added successfully!");
    }

    app.listen(PORT, () => {
      console.log(
        `HomelyHub backend running at http://localhost:${PORT}`
      );
    });

  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
}

startServer();
