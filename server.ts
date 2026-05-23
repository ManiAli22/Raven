import express from "express";
import path from "path";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { createServer as createViteServer } from "vite";
import contactRouter from "./server/routes/contact.js";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 5000;

  app.use(express.json());

  // Graceful MongoDB connection
  const mongoUri = process.env.MONGODB_URI;
  if (mongoUri) {
    console.log(`Attempting to connect to MongoDB at: ${mongoUri}`);
    mongoose
      .connect(mongoUri)
      .then(() => {
        console.log("MongoDB connection succeeded.");
      })
      .catch((err: any) => {
        console.warn("MongoDB failed to connect. Running in local JSON storage mode.", err.message);
      });
  } else {
    console.log("No MONGODB_URI detected. submissions fallback to local contact_submissions.json is ready.");
  }

  // REST API routes
  app.use("/api/contact", contactRouter);

  // Static serving & Vite middlewares
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware loaded.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static assets from:", distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`RAVEN Studio server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Critical server startup error:", err);
});
