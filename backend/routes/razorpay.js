import express from "express";
import { createOrder, verifyPayment, getPaymentStatus } from "../controllers/razorpayController.js";

const router = express.Router();

// Razorpay routes initialized

// Test route to verify endpoint is accessible
router.get("/test", (req, res) => {
  // GET /api/razorpay/test route hit
  res.json({ 
    success: true,
    message: "Razorpay routes are working!", 
    timestamp: new Date().toISOString(),
    endpoints: {
      test: "GET /api/razorpay/test",
      createOrder: "POST /api/razorpay/order",
      verifyPayment: "POST /api/razorpay/verify",
      getStatus: "GET /api/razorpay/status/:orderId"
    }
  });
});

// Create payment order
router.post("/order", createOrder);

// Verify payment
router.post("/verify", verifyPayment);

// Get payment status
router.get("/status/:orderId", getPaymentStatus);

// Razorpay routes configured successfully

export default router;
