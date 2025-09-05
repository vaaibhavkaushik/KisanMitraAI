import { Sprout, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Sprout className="text-primary text-2xl" />
              <span className="text-xl font-bold text-card-foreground">Smart Kisan Mitra</span>
            </div>
            <p className="text-muted-foreground mb-4">
              Empowering farmers with digital tools for modern agriculture. Your trusted companion for farming success.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary" data-testid="link-facebook">
                <Facebook className="text-xl" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary" data-testid="link-twitter">
                <Twitter className="text-xl" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary" data-testid="link-instagram">
                <Instagram className="text-xl" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary" data-testid="link-youtube">
                <Youtube className="text-xl" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-card-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="/disease-detection" className="hover:text-primary" data-testid="link-quick-disease">Disease Detection</a></li>
              <li><a href="/mandi-rates" className="hover:text-primary" data-testid="link-quick-mandi">Mandi Rates</a></li>
              <li><a href="/schemes" className="hover:text-primary" data-testid="link-quick-schemes">Government Schemes</a></li>
              <li><a href="/marketplace" className="hover:text-primary" data-testid="link-quick-marketplace">Marketplace</a></li>
              <li><a href="/helpline" className="hover:text-primary" data-testid="link-quick-helpline">Helpline Numbers</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-card-foreground mb-4">Support</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary" data-testid="link-help">Help Center</a></li>
              <li><a href="#" className="hover:text-primary" data-testid="link-contact">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary" data-testid="link-privacy">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary" data-testid="link-terms">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary" data-testid="link-faq">FAQ</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground" data-testid="text-copyright">
            © 2024 Smart Kisan Mitra. All rights reserved. Built with ❤️ for farmers.
          </p>
        </div>
      </div>
    </footer>
  );
}
