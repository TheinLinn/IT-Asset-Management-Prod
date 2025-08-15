import { PrismaClient } from '../generated/prisma';  // Adjust path if needed
import { Router } from 'express';
import { registerRoutes } from "./routes";

const server = await registerRoutes(app);
const prisma = new PrismaClient();
const router = Router();

router.get('/api/assets', async (_req, res) => {
  try {
    const assets = await prisma.asset.findMany();
    res.json(assets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch assets' });
  }
});

export const registerRoutes = async (app) => {
  app.use(router);

  // You may already have other routes here, keep them as well

  return app; // Your current index.ts awaits this and uses it as server
};

