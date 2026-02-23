import { Link } from "wouter";
import { UtensilsCrossed, Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-primary rounded-full text-primary-foreground">
                <UtensilsCrossed size={20} />
              </div>
              <span className="text-xl font-display font-bold tracking-tight">
                Gourmet Catering
              </span>
            </div>
            <p className="text-muted-foreground/80 max-w-xs">
              Elevating your events with exquisite flavors and impeccable service. 
              The premier choice for catering in the city.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4 text-primary">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-muted-foreground/80 hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/menu" className="text-muted-foreground/80 hover:text-primary transition-colors">Menu</Link></li>
              <li><Link href="/cart" className="text-muted-foreground/80 hover:text-primary transition-colors">Cart</Link></li>
              <li><Link href="/admin/login" className="text-muted-foreground/80 hover:text-primary transition-colors">Admin Access</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4 text-primary">Contact Us</h4>
            <p className="text-muted-foreground/80 mb-2">123 Culinary Avenue, Food City</p>
            <p className="text-muted-foreground/80 mb-4">hello@gourmetcatering.com</p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Twitter size={20} /></a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-sm text-muted-foreground/60">
          <p>&copy; {new Date().getFullYear()} Gourmet Catering System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
