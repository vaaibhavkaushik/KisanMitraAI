import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Brain, Leaf, Droplets, Bug, TrendingUp, AlertTriangle } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function AIRecommendations() {
  const [formData, setFormData] = useState({
    crop: "",
    location: "", 
    season: "",
    farmSize: "",
    soilType: "",
    issues: ""
  });
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<any>(null);
  const { currentUser } = useAuth();
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getRecommendations = async () => {
    if (!currentUser) {
      toast({
        title: "Authentication required",
        description: "Please login to get AI recommendations",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const response = await apiRequest("POST", "/api/ai-recommendations", formData);
      const result = await response.json();
      setRecommendations(result);
      
      toast({
        title: "AI recommendations generated",
        description: "Smart farming advice ready for your farm",
      });
    } catch (error: any) {
      toast({
        title: "Failed to get recommendations",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="ai-recommendations-page">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center" data-testid="page-title">
          <Brain className="mr-3 text-primary" />
          AI Farming Recommendations
        </h1>
        <p className="text-muted-foreground" data-testid="page-description">
          Get personalized farming advice powered by artificial intelligence
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card data-testid="input-form">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Sparkles className="mr-2 text-accent" />
              Tell us about your farm
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="crop">Primary Crop</Label>
              <Select value={formData.crop} onValueChange={(value) => handleInputChange("crop", value)} data-testid="select-crop">
                <SelectTrigger>
                  <SelectValue placeholder="Select your main crop" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="wheat">Wheat</SelectItem>
                  <SelectItem value="rice">Rice</SelectItem>
                  <SelectItem value="cotton">Cotton</SelectItem>
                  <SelectItem value="sugarcane">Sugarcane</SelectItem>
                  <SelectItem value="tomatoes">Tomatoes</SelectItem>
                  <SelectItem value="potatoes">Potatoes</SelectItem>
                  <SelectItem value="maize">Maize</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="e.g., Ludhiana, Punjab"
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                data-testid="input-location"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="season">Current Season</Label>
                <Select value={formData.season} onValueChange={(value) => handleInputChange("season", value)} data-testid="select-season">
                  <SelectTrigger>
                    <SelectValue placeholder="Select season" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kharif">Kharif (Monsoon)</SelectItem>
                    <SelectItem value="rabi">Rabi (Winter)</SelectItem>
                    <SelectItem value="zaid">Zaid (Summer)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="farmSize">Farm Size</Label>
                <Select value={formData.farmSize} onValueChange={(value) => handleInputChange("farmSize", value)} data-testid="select-farm-size">
                  <SelectTrigger>
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">Small (&lt; 2 acres)</SelectItem>
                    <SelectItem value="medium">Medium (2-10 acres)</SelectItem>
                    <SelectItem value="large">Large (&gt; 10 acres)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="soilType">Soil Type</Label>
              <Select value={formData.soilType} onValueChange={(value) => handleInputChange("soilType", value)} data-testid="select-soil-type">
                <SelectTrigger>
                  <SelectValue placeholder="Select soil type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="clay">Clay</SelectItem>
                  <SelectItem value="sandy">Sandy</SelectItem>
                  <SelectItem value="loamy">Loamy</SelectItem>
                  <SelectItem value="black">Black soil</SelectItem>
                  <SelectItem value="red">Red soil</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="issues">Current Issues (Optional)</Label>
              <Textarea
                id="issues"
                placeholder="Describe any problems you're facing - pests, diseases, low yield, etc."
                value={formData.issues}
                onChange={(e) => handleInputChange("issues", e.target.value)}
                data-testid="textarea-issues"
              />
            </div>

            <Button
              onClick={getRecommendations}
              disabled={loading || !formData.crop}
              className="w-full"
              data-testid="button-get-recommendations"
            >
              <Brain className="w-4 h-4 mr-2" />
              {loading ? "Generating AI Advice..." : "Get Smart Recommendations"}
            </Button>
          </CardContent>
        </Card>

        {/* Recommendations Display */}
        <Card data-testid="recommendations-display">
          <CardHeader>
            <CardTitle>AI-Powered Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            {!recommendations && !loading && (
              <div className="text-center py-12" data-testid="no-recommendations">
                <Sparkles className="text-4xl text-muted-foreground mb-4 mx-auto" />
                <p className="text-muted-foreground">Fill in your farm details to get personalized AI recommendations</p>
              </div>
            )}

            {loading && (
              <div className="text-center py-12" data-testid="loading-recommendations">
                <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-muted-foreground">AI is analyzing your farm data...</p>
              </div>
            )}

            {recommendations && (
              <div className="space-y-6" data-testid="ai-recommendations">
                {/* Best Practices */}
                <div className="border border-border rounded-lg p-4">
                  <div className="flex items-center mb-3">
                    <Leaf className="text-green-600 mr-2" />
                    <h3 className="font-semibold">Recommended Practices</h3>
                  </div>
                  <ul className="space-y-2">
                    {recommendations.practices?.map((practice: string, index: number) => (
                      <li key={index} className="text-sm flex items-start">
                        <span className="text-primary mr-2">•</span>
                        {practice}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Fertilizers */}
                {recommendations.fertilizers && (
                  <div className="border border-border rounded-lg p-4">
                    <div className="flex items-center mb-3">
                      <TrendingUp className="text-blue-600 mr-2" />
                      <h3 className="font-semibold">Fertilizer Schedule</h3>
                    </div>
                    <div className="space-y-2">
                      {recommendations.fertilizers.map((fert: any, index: number) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-muted rounded">
                          <span className="font-medium">{fert.name}</span>
                          <Badge variant="outline">{fert.timing}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Irrigation */}
                {recommendations.irrigation && (
                  <div className="border border-border rounded-lg p-4">
                    <div className="flex items-center mb-3">
                      <Droplets className="text-blue-500 mr-2" />
                      <h3 className="font-semibold">Irrigation Advice</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{recommendations.irrigation}</p>
                  </div>
                )}

                {/* Pest Management */}
                {recommendations.pestManagement && (
                  <div className="border border-border rounded-lg p-4">
                    <div className="flex items-center mb-3">
                      <Bug className="text-red-600 mr-2" />
                      <h3 className="font-semibold">Pest Management</h3>
                    </div>
                    <ul className="space-y-1">
                      {recommendations.pestManagement.map((tip: string, index: number) => (
                        <li key={index} className="text-sm flex items-start">
                          <span className="text-primary mr-2">•</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Expected Yield */}
                {recommendations.expectedYield && (
                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                    <div className="flex items-center mb-2">
                      <TrendingUp className="text-primary mr-2" />
                      <h3 className="font-semibold text-primary">Expected Yield</h3>
                    </div>
                    <p className="text-sm">{recommendations.expectedYield}</p>
                  </div>
                )}

                {/* Market Tips */}
                {recommendations.marketTips && (
                  <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                    <div className="flex items-center mb-3">
                      <AlertTriangle className="text-accent mr-2" />
                      <h3 className="font-semibold text-accent-foreground">Market Tips</h3>
                    </div>
                    <ul className="space-y-1">
                      {recommendations.marketTips.map((tip: string, index: number) => (
                        <li key={index} className="text-sm flex items-start">
                          <span className="text-accent mr-2">•</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}