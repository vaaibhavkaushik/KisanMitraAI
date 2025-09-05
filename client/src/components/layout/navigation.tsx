import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { AuthModal } from "@/components/auth/auth-modal";
import { useAuth } from "@/hooks/use-auth";
import { Sprout, Menu, X, LogOut } from "lucide-react";

export function Navigation() {
  const [location] = useLocation();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentUser, userData, logout } = useAuth();

  const showAuthModal = (mode: "login" | "signup") => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const toggleAuthMode = () => {
    setAuthMode(authMode === "login" ? "signup" : "login");
  };

  const handleLogout = async () => {
    await logout();
    setMobileMenuOpen(false);
  };

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/disease-detection", label: "Disease Detection" },
    { path: "/mandi-rates", label: "Mandi Rates" },
    { path: "/schemes", label: "Govt Schemes" },
    { path: "/marketplace", label: "Marketplace" },
    { path: "/ai-recommendations", label: "AI Recommendations" },
    { path: "/helpline", label: "Helpline" },
  ];

  return (
    <>
      <nav className="bg-card border-b border-border sticky top-0 z-40" data-testid="navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-3" data-testid="link-home">
              <Sprout className="text-primary text-2xl" />
              <span className="text-xl font-bold text-card-foreground">Smart Kisan Mitra</span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`text-card-foreground hover:text-primary transition-colors ${
                    location === item.path ? "text-primary font-medium" : ""
                  }`}
                  data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              {currentUser ? (
                <div className="hidden md:flex items-center space-x-3" data-testid="user-profile">
                  <span className="text-card-foreground">{userData?.name || "User"}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    data-testid="button-logout"
                  >
                    <LogOut className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="hidden md:flex items-center space-x-2" data-testid="auth-buttons">
                  <Button
                    variant="ghost"
                    onClick={() => showAuthModal("login")}
                    data-testid="button-login"
                  >
                    Login
                  </Button>
                  <Button
                    onClick={() => showAuthModal("signup")}
                    data-testid="button-signup"
                  >
                    Sign Up
                  </Button>
                </div>
              )}
              
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
          
          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-border py-4" data-testid="mobile-menu">
              <div className="flex flex-col space-y-3">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    className="text-card-foreground hover:text-primary transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid={`mobile-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.label}
                  </Link>
                ))}
                
                {currentUser ? (
                  <div className="pt-2 border-t border-border">
                    <div className="text-card-foreground mb-2">{userData?.name}</div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleLogout}
                      className="justify-start p-0"
                      data-testid="mobile-button-logout"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="pt-2 border-t border-border space-y-2">
                    <Button
                      variant="ghost"
                      onClick={() => showAuthModal("login")}
                      className="w-full justify-start"
                      data-testid="mobile-button-login"
                    >
                      Login
                    </Button>
                    <Button
                      onClick={() => showAuthModal("signup")}
                      className="w-full"
                      data-testid="mobile-button-signup"
                    >
                      Sign Up
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        mode={authMode}
        onToggleMode={toggleAuthMode}
      />
    </>
  );
}
