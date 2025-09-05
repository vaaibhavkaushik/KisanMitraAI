import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/auth-context";
import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import Home from "@/pages/home";
import DiseaseDetection from "@/pages/disease-detection";
import MandiRates from "@/pages/mandi-rates";
import Schemes from "@/pages/schemes";
import Marketplace from "@/pages/marketplace";
import AIRecommendations from "@/pages/ai-recommendations";
import Helpline from "@/pages/helpline";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/disease-detection" component={DiseaseDetection} />
      <Route path="/mandi-rates" component={MandiRates} />
      <Route path="/schemes" component={Schemes} />
      <Route path="/marketplace" component={Marketplace} />
      <Route path="/ai-recommendations" component={AIRecommendations} />
      <Route path="/helpline" component={Helpline} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <div className="min-h-screen bg-background text-foreground">
            <Navigation />
            <main>
              <Router />
            </main>
            <Footer />
          </div>
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
