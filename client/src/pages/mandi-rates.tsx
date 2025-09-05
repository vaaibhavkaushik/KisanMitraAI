import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, TrendingUp, TrendingDown, Sprout, Leaf, Bell } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function MandiRates() {
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedCrop, setSelectedCrop] = useState("");

  const { data: mandiRates, isLoading } = useQuery({
    queryKey: ["/api/mandi-rates", selectedState, selectedDistrict, selectedCrop],
    enabled: false, // Manual search trigger
  });

  const handleSearch = () => {
    // This would trigger a new query with current filters
    console.log("Searching mandi rates...");
  };

  const mockRates = [
    {
      crop: "Wheat",
      mandi: "Ludhiana Mandi",
      minPrice: 2100,
      maxPrice: 2350,
      avgPrice: 2225,
      trend: 2.5,
      icon: Sprout,
    },
    {
      crop: "Rice",
      mandi: "Amritsar Mandi",
      minPrice: 1800,
      maxPrice: 2000,
      avgPrice: 1900,
      trend: -1.2,
      icon: Leaf,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="mandi-rates-page">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="page-title">
          Live Mandi Rates
        </h1>
        <p className="text-muted-foreground" data-testid="page-description">
          Get real-time crop prices from mandis across your district
        </p>
      </div>

      {/* Search Filters */}
      <Card className="mb-8" data-testid="search-filters">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">State</label>
              <Select value={selectedState} onValueChange={setSelectedState} data-testid="select-state">
                <SelectTrigger>
                  <SelectValue placeholder="Select State" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="punjab">Punjab</SelectItem>
                  <SelectItem value="haryana">Haryana</SelectItem>
                  <SelectItem value="uttar-pradesh">Uttar Pradesh</SelectItem>
                  <SelectItem value="madhya-pradesh">Madhya Pradesh</SelectItem>
                  <SelectItem value="rajasthan">Rajasthan</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">District</label>
              <Select value={selectedDistrict} onValueChange={setSelectedDistrict} data-testid="select-district">
                <SelectTrigger>
                  <SelectValue placeholder="Select District" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ludhiana">Ludhiana</SelectItem>
                  <SelectItem value="amritsar">Amritsar</SelectItem>
                  <SelectItem value="jalandhar">Jalandhar</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">Crop</label>
              <Select value={selectedCrop} onValueChange={setSelectedCrop} data-testid="select-crop">
                <SelectTrigger>
                  <SelectValue placeholder="All Crops" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="wheat">Wheat</SelectItem>
                  <SelectItem value="rice">Rice</SelectItem>
                  <SelectItem value="cotton">Cotton</SelectItem>
                  <SelectItem value="sugarcane">Sugarcane</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button onClick={handleSearch} className="mt-4" data-testid="button-search">
            <Search className="w-4 h-4 mr-2" />
            Search Rates
          </Button>
        </CardContent>
      </Card>

      {/* Rates Table */}
      <Card data-testid="rates-table">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Current Market Rates</CardTitle>
              <p className="text-sm text-muted-foreground" data-testid="last-updated">
                Last updated: Today, 10:30 AM
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Crop</TableHead>
                  <TableHead>Mandi</TableHead>
                  <TableHead>Min Price</TableHead>
                  <TableHead>Max Price</TableHead>
                  <TableHead>Avg Price</TableHead>
                  <TableHead>Trend</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockRates.map((rate, index) => (
                  <TableRow key={index} data-testid={`rate-row-${index}`}>
                    <TableCell>
                      <div className="flex items-center">
                        <rate.icon className="text-primary mr-3 w-5 h-5" />
                        <div>
                          <div className="font-medium">{rate.crop}</div>
                          <div className="text-sm text-muted-foreground">Per Quintal</div>
                          {(rate as any).aiPredictions && (
                            <div className="text-xs text-blue-600 font-medium mt-1" data-testid={`ai-prediction-${index}`}>
                              AI: {(rate as any).aiPredictions.recommendation}
                            </div>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell data-testid={`mandi-${index}`}>{rate.mandi}</TableCell>
                    <TableCell data-testid={`min-price-${index}`}>₹{rate.minPrice.toLocaleString()}</TableCell>
                    <TableCell data-testid={`max-price-${index}`}>₹{rate.maxPrice.toLocaleString()}</TableCell>
                    <TableCell className="font-medium" data-testid={`avg-price-${index}`}>
                      ₹{rate.avgPrice.toLocaleString()}
                      {(rate as any).aiPredictions && (
                        <div className="text-sm text-muted-foreground">
                          Next week: ₹{(rate as any).aiPredictions.nextWeekPrice}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className={`flex items-center ${rate.trend > 0 ? 'text-green-600' : 'text-red-600'}`} data-testid={`trend-${index}`}>
                        {rate.trend > 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                        {rate.trend > 0 ? '+' : ''}{rate.trend}%
                      </div>
                      {(rate as any).aiPredictions && (
                        <div className="text-xs text-muted-foreground mt-1">
                          AI Confidence: {(rate as any).aiPredictions.confidence}%
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Price Alerts */}
      <Card className="mt-8" data-testid="price-alerts">
        <CardHeader>
          <CardTitle>Set Price Alerts</CardTitle>
          <p className="text-muted-foreground">Get notified when crop prices reach your target</p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <Select data-testid="alert-crop-select">
              <SelectTrigger>
                <SelectValue placeholder="Select Crop" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="wheat">Wheat</SelectItem>
                <SelectItem value="rice">Rice</SelectItem>
                <SelectItem value="cotton">Cotton</SelectItem>
              </SelectContent>
            </Select>

            <Input 
              type="number" 
              placeholder="Target Price (₹)" 
              data-testid="input-target-price"
            />

            <Button className="bg-accent hover:bg-accent/90" data-testid="button-set-alert">
              <Bell className="w-4 h-4 mr-2" />
              Set Alert
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
