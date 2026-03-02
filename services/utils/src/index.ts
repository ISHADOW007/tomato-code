// Import required dependencies
import express from "express";            // Web framework for building APIs
import dotenv from "dotenv";              // Loads environment variables from .env file
import cloudinary from "cloudinary";      // Cloudinary SDK for media upload
import cors from "cors";                  // Middleware to enable Cross-Origin Resource Sharing

// Import route handlers
import uploadRoutes from "./routes/cloudinary.js";
import paymentRoutes from "./routes/payment.js";

// Import RabbitMQ connection setup
import { connectRabbitMQ } from "./config/rabbitmq.js";

// Load environment variables from .env file into process.env
dotenv.config();

// Establish connection to RabbitMQ when service starts
connectRabbitMQ();

// Create Express application instance
const app = express();

// Enable CORS so frontend (different port/domain) can access backend APIs
app.use(cors());

// Parse incoming JSON requests (limit increased for large image uploads)
app.use(express.json({ limit: "50mb" }));

// Parse URL-encoded data (form submissions)
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Extract Cloudinary credentials from environment variables
const { CLOUD_NAME, CLOUD_API_KEY, CLOUD_SECRET_KEY } = process.env;

// Validate that required Cloudinary credentials exist
if (!CLOUD_NAME || !CLOUD_API_KEY || !CLOUD_SECRET_KEY) {
  throw new Error("Missing Cloudinary environment variables");
}

// Configure Cloudinary with credentials
cloudinary.v2.config({
  cloud_name: CLOUD_NAME,
  api_key: CLOUD_API_KEY,
  api_secret: CLOUD_SECRET_KEY,
});

// Register routes

// Handles image upload related APIs
app.use("/api", uploadRoutes);

// Handles payment-related APIs
app.use("/api/payment", paymentRoutes);

// Define application port (default: 5002 if not specified)
const PORT = process.env.PORT || 5002;

// Start the Express server
app.listen(PORT, () => {
  console.log(`Utils service is running on port ${PORT}`);
});