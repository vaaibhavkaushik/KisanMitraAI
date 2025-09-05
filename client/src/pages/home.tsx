import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Camera, TrendingUp, Landmark, Store, Phone, BarChart, Sparkles, Leaf, Zap } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { FarmScene } from "@/components/3d/farm-scene";

export default function Home() {
  return (
    <div data-testid="home-page">
      {/* Enhanced Hero Section with 3D Scene */}
      <section className="relative bg-gradient-to-br from-primary via-green-600 to-emerald-700 text-primary-foreground py-24 overflow-hidden">
        {/* Animated background elements */}
        <motion.div 
          className="absolute inset-0 opacity-20"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          style={{
            backgroundImage: "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)",
            backgroundSize: "400% 400%",
          }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <motion.div 
              className="text-center lg:text-left"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div 
                className="flex items-center justify-center lg:justify-start mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="mr-3"
                >
                  <Sparkles className="text-yellow-300 text-2xl" />
                </motion.div>
                <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                  AI-Powered Farming Platform
                </span>
              </motion.div>
              
              <motion.h1 
                className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight" 
                data-testid="hero-title"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Welcome to{" "}
                <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
                  Smart Kisan Mitra
                </span>
              </motion.h1>
              
              <motion.p 
                className="text-xl md:text-2xl mb-8 opacity-95 leading-relaxed" 
                data-testid="hero-description"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Your digital companion for modern farming with
                <span className="font-semibold text-yellow-300"> AI-powered insights</span>
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link href="/disease-detection">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Button 
                      className="bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
                      data-testid="button-get-started"
                    >
                      <Camera className="mr-2 h-5 w-5" />
                      Get Started Today
                    </Button>
                  </motion.div>
                </Link>
                <Link href="/ai-recommendations">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Button 
                      variant="outline"
                      className="border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold backdrop-blur-sm transition-all duration-300"
                      data-testid="button-ai-assistant"
                    >
                      <Zap className="mr-2 h-5 w-5" />
                      Try AI Assistant
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>
            </motion.div>
            
            {/* 3D Farm Scene */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative"
            >
              <FarmScene />
              
              {/* Floating icons around the 3D scene */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -left-4 bg-white/20 backdrop-blur-sm rounded-full p-3"
              >
                <Leaf className="text-green-300 h-6 w-6" />
              </motion.div>
              
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -right-4 bg-white/20 backdrop-blur-sm rounded-full p-3"
              >
                <Sparkles className="text-yellow-300 h-6 w-6" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Features Grid with Floating Animations */}
      <section className="py-20 bg-gradient-to-br from-muted via-background to-muted/50 relative overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 25% 25%, currentColor 2px, transparent 2px), radial-gradient(circle at 75% 75%, currentColor 1px, transparent 1px)",
            backgroundSize: "100px 100px"
          }} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block mb-4"
            >
              <Sparkles className="text-primary h-8 w-8 mx-auto" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-green-600 bg-clip-text text-transparent" data-testid="features-title">
              Comprehensive Farming Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Harness the power of AI and technology to revolutionize your farming experience
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Disease Detection Feature */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="group h-full bg-gradient-to-br from-card via-card to-primary/5 border-2 border-border hover:border-primary/20 shadow-lg hover:shadow-2xl transition-all duration-500 relative overflow-hidden" data-testid="card-disease-detection">
                {/* Floating background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.5 }}
                />
                
                <CardContent className="p-8 relative z-10">
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center mb-6 shadow-lg"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Camera className="text-primary-foreground text-2xl" />
                    <motion.div
                      className="absolute inset-0 bg-primary rounded-2xl"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      style={{ opacity: 0.1 }}
                    />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-card-foreground group-hover:text-primary transition-colors duration-300">
                    AI Crop Disease Detection
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Upload photos of your crops to instantly identify diseases using advanced AI and get personalized treatment recommendations.
                  </p>
                  
                  <Link href="/disease-detection">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button 
                        variant="ghost" 
                        className="p-0 text-primary hover:text-primary/80 font-semibold text-lg group-hover:translate-x-2 transition-all duration-300" 
                        data-testid="link-try-disease"
                      >
                        Try Now →
                      </Button>
                    </motion.div>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Mandi Rates Feature */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="group h-full bg-gradient-to-br from-card via-card to-green-500/5 border-2 border-border hover:border-green-500/20 shadow-lg hover:shadow-2xl transition-all duration-500 relative overflow-hidden" data-testid="card-mandi-rates">
                {/* Floating background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.5 }}
                />
                
                <CardContent className="p-8 relative z-10">
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg"
                    whileHover={{ rotate: -360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <TrendingUp className="text-white text-2xl" />
                    <motion.div
                      className="absolute inset-0 bg-green-500 rounded-2xl"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                      style={{ opacity: 0.1 }}
                    />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-card-foreground group-hover:text-green-600 transition-colors duration-300">
                    AI-Enhanced Market Rates
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Get real-time market prices with AI predictions for crops in your district to make informed selling decisions.
                  </p>
                  
                  <Link href="/mandi-rates">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button 
                        variant="ghost" 
                        className="p-0 text-green-600 hover:text-green-500 font-semibold text-lg group-hover:translate-x-2 transition-all duration-300" 
                        data-testid="link-check-rates"
                      >
                        Check Rates →
                      </Button>
                    </motion.div>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Government Schemes */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="group h-full bg-gradient-to-br from-card via-card to-blue-500/5 border-2 border-border hover:border-blue-500/20 shadow-lg hover:shadow-2xl transition-all duration-500 relative overflow-hidden" data-testid="card-schemes">
                {/* Floating background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.5 }}
                />
                
                <CardContent className="p-8 relative z-10">
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Landmark className="text-white text-2xl" />
                    <motion.div
                      className="absolute inset-0 bg-blue-500 rounded-2xl"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                      style={{ opacity: 0.1 }}
                    />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-card-foreground group-hover:text-blue-600 transition-colors duration-300">
                    Government Schemes
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Stay updated with the latest government schemes and subsidies available for farmers with guided assistance.
                  </p>
                  
                  <Link href="/schemes">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button 
                        variant="ghost" 
                        className="p-0 text-blue-600 hover:text-blue-500 font-semibold text-lg group-hover:translate-x-2 transition-all duration-300" 
                        data-testid="link-view-schemes"
                      >
                        View Schemes →
                      </Button>
                    </motion.div>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Marketplace */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="group h-full bg-gradient-to-br from-card via-card to-orange-500/5 border-2 border-border hover:border-orange-500/20 shadow-lg hover:shadow-2xl transition-all duration-500 relative overflow-hidden" data-testid="card-marketplace">
                {/* Floating background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-red-500/10 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.5 }}
                />
                
                <CardContent className="p-8 relative z-10">
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg"
                    whileHover={{ rotate: -360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Store className="text-white text-2xl" />
                    <motion.div
                      className="absolute inset-0 bg-orange-500 rounded-2xl"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                      style={{ opacity: 0.1 }}
                    />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-card-foreground group-hover:text-orange-600 transition-colors duration-300">
                    Digital Marketplace
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Buy and sell crops directly with other farmers. List your produce or find quality crops with secure transactions.
                  </p>
                  
                  <Link href="/marketplace">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button 
                        variant="ghost" 
                        className="p-0 text-orange-600 hover:text-orange-500 font-semibold text-lg group-hover:translate-x-2 transition-all duration-300" 
                        data-testid="link-visit-marketplace"
                      >
                        Visit Marketplace →
                      </Button>
                    </motion.div>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Helpline */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="group h-full bg-gradient-to-br from-card via-card to-red-500/5 border-2 border-border hover:border-red-500/20 shadow-lg hover:shadow-2xl transition-all duration-500 relative overflow-hidden" data-testid="card-helpline">
                {/* Floating background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-pink-500/10 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.5 }}
                />
                
                <CardContent className="p-8 relative z-10">
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    animate={{ 
                      boxShadow: [
                        "0 0 20px rgba(239, 68, 68, 0.3)",
                        "0 0 30px rgba(239, 68, 68, 0.5)",
                        "0 0 20px rgba(239, 68, 68, 0.3)"
                      ]
                    }}
                  >
                    <Phone className="text-white text-2xl" />
                    <motion.div
                      className="absolute inset-0 bg-red-500 rounded-2xl"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                      style={{ opacity: 0.1 }}
                    />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-card-foreground group-hover:text-red-600 transition-colors duration-300">
                    Emergency Helpline
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Quick access to emergency numbers including local police, PM and CM helplines for immediate assistance.
                  </p>
                  
                  <Link href="/helpline">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button 
                        variant="ghost" 
                        className="p-0 text-red-600 hover:text-red-500 font-semibold text-lg group-hover:translate-x-2 transition-all duration-300" 
                        data-testid="link-view-numbers"
                      >
                        View Numbers →
                      </Button>
                    </motion.div>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* AI Recommendations */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="group h-full bg-gradient-to-br from-card via-card to-purple-500/5 border-2 border-border hover:border-purple-500/20 shadow-lg hover:shadow-2xl transition-all duration-500 relative overflow-hidden" data-testid="card-ai-recommendations">
                {/* Floating background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-indigo-500/10 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.5 }}
                />
                
                <CardContent className="p-8 relative z-10">
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg"
                    whileHover={{ rotate: -360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    animate={{
                      boxShadow: [
                        "0 0 20px rgba(147, 51, 234, 0.4)",
                        "0 0 40px rgba(147, 51, 234, 0.6)",
                        "0 0 20px rgba(147, 51, 234, 0.4)"
                      ]
                    }}
                  >
                    <BarChart className="text-white text-2xl" />
                    <motion.div
                      className="absolute inset-0 bg-purple-500 rounded-2xl"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                      style={{ opacity: 0.1 }}
                    />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-card-foreground group-hover:text-purple-600 transition-colors duration-300">
                    AI Smart Assistant
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Get personalized farming advice powered by advanced AI technology for optimized crop management.
                  </p>
                  
                  <Link href="/ai-recommendations">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button 
                        variant="ghost" 
                        className="p-0 text-purple-600 hover:text-purple-500 font-semibold text-lg group-hover:translate-x-2 transition-all duration-300" 
                        data-testid="link-try-ai"
                      >
                        Try AI Assistant →
                      </Button>
                    </motion.div>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Stats Section */}
      <section className="py-20 bg-gradient-to-br from-background via-muted/30 to-background relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 20% 80%, currentColor 1px, transparent 1px), radial-gradient(circle at 80% 20%, currentColor 1px, transparent 1px), radial-gradient(circle at 40% 40%, currentColor 1px, transparent 1px)",
            backgroundSize: "50px 50px"
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-green-600 bg-clip-text text-transparent">
              Trusted by Farmers Across India
            </h3>
            <p className="text-xl text-muted-foreground">
              Join thousands of farmers who are already benefiting from our platform
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "10,000+", label: "Farmers Registered", testId: "stat-farmers", color: "from-blue-500 to-cyan-500", delay: 0.1 },
              { number: "50,000+", label: "Crops Analyzed", testId: "stat-crops", color: "from-green-500 to-emerald-500", delay: 0.2 },
              { number: "500+", label: "Districts Covered", testId: "stat-districts", color: "from-orange-500 to-red-500", delay: 0.3 },
              { number: "95%", label: "Accuracy Rate", testId: "stat-accuracy", color: "from-purple-500 to-pink-500", delay: 0.4 }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: stat.delay }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="group"
                data-testid={stat.testId}
              >
                <div className="bg-gradient-to-br from-card via-card to-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                  {/* Floating background gradient */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />
                  
                  <div className="relative z-10 text-center">
                    <motion.div 
                      className={`text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: stat.delay + 0.2, type: "spring", bounce: 0.4 }}
                      viewport={{ once: true }}
                    >
                      {stat.number}
                    </motion.div>
                    
                    <motion.div 
                      className="text-muted-foreground font-medium group-hover:text-foreground transition-colors duration-300"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: stat.delay + 0.4 }}
                      viewport={{ once: true }}
                    >
                      {stat.label}
                    </motion.div>
                  </div>
                  
                  {/* Pulse animation on hover */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${stat.color} rounded-2xl opacity-0`}
                    animate={{ 
                      scale: [1, 1.05, 1],
                      opacity: [0, 0.1, 0]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: stat.delay
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
