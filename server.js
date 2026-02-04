import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
// Optional hardening (uncomment after `npm i helmet express-rate-limit morgan`)
// import helmet from "helmet";
// import rateLimit from "express-rate-limit";
// import morgan from "morgan";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// __dirname for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* =========================
   Helpers
========================= */

// Normalize origins for stable comparison (lowercase, no trailing slash)
const normalizeOrigin = (url) =>
  (url || "")
    .toString()
    .trim()
    .replace(/\/+$/, "")
    .toLowerCase();

// Build allowed origins (prod) with common variants
const buildAllowedOrigins = () => {
  // You can add your new domain(s) for Dua Hearing Foundation here:
  // e.g. https://duahearingfoundation.org and https://www.duahearingfoundation.org
  const front = process.env.FRONTEND_URL;

  const staticList = [
    process.env.FRONTEND_URL,
    front ? front.replace(/\/+$/, "") : null, // trimmed
    front ? `${front.replace(/\/+$/, "")}/` : null, // with slash
    "https://hearingclinicislamabad.com",
    "https://www.hearingclinicislamabad.com",
    "https://hearing-clinic.onrender.com",
  ].filter(Boolean);

  // Normalize and de-duplicate
  const set = new Set(staticList.map(normalizeOrigin));
  return Array.from(set);
};

const isProd = process.env.NODE_ENV === "production";
const allowedOrigins = isProd
  ? buildAllowedOrigins()
  : [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:3000",
      "http://127.0.0.1:3000",
    ].map(normalizeOrigin);

/* =========================
   Middleware
========================= */

// Optional hardening middleware (uncomment after installing)
// app.use(helmet());
// app.use(
//   rateLimit({
//     windowMs: 15 * 60 * 1000,
//     max: 1000,
//     standardHeaders: true,
//     legacyHeaders: false,
//   })
// );
// app.use(morgan(isProd ? "combined" : "dev"));

app.use(express.json({ limit: "1mb" }));

// CORS — ONE authoritative handler (no manual header duplication)
// Allow no-origin requests (curl/mobile). Accept all in dev, strict list in prod.
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const o = normalizeOrigin(origin);
      if (!isProd) return callback(null, true);
      if (allowedOrigins.includes(o)) return callback(null, true);
      console.log("CORS blocked:", origin);
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Let cors handle preflight quickly
app.options("*", cors());

/* =========================
   MongoDB Connection
========================= */

const MONGODB_URI = process.env.MONGODB_URI; // KEEP ONLY IN ENV

if (!MONGODB_URI) {
  console.error(
    "❌ MONGODB_URI is missing. Add it to your .env (never commit credentials)."
  );
  process.exit(1);
}

const connectWithRetry = async () => {
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
      minPoolSize: 5,
      maxIdleTimeMS: 30000,
      connectTimeoutMS: 10000,
    });
    console.log("✅ Connected to MongoDB");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    console.log("⏳ Retrying connection in 5 seconds...");
    setTimeout(connectWithRetry, 5000);
  }
};

connectWithRetry();

/* =========================
   Schemas & Models
========================= */

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true, trim: true, maxlength: 40 },
  message: { type: String, required: true, trim: true, maxlength: 5000 },
  createdAt: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ["new", "contacted", "resolved"],
    default: "new",
  },
});

const Contact = mongoose.model("Contact", contactSchema);

const appointmentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true, trim: true, maxlength: 40 },
  // NOTE: You store date/time as strings; keep for now but add an index below.
  date: { type: String, required: true, trim: true }, // expected: "YYYY-MM-DD"
  time: { type: String, required: true, trim: true }, // e.g. "14:30"
  createdAt: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ["scheduled", "confirmed", "completed", "cancelled"],
    default: "scheduled",
  },
});

// Speeds up searches like findOne({ date, time, status: {$in: ...} })
appointmentSchema.index({ date: 1, time: 1, status: 1 });

const Appointment = mongoose.model("Appointment", appointmentSchema);

const surgerySlotSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  createdBy: { type: String, required: true, trim: true, maxlength: 120 },
  createdAt: { type: Date, default: Date.now },
});

