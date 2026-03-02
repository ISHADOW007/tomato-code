// Import express to create routes
import express from "express";

// Import getIO function to access the initialized socket.io instance
import { getIO } from "../socket.js";

// Create a new Express router
const router = express.Router();

// POST route to emit socket events manually
router.post("/emit", (req, res) => {

  // 🔐 Security Check:
  // Only allow internal services (like another microservice)
  // to trigger socket events using a secret internal key
  if (req.headers["x-internal-key"] !== process.env.INTERNAL_SERVICE_KEY) {
    return res.status(403).json({
      message: "Forbidden",
    });
  }

  // Extract event name, room name, and payload from request body
  const { event, room, payload } = req.body;

  // Validate required fields
  if (!event || !room) {
    return res.status(400).json({
      message: "event and room are required",
    });
  }

  // Get the initialized socket.io instance
  const io = getIO();

  // Log for debugging
  console.log(`📶 Emitting event ${event} to room ${room}`);

  // Emit event to a specific room
  // Only users joined to that room will receive it
  io.to(room).emit(event, payload ?? {});

  // Send success response
  return res.json({ sucess: true });
});

// Export router
export default router;











//**What This Route Actually Does

//This is an internal event trigger endpoint.

//It allows another service (like:

//Auth service

//Order service

//Payment service

//) to send real-time updates through Socket.io.










