import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { sendEmail } from "./utils/sendEmail.js";

dotenv.config({ path: "./config.env" }); // make sure config.env is in root folder

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173", // ✅ fixed
    methods: ["POST"],
    credentials: true,
  })
);

// Route
app.post("/send/mail", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Please provide all details",
    });
  }

  try {
    await sendEmail({
      subject: "GYM WEBSITE CONTACT",
      message: `${name} says: ${message}`,
      userEmail: email,
    });

    res.status(200).json({
      success: true,
      message: "Message Sent Successfully.",
    });
  } catch (error) {
    console.error("Email sending error:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Failed to send email",
    });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`✅ Server listening at port ${PORT}`);
});
