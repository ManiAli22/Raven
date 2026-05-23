import { Router, Request, Response } from "express";
import fs from "fs";
import path from "path";
import Contact from "../models/Contact.js";

const router = Router();
const SUBMISSIONS_FILE = path.join(process.cwd(), "contact_submissions.json");

// Define custom schema interfaces for fallback storage
interface LocalSubmission {
  name: string;
  email: string;
  message: string;
  contactMethod: string;
  createdAt: string;
}

router.post("/", async (req: Request, res: Response) => {
  try {
    const { name, email, message, contactMethod } = req.body;

    // Direct, strict validations
    if (!name || typeof name !== "string" || name.trim() === "") {
      res.status(400).json({ success: false, error: "Name is required." });
      return;
    }

    if (!email || typeof email !== "string" || !email.includes("@")) {
      res.status(400).json({ success: false, error: "A valid email is required." });
      return;
    }

    if (!message || typeof message !== "string" || message.trim() === "") {
      res.status(400).json({ success: false, error: "Message is required." });
      return;
    }

    const payload = {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      contactMethod: contactMethod || "direct",
      createdAt: new Date(),
    };

    let savedToMongo = false;
    let fallbackSaved = false;

    // Check if MongoDB is connected (ready state 1)
    const mongoose = (await import("mongoose")).default;
    if (mongoose.connection.readyState === 1) {
      try {
        const newContact = new Contact(payload);
        await newContact.save();
        savedToMongo = true;
      } catch (mongoError) {
        console.error("Failed to save to MongoDB, reverting to local backup:", mongoError);
      }
    }

    // Always log or save locally if mongo was unavailable, to guarantee local review
    if (!savedToMongo) {
      try {
        let currentSubmissions: LocalSubmission[] = [];
        if (fs.existsSync(SUBMISSIONS_FILE)) {
          const fileData = fs.readFileSync(SUBMISSIONS_FILE, "utf-8");
          currentSubmissions = JSON.parse(fileData);
        }
        currentSubmissions.push({
          ...payload,
          createdAt: payload.createdAt.toISOString(),
        });
        fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(currentSubmissions, null, 2));
        fallbackSaved = true;
      } catch (fsError) {
        console.error("Local filesystem write failed:", fsError);
      }
    }

    res.status(201).json({
      success: true,
      message: savedToMongo
        ? "Submission saved to MongoDB database."
        : fallbackSaved
          ? "Submission saved to local backup (MongoDB was offline)."
          : "Submission received.",
      data: payload,
    });
  } catch (error) {
    console.error("Contact API Error:", error);
    res.status(500).json({ success: false, error: "Internal Server Error." });
  }
});

// GET route to let the user inspect local form data inside the app sandbox
router.get("/submissions", (req: Request, res: Response) => {
  try {
    if (fs.existsSync(SUBMISSIONS_FILE)) {
      const submissions = JSON.parse(fs.readFileSync(SUBMISSIONS_FILE, "utf-8"));
      res.json({ success: true, count: submissions.length, data: submissions });
    } else {
      res.json({ success: true, count: 0, data: [] });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to read submissions." });
  }
});

export default router;
