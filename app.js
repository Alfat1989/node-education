require("dotenv").config();
const express = require("express");
const cors = require("cors");
const indexRouter = require("./routes/index");
const testRouter = require("./routes/test");
const projectsRouter = require("./routes/projects");
const statusesRouter = require("./routes/statuses");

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
app.use("/test", testRouter);
app.use("/projects", projectsRouter);
app.use("/statuses", statusesRouter);

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ success: false, error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}...`);
});
