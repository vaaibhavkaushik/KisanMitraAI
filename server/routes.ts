import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertCropListingSchema, insertDiseaseAnalysisSchema, insertPriceAlertSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // User routes
  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.json(user);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/users/:firebaseUid", async (req, res) => {
    try {
      const user = await storage.getUserByFirebaseUid(req.params.firebaseUid);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Marketplace routes
  app.get("/api/marketplace", async (req, res) => {
    try {
      const { category, location, search } = req.query;
      const listings = await storage.getCropListings({
        category: category as string,
        location: location as string,
        search: search as string,
      });
      res.json(listings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/marketplace", async (req, res) => {
    try {
      const listingData = insertCropListingSchema.parse(req.body);
      const listing = await storage.createCropListing(listingData);
      res.json(listing);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/marketplace/:id", async (req, res) => {
    try {
      const listing = await storage.getCropListing(req.params.id);
      if (!listing) {
        return res.status(404).json({ error: "Listing not found" });
      }
      res.json(listing);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Disease detection routes
  app.post("/api/disease-detection", async (req, res) => {
    try {
      const analysisData = insertDiseaseAnalysisSchema.parse(req.body);
      
      // Mock disease detection logic (replace with actual AI service)
      const mockAnalysis = {
        ...analysisData,
        detectedDisease: "Leaf Spot Disease",
        confidence: 95,
        treatment: [
          {
            title: "Immediate Action",
            description: "Remove affected leaves and dispose of them away from the field"
          },
          {
            title: "Chemical Treatment", 
            description: "Apply copper-based fungicide spray every 7-10 days"
          },
          {
            title: "Organic Treatment",
            description: "Use neem oil solution mixed with water (2-3% concentration)"
          }
        ],
        prevention: [
          "Ensure proper spacing between plants for air circulation",
          "Avoid overhead watering - water at soil level",
          "Apply preventive fungicide spray during monsoon",
          "Remove plant debris regularly from the field"
        ]
      };

      const analysis = await storage.createDiseaseAnalysis(mockAnalysis);
      res.json(analysis);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/disease-detection/:userId", async (req, res) => {
    try {
      const analyses = await storage.getDiseaseAnalyses(req.params.userId);
      res.json(analyses);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Mandi rates routes (mock data)
  app.get("/api/mandi-rates", async (req, res) => {
    try {
      const { state, district, crop } = req.query;
      
      // Mock mandi rates data
      const mockRates = [
        {
          crop: "Wheat",
          mandi: "Ludhiana Mandi",
          state: "Punjab",
          district: "Ludhiana",
          minPrice: 2100,
          maxPrice: 2350,
          avgPrice: 2225,
          trend: 2.5,
          lastUpdated: new Date().toISOString(),
        },
        {
          crop: "Rice",
          mandi: "Amritsar Mandi", 
          state: "Punjab",
          district: "Amritsar",
          minPrice: 1800,
          maxPrice: 2000,
          avgPrice: 1900,
          trend: -1.2,
          lastUpdated: new Date().toISOString(),
        },
        {
          crop: "Cotton",
          mandi: "Jalandhar Mandi",
          state: "Punjab", 
          district: "Jalandhar",
          minPrice: 5800,
          maxPrice: 6200,
          avgPrice: 6000,
          trend: 4.1,
          lastUpdated: new Date().toISOString(),
        },
      ];

      let filteredRates = mockRates;
      
      if (state) {
        filteredRates = filteredRates.filter(rate => 
          rate.state.toLowerCase() === (state as string).toLowerCase()
        );
      }
      
      if (district) {
        filteredRates = filteredRates.filter(rate => 
          rate.district.toLowerCase() === (district as string).toLowerCase()
        );
      }
      
      if (crop) {
        filteredRates = filteredRates.filter(rate => 
          rate.crop.toLowerCase() === (crop as string).toLowerCase()
        );
      }

      res.json(filteredRates);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Government schemes routes (mock data)
  app.get("/api/schemes", async (req, res) => {
    try {
      const { category, state } = req.query;
      
      // Mock schemes data
      const mockSchemes = [
        {
          id: "1",
          title: "PM-KISAN Samman Nidhi",
          description: "Direct income support of ₹6,000 per year to all farmer families with cultivable land.",
          category: "Subsidies",
          state: "Central",
          benefit: "₹6,000/year",
          beneficiaries: "12+ crore farmers",
          launched: "February 2019",
          status: "Active",
          eligibility: ["All farmer families", "Cultivable land ownership", "Aadhaar card required"],
          applicationProcess: "Online application through PM-KISAN portal",
          documents: ["Aadhaar card", "Bank account details", "Land ownership documents"],
          deadline: "Ongoing",
        },
        {
          id: "2",
          title: "Pradhan Mantri Fasal Bima Yojana",
          description: "Comprehensive crop insurance scheme to provide financial support to farmers in case of crop failure.",
          category: "Insurance",
          state: "Central", 
          benefit: "2% for Kharif, 1.5% for Rabi",
          beneficiaries: "All food & oilseed crops",
          launched: "April 2016",
          status: "Active",
          eligibility: ["All farmers", "Cultivation of notified crops", "Timely enrollment"],
          applicationProcess: "Through banks, insurance companies, or online portal",
          documents: ["Aadhaar card", "Bank account", "Land documents", "Sowing certificate"],
          deadline: "Before sowing season",
        },
      ];

      let filteredSchemes = mockSchemes;
      
      if (category) {
        filteredSchemes = filteredSchemes.filter(scheme => 
          scheme.category.toLowerCase() === (category as string).toLowerCase()
        );
      }
      
      if (state) {
        filteredSchemes = filteredSchemes.filter(scheme => 
          scheme.state.toLowerCase() === (state as string).toLowerCase()
        );
      }

      res.json(filteredSchemes);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Price alerts routes
  app.post("/api/price-alerts", async (req, res) => {
    try {
      const alertData = insertPriceAlertSchema.parse(req.body);
      const alert = await storage.createPriceAlert(alertData);
      res.json(alert);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/price-alerts/:userId", async (req, res) => {
    try {
      const alerts = await storage.getPriceAlerts(req.params.userId);
      res.json(alerts);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/price-alerts/:id", async (req, res) => {
    try {
      const success = await storage.deletePriceAlert(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Alert not found" });
      }
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
