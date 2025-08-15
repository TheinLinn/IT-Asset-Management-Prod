import { type User, type InsertUser, type Asset, type InsertAsset } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAssets(): Promise<Asset[]>;
  getAsset(id: string): Promise<Asset | undefined>;
  createAsset(asset: InsertAsset): Promise<Asset>;
  updateAsset(id: string, asset: Partial<InsertAsset>): Promise<Asset | undefined>;
  deleteAsset(id: string): Promise<boolean>;
  searchAssets(query: string): Promise<Asset[]>;
  getAssetsByStatus(status: string): Promise<Asset[]>;
  getAssetsByType(type: string): Promise<Asset[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private assets: Map<string, Asset>;

  constructor() {
    this.users = new Map();
    this.assets = new Map();
    
    // Initialize with some sample data
    this.initializeData();
  }

  private initializeData() {
    // Add some initial assets for testing
    const sampleAssets: InsertAsset[] = [
      {
        name: "MacBook Pro 16\"",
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

    sampleAssets.forEach(asset => {
      const id = randomUUID();
      const now = new Date();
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

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAssets(): Promise<Asset[]> {
    return Array.from(this.assets.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getAsset(id: string): Promise<Asset | undefined> {
    return this.assets.get(id);
  }

  async createAsset(insertAsset: InsertAsset): Promise<Asset> {
    const id = randomUUID();
    const now = new Date();
    const asset: Asset = {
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

  async updateAsset(id: string, updateData: Partial<InsertAsset>): Promise<Asset | undefined> {
    const existingAsset = this.assets.get(id);
    if (!existingAsset) {
      return undefined;
    }

    const updatedAsset: Asset = {
      ...existingAsset,
      ...updateData,
      updatedAt: new Date()
    };
    
    this.assets.set(id, updatedAsset);
    return updatedAsset;
  }

  async deleteAsset(id: string): Promise<boolean> {
    return this.assets.delete(id);
  }

  async searchAssets(query: string): Promise<Asset[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.assets.values()).filter(asset =>
      asset.name.toLowerCase().includes(lowercaseQuery) ||
      asset.serialNumber.toLowerCase().includes(lowercaseQuery) ||
      asset.model?.toLowerCase().includes(lowercaseQuery) ||
      asset.location.toLowerCase().includes(lowercaseQuery) ||
      asset.assignedTo?.toLowerCase().includes(lowercaseQuery)
    );
  }

  async getAssetsByStatus(status: string): Promise<Asset[]> {
    return Array.from(this.assets.values()).filter(asset => asset.status === status);
  }

  async getAssetsByType(type: string): Promise<Asset[]> {
    return Array.from(this.assets.values()).filter(asset => asset.type === type);
  }
}

export const storage = new MemStorage();
