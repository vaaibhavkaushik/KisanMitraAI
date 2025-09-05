import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { AuthModal } from "@/components/auth/auth-modal";
import { useAuth } from "@/hooks/use-auth";
import { Sprout, Menu, X, LogOut, Camera, TrendingUp, Landmark, Store, Phone, Brain } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
    { path: "/", label: "Home", icon: Sprout },
    { path: "/disease-detection", label: "Diagnose", icon: Camera },
    { path: "/mandi-rates", label: "Crop Rates", icon: TrendingUp },
    { path: "/schemes", label: "Schemes", icon: Landmark },
    { path: "/marketplace", label: "Marketplace", icon: Store },
    { path: "/ai-recommendations", label: "AI Assistant", icon: Brain },
    { path: "/helpline", label: "Helpline", icon: Phone },
  ];

  return (
    <>
      <motion.nav 
        className="bg-gradient-to-r from-background via-card to-background border-b border-border/50 sticky top-0 z-50 backdrop-blur-md bg-opacity-95" 
        data-testid="navigation"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-18">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link href="/" className="flex items-center space-x-3 group" data-testid="link-home">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  <Sprout className="text-primary text-3xl drop-shadow-lg" />
                  <motion.div
                    className="absolute inset-0 bg-primary rounded-full opacity-20"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.div>
                <span className="text-xl font-bold bg-gradient-to-r from-primary to-green-600 bg-clip-text text-transparent">
                  Smart Kisan Mitra
                </span>
              </Link>
            </motion.div>
            
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                  >
                    <Link
                      href={item.path}
                      className="group relative flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300"
                      data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                      >
                        <IconComponent className={`w-4 h-4 transition-colors duration-300 ${
                          location === item.path 
                            ? "text-primary" 
                            : "text-muted-foreground group-hover:text-primary"
                        }`} />
                      </motion.div>
                      <span className={`text-sm font-medium transition-all duration-300 ${
                        location === item.path 
                          ? "text-primary" 
                          : "text-card-foreground group-hover:text-primary"
                      }`}>
                        {item.label}
                      </span>
                      {location === item.path && (
                        <motion.div
                          className="absolute inset-0 bg-primary/10 rounded-full border border-primary/20"
                          layoutId="navbar-active"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-full opacity-0 group-hover:opacity-100"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
            
            <div className="flex items-center space-x-4">
              {currentUser ? (
                <motion.div 
                  className="hidden lg:flex items-center space-x-3" 
                  data-testid="user-profile"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center space-x-2 px-3 py-1 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full border border-primary/20">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-xs">
                      {userData?.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <span className="text-card-foreground font-medium">{userData?.name || "User"}</span>
                  </div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleLogout}
                      className="hover:bg-destructive/10 hover:text-destructive transition-colors"
                      data-testid="button-logout"
                    >
                      <LogOut className="h-4 w-4" />
                    </Button>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div 
                  className="hidden lg:flex items-center space-x-2" 
                  data-testid="auth-buttons"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="ghost"
                      onClick={() => showAuthModal("login")}
                      className="hover:bg-primary/10 hover:text-primary transition-all duration-300"
                      data-testid="button-login"
                    >
                      Login
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      onClick={() => showAuthModal("signup")}
                      className="bg-gradient-to-r from-primary to-green-600 hover:from-primary/90 hover:to-green-600/90 text-white shadow-lg transition-all duration-300"
                      data-testid="button-signup"
                    >
                      Sign Up
                    </Button>
                  </motion.div>
                </motion.div>
              )}
              
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  className="lg:hidden p-2 hover:bg-primary/10 transition-colors"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  data-testid="button-mobile-menu"
                >
                  <motion.div
                    animate={{ rotate: mobileMenuOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                  </motion.div>
                </Button>
              </motion.div>
            </div>
          </div>
          
          {/* Enhanced Mobile menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                className="lg:hidden border-t border-border/50 backdrop-blur-md"
                data-testid="mobile-menu"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <motion.div 
                  className="py-6 px-4 bg-gradient-to-b from-background/50 to-card/50"
                  initial={{ y: -20 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <div className="flex flex-col space-y-4">
                    {navItems.map((item, index) => {
                      const IconComponent = item.icon;
                      return (
                        <motion.div
                          key={item.path}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.1 * index }}
                        >
                          <Link
                            href={item.path}
                            className="flex items-center space-x-3 p-3 rounded-xl hover:bg-primary/5 transition-all duration-300 group"
                            onClick={() => setMobileMenuOpen(false)}
                            data-testid={`mobile-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                          >
                            <motion.div
                              whileHover={{ scale: 1.1, rotate: 5 }}
                              transition={{ duration: 0.2 }}
                              className={`p-2 rounded-lg ${
                                location === item.path 
                                  ? "bg-primary text-primary-foreground" 
                                  : "bg-muted group-hover:bg-primary/10"
                              }`}
                            >
                              <IconComponent className="h-4 w-4" />
                            </motion.div>
                            <span className={`font-medium transition-colors ${
                              location === item.path 
                                ? "text-primary" 
                                : "text-card-foreground group-hover:text-primary"
                            }`}>
                              {item.label}
                            </span>
                          </Link>
                        </motion.div>
                      );
                    })}
                    
                    <motion.div
                      className="pt-4 border-t border-border/50"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.5 }}
                    >
                      {currentUser ? (
                        <div className="space-y-3">
                          <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold">
                              {userData?.name?.charAt(0).toUpperCase() || "U"}
                            </div>
                            <span className="text-card-foreground font-medium">{userData?.name}</span>
                          </div>
                          <motion.div whileTap={{ scale: 0.95 }}>
                            <Button
                              variant="ghost"
                              onClick={handleLogout}
                              className="w-full justify-start p-3 hover:bg-destructive/10 hover:text-destructive"
                              data-testid="mobile-button-logout"
                            >
                              <LogOut className="h-4 w-4 mr-3" />
                              Logout
                            </Button>
                          </motion.div>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <motion.div whileTap={{ scale: 0.95 }}>
                            <Button
                              variant="ghost"
                              onClick={() => showAuthModal("login")}
                              className="w-full justify-start p-3 hover:bg-primary/10 hover:text-primary"
                              data-testid="mobile-button-login"
                            >
                              Login
                            </Button>
                          </motion.div>
                          <motion.div whileTap={{ scale: 0.95 }}>
                            <Button
                              onClick={() => showAuthModal("signup")}
                              className="w-full p-3 bg-gradient-to-r from-primary to-green-600 hover:from-primary/90 hover:to-green-600/90 text-white"
                              data-testid="mobile-button-signup"
                            >
                              Sign Up
                            </Button>
                          </motion.div>
                        </div>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        {/* Decorative gradient line */}
        <motion.div
          className="h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        />
      </motion.nav>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        mode={authMode}
        onToggleMode={toggleAuthMode}
      />
    </>
  );
}
