// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  users;
  assets;
  constructor() {
    this.users = /* @__PURE__ */ new Map();
    this.assets = /* @__PURE__ */ new Map();
    this.initializeData();
  }
  initializeData() {
    const sampleAssets = [
      {
        name: 'MacBook Pro 16"',
        type: "laptop",
        serialNumber: "LP2023-001",
        model: "Apple M2 Pro",
        location: "IT Department",
        status: "active",
        purchaseDate: "2023-01-15",
        assignedTo: "John Doe",
        notes: "Primary development machine"
      },
      {
        name: "Dell OptiPlex 7090",
        type: "desktop",
        serialNumber: "DT2023-045",
        model: "Intel i7-11700",
        location: "Finance Dept",
        status: "maintenance",
        purchaseDate: "2023-02-20",
        assignedTo: "Jane Smith",
        notes: "Requires RAM upgrade"
      },
      {
        name: "HPE ProLiant DL380",
        type: "server",
        serialNumber: "SV2023-012",
        model: "Gen10 Plus",
        location: "Data Center",
        status: "active",
        purchaseDate: "2023-03-10",
        assignedTo: "",
        notes: "Production web server"
      },
      {
        name: "Cisco Catalyst 9300",
        type: "network",
        serialNumber: "NW2023-008",
        model: "48-Port Switch",
        location: "Network Closet",
        status: "inactive",
        purchaseDate: "2023-04-05",
        assignedTo: "",
        notes: "Backup switch"
      }
    ];
    sampleAssets.forEach((asset) => {
      const id = randomUUID();
      const now = /* @__PURE__ */ new Date();
      this.assets.set(id, {
        ...asset,
        id,
        model: asset.model || null,
        purchaseDate: asset.purchaseDate || null,
        assignedTo: asset.assignedTo || null,
        notes: asset.notes || null,
        createdAt: now,
        updatedAt: now
      });
    });
  }
  async getUser(id) {
    return this.users.get(id);
  }
  async getUserByUsername(username) {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }
  async createUser(insertUser) {
    const id = randomUUID();
    const user = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  async getAssets() {
    return Array.from(this.assets.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }
  async getAsset(id) {
    return this.assets.get(id);
  }
  async createAsset(insertAsset) {
    const id = randomUUID();
    const now = /* @__PURE__ */ new Date();
    const asset = {
      ...insertAsset,
      id,
      model: insertAsset.model || null,
      purchaseDate: insertAsset.purchaseDate || null,
      assignedTo: insertAsset.assignedTo || null,
      notes: insertAsset.notes || null,
      createdAt: now,
      updatedAt: now
    };
    this.assets.set(id, asset);
    return asset;
  }
  async updateAsset(id, updateData) {
    const existingAsset = this.assets.get(id);
    if (!existingAsset) {
      return void 0;
    }
    const updatedAsset = {
      ...existingAsset,
      ...updateData,
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.assets.set(id, updatedAsset);
    return updatedAsset;
  }
  async deleteAsset(id) {
    return this.assets.delete(id);
  }
  async searchAssets(query) {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.assets.values()).filter(
      (asset) => asset.name.toLowerCase().includes(lowercaseQuery) || asset.serialNumber.toLowerCase().includes(lowercaseQuery) || asset.model?.toLowerCase().includes(lowercaseQuery) || asset.location.toLowerCase().includes(lowercaseQuery) || asset.assignedTo?.toLowerCase().includes(lowercaseQuery)
    );
  }
  async getAssetsByStatus(status) {
    return Array.from(this.assets.values()).filter((asset) => asset.status === status);
  }
  async getAssetsByType(type) {
    return Array.from(this.assets.values()).filter((asset) => asset.type === type);
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var assets = pgTable("assets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(),
  serialNumber: text("serial_number").notNull().unique(),
  model: text("model"),
  location: text("location").notNull(),
  status: text("status").notNull(),
  purchaseDate: text("purchase_date"),
  assignedTo: text("assigned_to"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var insertAssetSchema = createInsertSchema(assets).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});
var users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull()
});
var insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true
});

// server/routes.ts
import { z } from "zod";
async function registerRoutes(app2) {
  app2.get("/api/assets", async (req, res) => {
    try {
      const { search, status, type } = req.query;
      let assets2;
      if (search) {
        assets2 = await storage.searchAssets(search);
      } else if (status) {
        assets2 = await storage.getAssetsByStatus(status);
      } else if (type) {
        assets2 = await storage.getAssetsByType(type);
      } else {
        assets2 = await storage.getAssets();
      }
      res.json(assets2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch assets" });
    }
  });
  app2.get("/api/assets/:id", async (req, res) => {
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
  app2.post("/api/assets", async (req, res) => {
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
  app2.put("/api/assets/:id", async (req, res) => {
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
  app2.delete("/api/assets/:id", async (req, res) => {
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
  app2.get("/api/assets/stats/overview", async (req, res) => {
    try {
      const assets2 = await storage.getAssets();
      const totalAssets = assets2.length;
      const activeAssets = assets2.filter((a) => a.status === "active").length;
      const maintenanceAssets = assets2.filter((a) => a.status === "maintenance").length;
      const inactiveAssets = assets2.filter((a) => a.status === "inactive").length;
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
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen(port, "0.0.0.0", () => {
    console.log(`Serving on port ${port}`);
  });
})();
