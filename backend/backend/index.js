
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "HomelyHub backend is running!"
  });
});

app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "HomelyHub test API connected!"
  });
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`HomelyHub backend running at http://localhost:${PORT}`);
});
