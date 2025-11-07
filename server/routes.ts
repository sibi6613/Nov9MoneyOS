import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWaitlistEntrySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Waitlist signup endpoint
  app.post("/api/waitlist", async (req, res) => {
    try {
      const result = insertWaitlistEntrySchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid email address",
          details: result.error.issues 
        });
      }

      const { email } = result.data;

      // Check if email already exists
      const existingEntry = await storage.getWaitlistEntryByEmail(email);
      if (existingEntry) {
        return res.status(409).json({ 
          error: "This email is already on the waitlist" 
        });
      }

      const entry = await storage.createWaitlistEntry({ email });
      
      res.status(201).json({ 
        success: true,
        message: "Successfully added to waitlist",
        entry: { id: entry.id, email: entry.email }
      });
    } catch (error) {
      console.error("Waitlist signup error:", error);
      res.status(500).json({ 
        error: "Failed to join waitlist. Please try again." 
      });
    }
  });

  // Get all waitlist entries (for future admin dashboard)
  app.get("/api/waitlist", async (req, res) => {
    try {
      const entries = await storage.getAllWaitlistEntries();
      res.json({ entries, count: entries.length });
    } catch (error) {
      console.error("Failed to fetch waitlist entries:", error);
      res.status(500).json({ error: "Failed to fetch waitlist entries" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
