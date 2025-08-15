import type { Express } from "express";
import { createServer, type Server } from "http";
import { PrismaClient, AssetStatus } from "./generated/prisma";
import { insertAssetSchema } from "@shared/schema";
import { z } from "zod";

const prisma = new PrismaClient();

export async function registerRoutes(app: Express): Promise<Server> {
  /** =======================
   * Get All Assets
   * ======================== */
  app.get("/api/assets", async (req, res) => {
    try {
      const { search, status, type } = req.query;

      const where: Record<string, any> = {};

      if (search) {
        where.OR = [
          { name: { contains: search as string, mode: "insensitive" } },
          { description: { contains: search as string, mode: "insensitive" } },
          { serialNumber: { contains: search as string, mode: "insensitive" } }
        ];
      }

      if (status) {
        where.status = status as AssetStatus;
      }

      if (type) {
        where.type = type as string;
      }

      const assets = await prisma.asset.findMany({ where });
      res.json(assets);
    } catch (error) {
      console.error("Error fetching assets:", error);
      res.status(500).json({ message: "Failed to fetch assets" });
    }
  });

  /** =======================
   * Get Asset by ID
   * ======================== */
  app.get("/api/assets/:id", async (req, res) => {
    try {
      const assetId = Number(req.params.id);
      const asset = await prisma.asset.findUnique({ where: { id: assetId } });

      if (!asset) {
        return res.status(404).json({ message: "Asset not found" });
      }

      res.json(asset);
    } catch (error) {
      console.error("Error fetching asset:", error);
      res.status(500).json({ message: "Failed to fetch asset" });
    }
  });

  /** =======================
   * Create Asset
   * ======================== */
  app.post("/api/assets", async (req, res) => {
    try {
      const validatedData = insertAssetSchema.parse(req.body);
      const newAsset = await prisma.asset.create({ data: validatedData });
      res.status(201).json(newAsset);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.errors
        });
      }
      console.error("Error creating asset:", error);
      res.status(500).json({ message: "Failed to create asset" });
    }
  });

  /** =======================
   * Update Asset
   * ======================== */
  app.put("/api/assets/:id", async (req, res) => {
    try {
      const assetId = Number(req.params.id);
      const validatedData = insertAssetSchema.partial().parse(req.body);

      const updatedAsset = await prisma.asset.update({
        where: { id: assetId },
        data: validatedData
      });

      res.json(updatedAsset);
    } catch (error: any) {
      if (error.code === "P2025") {
        return res.status(404).json({ message: "Asset not found" });
      }
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.errors
        });
      }
      console.error("Error updating asset:", error);
      res.status(500).json({ message: "Failed to update asset" });
    }
  });

  /** =======================
   * Delete Asset
   * ======================== */
  app.delete("/api/assets/:id", async (req, res) => {
    try {
      const assetId = Number(req.params.id);
      await prisma.asset.delete({ where: { id: assetId } });
      res.json({ message: "Asset deleted successfully" });
    } catch (error: any) {
      if (error.code === "P2025") {
        return res.status(404).json({ message: "Asset not found" });
      }
      console.error("Error deleting asset:", error);
      res.status(500).json({ message: "Failed to delete asset" });
    }
  });

  /** =======================
   * Asset Statistics
   * ======================== */
  app.get("/api/assets/stats/overview", async (_req, res) => {
    try {
      const [totalAssets, activeAssets, maintenanceAssets, inactiveAssets] =
        await Promise.all([
          prisma.asset.count(),
          prisma.asset.count({ where: { status: AssetStatus.ACTIVE } }),
          prisma.asset.count({ where: { status: AssetStatus.MAINTENANCE } }),
          prisma.asset.count({ where: { status: AssetStatus.INACTIVE } })
        ]);

      res.json({
        totalAssets,
        activeAssets,
        maintenanceAssets,
        inactiveAssets
      });
    } catch (error) {
      console.error("Error fetching statistics:", error);
      res.status(500).json({ message: "Failed to fetch asset statistics" });
    }
  });

  // Create and return HTTP server
  const httpServer = createServer(app);
  return httpServer;
}

