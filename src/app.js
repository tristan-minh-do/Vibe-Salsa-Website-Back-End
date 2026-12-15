// SOME PEOPLE SEPARATE APP.JS WITH INDEX.JS

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import logger from "./utils/logger.js"
import morganCustom from "./middlewares/morgan.middleware.js"

// Initialize app
const app = express()
// basic configurations of express
app.use(express.static("public"));
app.use(express.urlencoded({extended:true, limit: "16kb"})); // makes sure it can ready req.body in the form of x-www-urlencoded
app.use(express.json({limit: "16kb"})); // prevents overload of server or crash by putting a size limit on undertsanding sent in JSONs
// cors configuration - CORS is a browser security rule
// Cross-Origin Resource Sharing - Security for Access between frontend and backend
app.use(
    cors({
        origin: (process.env.CORS_ORIGIN || "http://localhost:5173").split(","),
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    }),
);

// OFFICIAL ROUTES

// index route
app.get("/", (req, res) => {
  res.send("Hello from Hitesh and his tea!");
});

export default app;