const SurgerySlot = mongoose.model("SurgerySlot", surgerySlotSchema);

console.log("✅ SurgerySlot model loaded:", SurgerySlot ? "Yes" : "No");

/* =========================
   Routes
========================= */

// Health check
app.get("/api/health", (req, res) => {
  res.json({ message: "Hearing Clinic API Server is running!" });
});

// Contact: create
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    if (!name || !email || !phone || !message) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const contact = new Contact({ name, email, phone, message });
    await contact.save();

    res.status(201).json({
      success: true,
      message: "Contact form submitted successfully!",
      data: {
        id: contact._id,
        name: contact.name,
        email: contact.email,
        createdAt: contact.createdAt,
      },
    });
  } catch (error) {
    console.error("Error saving contact:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// Contact: list
app.get("/api/contacts", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, data: contacts });
  } catch (error) {
    console.error("Error fetching contacts:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// Contact: update status
app.patch("/api/contacts/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const contact = await Contact.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!contact) {
      return res
        .status(404)
        .json({ success: false, message: "Contact not found" });
    }

    res.json({
      success: true,
      message: "Contact status updated successfully",
      data: contact,
    });
  } catch (error) {
    console.error("Error updating contact status:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// Appointment: create
app.post("/api/appointments", async (req, res) => {
  try {
    const { name, email, phone, date, time } = req.body;

    if (!name || !email || !phone || !date || !time) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message:
          "Database connection is not available. Please try again later.",
      });
    }

    // Prevent double-booked slots (scheduled/confirmed)
    const existing = await Appointment.findOne({
      date,
      time,
      status: { $in: ["scheduled", "confirmed"] },
    });

    if (existing) {
      return res
        .status(400)
        .json({ success: false, message: "This time slot is already booked" });
    }

    const appointment = new Appointment({ name, email, phone, date, time });
    await appointment.save();

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully!",
      data: {
        id: appointment._id,
        name: appointment.name,
        email: appointment.email,
        date: appointment.date,
        time: appointment.time,
        createdAt: appointment.createdAt,
      },
    });
  } catch (error) {
    console.error("Error booking appointment:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// Appointment: list
app.get("/api/appointments", async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.json({ success: true, data: appointments });
  } catch (error) {
    console.error("Error fetching appointments:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// Appointment: list for date
app.get("/api/appointments/date/:date", async (req, res) => {
  try {
    const { date } = req.params;

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message:
          "Database connection is not available. Please try again later.",
      });
    }

    const appointments = await Appointment.find({
      date,
      status: { $in: ["scheduled", "confirmed"] },
    });

    res.json({ success: true, data: appointments });
  } catch (error) {
    console.error("Error fetching appointments for date:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// Unavailable slots (admin surgery blocks) for a UTC day
app.get("/api/unavailable-slots/date/:date", async (req, res) => {
  try {
    const { date } = req.params;
    // Expected format: YYYY-MM-DD (UTC). If you need local TZ, adjust here.
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message:
          "Database connection is not available. Please try again later.",
      });
    }

    const start = new Date(`${date}T00:00:00.000Z`);
    const end = new Date(`${date}T23:59:59.999Z`);

    const surgerySlots = await SurgerySlot.find({
      startTime: { $gte: start, $lt: end },
    }).sort({ startTime: 1 });

    res.json({ success: true, data: surgerySlots });
  } catch (error) {
    console.error("Error fetching unavailable slots for date:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

/* =========================
   Start Server
========================= */

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`🌐 NODE_ENV: ${process.env.NODE_ENV || "development"}`);
  console.log(`🔗 FRONTEND_URL: ${process.env.FRONTEND_URL || "(not set)"}`);
  console.log("📋 Allowed Origins:", allowedOrigins);
});

// Graceful shutdown (SIGTERM/SIGINT)
const shutdown = async (signal) => {
  try {
    console.log(`\n${signal} received. Closing server...`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (e) {
    console.error("Error during shutdown:", e);
    process.exit(1);
  }
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));