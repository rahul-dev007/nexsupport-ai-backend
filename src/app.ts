import express from "express";

import cors from "cors";

import cookieParser from "cookie-parser";

import routes from "./app/routes";

import globalErrorHandler
  from "./common/middlewares/globalErrorHandler";



const app = express();


// ==============================
// Middlewares
// ==============================
app.use(cors());

app.use(cookieParser());

app.use(express.json());


// ==============================
// Health Route
// ==============================
app.get("/", (req, res) => {
  res.send("NexSupport-AI Server Running");
});




// ==============================
// API Routes
// ==============================
app.use("/api/v1", routes);


// ==============================
// Global Error Handler
// ==============================
app.use(globalErrorHandler);


export default app;