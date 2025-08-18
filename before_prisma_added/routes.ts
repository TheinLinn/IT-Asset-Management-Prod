import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAssetSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all assets
  app.get("/api/assets", async (req, res) => {
    try {
      const { search, status, type } = req.query;
      
      let assets;
      if (search) {
        assets = await storage.searchAssets(search as string);
      } else if (status) {
        assets = await storage.getAssetsByStatus(status as string);
      } else if (type) {
        assets = await storage.getAssetsByType(type as string);
      } else {
        assets = await storage.getAssets();
      }
      
      res.json(assets);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch assets" });
    }
  });

  // Get asset by ID
  app.get("/api/assets/:id", async (req, res) => {
    try {
      const asset = await storage.getAsset(req.params.id);
      if (!asset) {
        return res.status(404).json({ message: "Asset not found" });
      }
      res.json(asset);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch asset" });
    }
  });

  // Create new asset
  app.post("/api/assets", async (req, res) => {
    try {
      const validatedData = insertAssetSchema.parse(req.body);
      const asset = await storage.createAsset(validatedData);
      res.status(201).json(asset);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create asset" });
    }
  });

  // Update asset
  app.put("/api/assets/:id", async (req, res) => {
    try {
      const validatedData = insertAssetSchema.partial().parse(req.body);
      const asset = await storage.updateAsset(req.params.id, validatedData);
      if (!asset) {
        return res.status(404).json({ message: "Asset not found" });
      }
      res.json(asset);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to update asset" });
    }
  });

  // Delete asset
  app.delete("/api/assets/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteAsset(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Asset not found" });
      }
      res.json({ message: "Asset deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete asset" });
    }
  });

  // Get asset statistics
  app.get("/api/assets/stats/overview", async (req, res) => {
    try {
      const assets = await storage.getAssets();
      const totalAssets = assets.length;
      const activeAssets = assets.filter(a => a.status === "active").length;
      const maintenanceAssets = assets.filter(a => a.status === "maintenance").length;
      const inactiveAssets = assets.filter(a => a.status === "inactive").length;

      res.json({
        totalAssets,
        activeAssets,
        maintenanceAssets,
        inactiveAssets
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch asset statistics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
