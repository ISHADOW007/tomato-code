// Import Node.js built-in crypto module
// Used to generate HMAC hash for signature verification
import crypto from "crypto";

// Function to verify Razorpay payment signature
export const verifyRazorpaySignature = (
  orderId: string,     // Razorpay order ID generated from backend
  paymentId: string,   // Razorpay payment ID received after successful payment
  signature: string    // Signature received from Razorpay to verify authenticity
) => {

  // Step 1: Create the body string in required format
  // Razorpay expects: order_id + "|" + payment_id
  const body = `${orderId}|${paymentId}`;

  // Step 2: Generate HMAC SHA256 signature using your Razorpay secret key
  // RAZORPAY_KEY_SECRET must be stored securely in environment variables
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!) // Create HMAC using secret key
    .update(body)                                           // Add the body string
    .digest("hex");                                         // Convert to hexadecimal format

  // Step 3: Compare generated signature with signature received from Razorpay
  // If both match → payment is authentic
  // If not → payment data may be tampered
  return expectedSignature === signature;
};