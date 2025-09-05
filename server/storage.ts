import { 
  type User, 
  type InsertUser, 
  type CropListing, 
  type InsertCropListing,
  type DiseaseAnalysis,
  type InsertDiseaseAnalysis,
  type PriceAlert,
  type InsertPriceAlert
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByFirebaseUid(firebaseUid: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Crop listing operations
  getCropListings(filters?: { category?: string; location?: string; search?: string }): Promise<CropListing[]>;
  getCropListing(id: string): Promise<CropListing | undefined>;
  createCropListing(listing: InsertCropListing): Promise<CropListing>;
  updateCropListing(id: string, updates: Partial<CropListing>): Promise<CropListing | undefined>;
  deleteCropListing(id: string): Promise<boolean>;
  
  // Disease analysis operations
  getDiseaseAnalyses(userId: string): Promise<DiseaseAnalysis[]>;
  createDiseaseAnalysis(analysis: InsertDiseaseAnalysis): Promise<DiseaseAnalysis>;
  
  // Price alert operations
  getPriceAlerts(userId: string): Promise<PriceAlert[]>;
  createPriceAlert(alert: InsertPriceAlert): Promise<PriceAlert>;
  deletePriceAlert(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private cropListings: Map<string, CropListing>;
  private diseaseAnalyses: Map<string, DiseaseAnalysis>;
  private priceAlerts: Map<string, PriceAlert>;

  constructor() {
    this.users = new Map();
    this.cropListings = new Map();
    this.diseaseAnalyses = new Map();
    this.priceAlerts = new Map();
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async getUserByFirebaseUid(firebaseUid: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.firebaseUid === firebaseUid);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  // Crop listing operations
  async getCropListings(filters?: { category?: string; location?: string; search?: string }): Promise<CropListing[]> {
    let listings = Array.from(this.cropListings.values());
    
    if (filters?.category) {
      listings = listings.filter(listing => 
        listing.category.toLowerCase() === filters.category?.toLowerCase()
      );
    }
    
    if (filters?.location) {
      listings = listings.filter(listing => 
        listing.location.toLowerCase().includes(filters.location?.toLowerCase() || '')
      );
    }
    
    if (filters?.search) {
      listings = listings.filter(listing => 
        listing.cropName.toLowerCase().includes(filters.search?.toLowerCase() || '') ||
        listing.description?.toLowerCase().includes(filters.search?.toLowerCase() || '')
      );
    }
    
    return listings.sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getCropListing(id: string): Promise<CropListing | undefined> {
    return this.cropListings.get(id);
  }

  async createCropListing(insertListing: InsertCropListing): Promise<CropListing> {
    const id = randomUUID();
    const listing: CropListing = { 
      ...insertListing, 
      id,
      isAvailable: true,
      createdAt: new Date()
    };
    this.cropListings.set(id, listing);
    return listing;
  }

  async updateCropListing(id: string, updates: Partial<CropListing>): Promise<CropListing | undefined> {
    const listing = this.cropListings.get(id);
    if (!listing) return undefined;
    
    const updatedListing = { ...listing, ...updates };
    this.cropListings.set(id, updatedListing);
    return updatedListing;
  }

  async deleteCropListing(id: string): Promise<boolean> {
    return this.cropListings.delete(id);
  }

  // Disease analysis operations
  async getDiseaseAnalyses(userId: string): Promise<DiseaseAnalysis[]> {
    return Array.from(this.diseaseAnalyses.values())
      .filter(analysis => analysis.userId === userId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createDiseaseAnalysis(insertAnalysis: InsertDiseaseAnalysis): Promise<DiseaseAnalysis> {
    const id = randomUUID();
    const analysis: DiseaseAnalysis = { 
      ...insertAnalysis, 
      id,
      createdAt: new Date()
    };
    this.diseaseAnalyses.set(id, analysis);
    return analysis;
  }

  // Price alert operations
  async getPriceAlerts(userId: string): Promise<PriceAlert[]> {
    return Array.from(this.priceAlerts.values())
      .filter(alert => alert.userId === userId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createPriceAlert(insertAlert: InsertPriceAlert): Promise<PriceAlert> {
    const id = randomUUID();
    const alert: PriceAlert = { 
      ...insertAlert, 
      id,
      isActive: true,
      createdAt: new Date()
    };
    this.priceAlerts.set(id, alert);
    return alert;
  }

  async deletePriceAlert(id: string): Promise<boolean> {
    return this.priceAlerts.delete(id);
  }
}

export const storage = new MemStorage();
