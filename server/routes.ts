import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertCropListingSchema, insertDiseaseAnalysisSchema, insertPriceAlertSchema } from "@shared/schema";

// AI price prediction function
async function getPricePrediction(crop: string, currentPrice: number, currentTrend: number) {
  try {
    const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.MISTRAL_API_KEY}`
      },
      body: JSON.stringify({
        model: "mistral-large-latest",
        messages: [
          {
            role: "system",
            content: "You are an expert agricultural market analyst. Provide price predictions and market insights for crops based on current data."
          },
          {
            role: "user",
            content: `Analyze the market for ${crop}. Current price: ₹${currentPrice}, Current trend: ${currentTrend}%. Provide a 7-day and 30-day price forecast with reasoning. Format as JSON with: nextWeekPrice (number), nextMonthPrice (number), confidence (number 0-100), factors (array of strings), recommendation (string: "BUY"|"SELL"|"HOLD").`
          }
        ],
        response_format: { type: "json_object" },
        max_tokens: 500
      })
    });

    if (!response.ok) {
      throw new Error(`Mistral API error: ${response.statusText}`);
    }

    const data = await response.json();
    const predictionText = data.choices[0]?.message?.content;
    
    if (predictionText) {
      try {
        return JSON.parse(predictionText);
      } catch (parseError) {
        console.error("Price prediction parse error:", parseError);
      }
    }
  } catch (error) {
    console.error("Price prediction error:", error);
  }

  // Fallback prediction
  return {
    nextWeekPrice: Math.round(currentPrice * (1 + currentTrend / 100 * 0.1)),
    nextMonthPrice: Math.round(currentPrice * (1 + currentTrend / 100 * 0.3)),
    confidence: 60,
    factors: ["Market volatility", "Seasonal demand", "Weather conditions"],
    recommendation: currentTrend > 0 ? "HOLD" : "SELL"
  };
}

// AI farming recommendations function
async function getAIFarmingAdvice(params: {
  crop?: string;
  location?: string; 
  season?: string;
  farmSize?: string;
  soilType?: string;
  issues?: string;
}) {
  try {
    const prompt = `Provide farming recommendations for:
    Crop: ${params.crop || 'General farming'}
    Location: ${params.location || 'India'}
    Season: ${params.season || 'Current season'}
    Farm Size: ${params.farmSize || 'Small scale'}
    Soil Type: ${params.soilType || 'Mixed soil'}
    Current Issues: ${params.issues || 'None specified'}
    
    Provide practical advice in JSON format with: practices (array of strings), fertilizers (array with name and timing), irrigation (string), pestManagement (array of strings), expectedYield (string), marketTips (array of strings).`;

    const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.MISTRAL_API_KEY}`
      },
      body: JSON.stringify({
        model: "mistral-large-latest",
        messages: [
          {
            role: "system",
            content: "You are an expert agricultural advisor with deep knowledge of Indian farming practices, crops, and market conditions. Provide practical, actionable advice for farmers."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        max_tokens: 800
      })
    });

    if (!response.ok) {
      throw new Error(`Mistral API error: ${response.statusText}`);
    }

    const data = await response.json();
    const adviceText = data.choices[0]?.message?.content;
    
    if (adviceText) {
      try {
        return JSON.parse(adviceText);
      } catch (parseError) {
        console.error("Advice parse error:", parseError);
      }
    }
  } catch (error) {
    console.error("AI farming advice error:", error);
  }

  // Fallback recommendations
  return {
    practices: ["Regular soil testing", "Proper crop rotation", "Integrated pest management"],
    fertilizers: [
      { name: "Organic compost", timing: "Before planting" },
      { name: "NPK balanced fertilizer", timing: "During growth phase" }
    ],
    irrigation: "Drip irrigation recommended for water efficiency",
    pestManagement: ["Use neem-based organic pesticides", "Monitor crops regularly", "Maintain field hygiene"],
    expectedYield: "Varies by crop and conditions",
    marketTips: ["Check mandi rates regularly", "Consider direct selling", "Store produce properly"]
  };
}

// Mistral AI integration for crop disease detection
async function analyzeCropImage(imageUrl: string) {
  try {
    const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.MISTRAL_API_KEY}`
      },
      body: JSON.stringify({
        model: "mistral-large-latest",
        messages: [
          {
            role: "system",
            content: "You are an expert agricultural AI assistant specializing in crop disease detection and treatment recommendations. Analyze crop images and provide detailed diagnosis, treatment, and prevention advice."
          },
          {
            role: "user", 
            content: [
              {
                type: "text",
                text: "Analyze this crop image for diseases, pests, or health issues. Provide: 1) Disease name and confidence percentage, 2) Detailed treatment recommendations, 3) Prevention tips. Format as JSON with fields: detectedDisease (string), confidence (number 0-100), treatment (array of objects with title and description), prevention (array of strings)."
              },
              {
                type: "image_url",
                image_url: {
                  url: imageUrl
                }
              }
            ]
          }
        ],
        response_format: { type: "json_object" },
        max_tokens: 1000
      })
    });

    if (!response.ok) {
      throw new Error(`Mistral API error: ${response.statusText}`);
    }

    const data = await response.json();
    const analysisText = data.choices[0]?.message?.content;
    
    if (!analysisText) {
      throw new Error("No analysis received from AI");
    }

    try {
      return JSON.parse(analysisText);
    } catch (parseError) {
      // Fallback if JSON parsing fails
      return {
        detectedDisease: "Analysis completed - see description",
        confidence: 85,
        treatment: [
          {
            title: "AI Analysis Result",
            description: analysisText.substring(0, 200) + "..."
          }
        ],
        prevention: ["Regular crop monitoring recommended"]
      };
    }
  } catch (error) {
    console.error("Mistral API error:", error);
    // Fallback to basic analysis if AI fails
    return {
      detectedDisease: "Unable to analyze - please check image quality",
      confidence: 0,
      treatment: [
        {
          title: "Manual Review Needed",
          description: "Please consult with a local agricultural expert or upload a clearer image"
        }
      ],
      prevention: ["Regular crop inspection and proper farming practices"]
    };
  }
}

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
      
      // Call Mistral AI for image analysis
      const aiAnalysis = await analyzeCropImage(analysisData.imageUrl);
      
      const analysis = await storage.createDiseaseAnalysis({
        ...analysisData,
        ...aiAnalysis
      });
      
      res.json(analysis);
    } catch (error: any) {
      console.error("Disease detection error:", error);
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

  // Mandi rates routes with AI price predictions
  app.get("/api/mandi-rates", async (req, res) => {
    try {
      const { state, district, crop } = req.query;
      
      // Current market rates (in production, this would come from live data feeds)
      const baseRates = [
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

      let filteredRates = baseRates;
      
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

      // Add AI price predictions for each rate
      const ratesWithPredictions = await Promise.all(
        filteredRates.map(async (rate) => {
          const prediction = await getPricePrediction(rate.crop, rate.avgPrice, rate.trend);
          return {
            ...rate,
            aiPredictions: prediction
          };
        })
      );

      res.json(ratesWithPredictions);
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

  // AI Farming Recommendations
  app.post("/api/ai-recommendations", async (req, res) => {
    try {
      const { crop, location, season, farmSize, soilType, issues } = req.body;
      
      const recommendations = await getAIFarmingAdvice({
        crop,
        location, 
        season,
        farmSize,
        soilType,
        issues
      });
      
      res.json(recommendations);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
