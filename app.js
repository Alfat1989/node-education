require("dotenv").config();
const express = require("express");
const cors = require("cors");
const indexRouter = require("./routes/index");

const app = express();
app.use(express.json());

const corsOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: corsOrigins.length === 1 ? corsOrigins[0] : corsOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Authorization", "Content-Type"],
  }),
);

app.use("/", indexRouter);

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ success: false, error: err.message });
});

app.listen("5050", () => {
  console.log("Server running in 5050...");
});
