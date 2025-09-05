import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Filter, Wallet, Shield, Tractor, GraduationCap, Calendar, Users, IndianRupee } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function Schemes() {
  const [category, setCategory] = useState("");
  const [state, setState] = useState("");

  const { data: schemes, isLoading } = useQuery({
    queryKey: ["/api/schemes", category, state],
    enabled: false,
  });

  const mockSchemes = [
    {
      title: "PM-KISAN Samman Nidhi",
      description: "Direct income support of ₹6,000 per year to all farmer families with cultivable land.",
      category: "Subsidies",
      benefit: "₹6,000/year",
      beneficiaries: "12+ crore farmers",
      launched: "February 2019",
      status: "Active",
      icon: Wallet,
    },
    {
      title: "Pradhan Mantri Fasal Bima Yojana",
      description: "Comprehensive crop insurance scheme to provide financial support to farmers in case of crop failure.",
      category: "Insurance",
      benefit: "2% for Kharif, 1.5% for Rabi",
      beneficiaries: "All food & oilseed crops",
      launched: "April 2016",
      status: "Active",
      icon: Shield,
    },
    {
      title: "Sub-Mission on Agricultural Mechanization",
      description: "Financial assistance for purchase of agricultural machinery and equipment.",
      category: "Technology",
      benefit: "40-50% of cost",
      beneficiaries: "Tractors, tillers, harvesters",
      launched: "2014",
      status: "Active",
      icon: Tractor,
    },
    {
      title: "Digital Agriculture Mission",
      description: "Promoting digital technology adoption in agriculture for better productivity and income.",
      category: "Technology",
      benefit: "Digital tools & training",
      beneficiaries: "1 crore farmers",
      launched: "2023",
      status: "New",
      icon: GraduationCap,
    },
  ];

  const handleApplyFilters = () => {
    console.log("Applying filters...");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="schemes-page">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="page-title">
          Government Schemes
        </h1>
        <p className="text-muted-foreground" data-testid="page-description">
          Latest government schemes and subsidies for farmers
        </p>
      </div>

      {/* Filter Bar */}
      <Card className="mb-8" data-testid="filter-section">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4 items-center">
            <Select value={category} onValueChange={setCategory} data-testid="select-category">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="subsidies">Subsidies</SelectItem>
                <SelectItem value="insurance">Insurance</SelectItem>
                <SelectItem value="credit-loans">Credit & Loans</SelectItem>
                <SelectItem value="technology">Technology</SelectItem>
              </SelectContent>
            </Select>

            <Select value={state} onValueChange={setState} data-testid="select-state">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All States" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="central">Central Schemes</SelectItem>
                <SelectItem value="punjab">Punjab</SelectItem>
                <SelectItem value="haryana">Haryana</SelectItem>
              </SelectContent>
            </Select>

            <Button onClick={handleApplyFilters} data-testid="button-apply-filters">
              <Filter className="w-4 h-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Schemes Grid */}
      <div className="grid lg:grid-cols-2 gap-6" data-testid="schemes-grid">
        {mockSchemes.map((scheme, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow" data-testid={`scheme-card-${index}`}>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <scheme.icon className="text-primary text-xl" />
                </div>
                <Badge 
                  variant={scheme.status === "Active" ? "default" : scheme.status === "New" ? "secondary" : "outline"}
                  data-testid={`scheme-status-${index}`}
                >
                  {scheme.status}
                </Badge>
              </div>

              <h3 className="text-xl font-semibold text-card-foreground mb-2" data-testid={`scheme-title-${index}`}>
                {scheme.title}
              </h3>
              <p className="text-muted-foreground mb-4" data-testid={`scheme-description-${index}`}>
                {scheme.description}
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm">
                  <Calendar className="mr-2 text-muted-foreground w-4 h-4" />
                  <span className="text-muted-foreground">Launched: {scheme.launched}</span>
                </div>
                <div className="flex items-center text-sm">
                  <IndianRupee className="mr-2 text-muted-foreground w-4 h-4" />
                  <span className="text-muted-foreground">Benefit: {scheme.benefit}</span>
                </div>
                <div className="flex items-center text-sm">
                  <Users className="mr-2 text-muted-foreground w-4 h-4" />
                  <span className="text-muted-foreground">Beneficiaries: {scheme.beneficiaries}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Button className="flex-1" data-testid={`button-apply-${index}`}>
                  Apply Now
                </Button>
                <Button variant="outline" data-testid={`button-learn-more-${index}`}>
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Newsletter Signup */}
      <Card className="mt-12 bg-gradient-to-r from-primary to-green-600" data-testid="newsletter-section">
        <CardContent className="p-8 text-center">
          <h2 className="text-2xl font-bold text-primary-foreground mb-4">
            Stay Updated with Latest Schemes
          </h2>
          <p className="text-primary-foreground/90 mb-6">
            Get notifications about new government schemes and application deadlines
          </p>

          <div className="max-w-md mx-auto flex gap-3">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-background text-foreground"
              data-testid="input-newsletter-email"
            />
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-subscribe">
              Subscribe
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
