/* const express = require("express");
const appointmentRoutes = require("./routes");
const logger = require("./middleware/logger");
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.js";

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


const app = express();
const PORT = 3000;

app.use(express.json());

app.use(logger);

app.use(appointmentRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
 */

import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";
import appointmentRoutes from "./routes/index.js";

const app = express();
const PORT = 3000;

// middleware
app.use(express.json());

// TEST ROUTE (ÇOK ÖNEMLİ)
app.get("/test", (req, res) => {
  res.send("SERVER ÇALIŞIYOR");
});

// swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// routes
app.use(appointmentRoutes);

// server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

