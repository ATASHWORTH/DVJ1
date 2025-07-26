import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertJournalEntrySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all journal entries
  app.get("/api/journal-entries", async (req, res) => {
    try {
      const entries = await storage.getAllJournalEntries();
      res.json(entries);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch journal entries" });
    }
  });

  // Get journal entry by date
  app.get("/api/journal-entries/:date", async (req, res) => {
    try {
      const entry = await storage.getJournalEntry(req.params.date);
      if (!entry) {
        return res.status(404).json({ message: "Journal entry not found" });
      }
      res.json(entry);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch journal entry" });
    }
  });

  // Create or update journal entry
  app.post("/api/journal-entries", async (req, res) => {
    try {
      const validatedData = insertJournalEntrySchema.parse(req.body);
      
      // Check if entry already exists for this date
      const existing = await storage.getJournalEntry(validatedData.date);
      
      let entry;
      if (existing) {
        entry = await storage.updateJournalEntry(validatedData.date, validatedData);
      } else {
        entry = await storage.createJournalEntry(validatedData);
      }
      
      res.json(entry);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Failed to save journal entry" });
      }
    }
  });

  // Update journal entry
  app.patch("/api/journal-entries/:date", async (req, res) => {
    try {
      const validatedData = insertJournalEntrySchema.partial().parse(req.body);
      const entry = await storage.updateJournalEntry(req.params.date, validatedData);
      
      if (!entry) {
        return res.status(404).json({ message: "Journal entry not found" });
      }
      
      res.json(entry);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Failed to update journal entry" });
      }
    }
  });

  // Delete journal entry
  app.delete("/api/journal-entries/:date", async (req, res) => {
    try {
      const deleted = await storage.deleteJournalEntry(req.params.date);
      if (!deleted) {
        return res.status(404).json({ message: "Journal entry not found" });
      }
      res.json({ message: "Journal entry deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete journal entry" });
    }
  });

  // Search journal entries
  app.get("/api/journal-entries/search/:query", async (req, res) => {
    try {
      const { query } = req.params;
      const { virtue } = req.query;
      const entries = await storage.searchJournalEntries(query, virtue as string);
      res.json(entries);
    } catch (error) {
      res.status(500).json({ message: "Failed to search journal entries" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
