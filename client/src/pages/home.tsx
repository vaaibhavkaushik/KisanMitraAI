import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Camera, TrendingUp, Landmark, Store, Phone, BarChart } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div data-testid="home-page">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-green-600 text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="hero-title">
            Welcome to Smart Kisan Mitra
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90" data-testid="hero-description">
            Your digital companion for modern farming
          </p>
          <Link href="/disease-detection">
            <Button 
              className="bg-accent text-accent-foreground px-8 py-3 text-lg font-semibold hover:bg-accent/90"
              data-testid="button-get-started"
            >
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground" data-testid="features-title">
            Comprehensive Farming Solutions
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Disease Detection Feature */}
            <Card className="hover:shadow-lg transition-shadow" data-testid="card-disease-detection">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Camera className="text-primary text-xl" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-card-foreground">Crop Disease Detection</h3>
                <p className="text-muted-foreground mb-4">
                  Upload photos of your crops to instantly identify diseases and get treatment recommendations.
                </p>
                <Link href="/disease-detection">
                  <Button variant="link" className="p-0 text-primary hover:text-primary/80 font-medium" data-testid="link-try-disease">
                    Try Now →
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Mandi Rates Feature */}
            <Card className="hover:shadow-lg transition-shadow" data-testid="card-mandi-rates">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="text-accent text-xl" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-card-foreground">Live Mandi Rates</h3>
                <p className="text-muted-foreground mb-4">
                  Get real-time market prices for crops in your district to make informed selling decisions.
                </p>
                <Link href="/mandi-rates">
                  <Button variant="link" className="p-0 text-primary hover:text-primary/80 font-medium" data-testid="link-check-rates">
                    Check Rates →
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Government Schemes */}
            <Card className="hover:shadow-lg transition-shadow" data-testid="card-schemes">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Landmark className="text-blue-600 text-xl" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-card-foreground">Government Schemes</h3>
                <p className="text-muted-foreground mb-4">
                  Stay updated with the latest government schemes and subsidies available for farmers.
                </p>
                <Link href="/schemes">
                  <Button variant="link" className="p-0 text-primary hover:text-primary/80 font-medium" data-testid="link-view-schemes">
                    View Schemes →
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Marketplace */}
            <Card className="hover:shadow-lg transition-shadow" data-testid="card-marketplace">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Store className="text-green-600 text-xl" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-card-foreground">Farmer Marketplace</h3>
                <p className="text-muted-foreground mb-4">
                  Buy and sell crops directly with other farmers. List your produce or find quality crops.
                </p>
                <Link href="/marketplace">
                  <Button variant="link" className="p-0 text-primary hover:text-primary/80 font-medium" data-testid="link-visit-marketplace">
                    Visit Marketplace →
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Helpline */}
            <Card className="hover:shadow-lg transition-shadow" data-testid="card-helpline">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Phone className="text-red-600 text-xl" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-card-foreground">Emergency Helpline</h3>
                <p className="text-muted-foreground mb-4">
                  Quick access to emergency numbers including local police, PM and CM helplines.
                </p>
                <Link href="/helpline">
                  <Button variant="link" className="p-0 text-primary hover:text-primary/80 font-medium" data-testid="link-view-numbers">
                    View Numbers →
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* AI Recommendations */}
            <Card className="hover:shadow-lg transition-shadow" data-testid="card-ai-recommendations">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <BarChart className="text-purple-600 text-xl" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-card-foreground">AI Recommendations</h3>
                <p className="text-muted-foreground mb-4">
                  Get personalized farming advice powered by advanced AI technology.
                </p>
                <Link href="/ai-recommendations">
                  <Button variant="link" className="p-0 text-primary hover:text-primary/80 font-medium" data-testid="link-try-ai">
                    Try AI Assistant →
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div data-testid="stat-farmers">
              <div className="text-3xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-muted-foreground">Farmers Registered</div>
            </div>
            <div data-testid="stat-crops">
              <div className="text-3xl font-bold text-primary mb-2">50,000+</div>
              <div className="text-muted-foreground">Crops Analyzed</div>
            </div>
            <div data-testid="stat-districts">
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Districts Covered</div>
            </div>
            <div data-testid="stat-accuracy">
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Accuracy Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
