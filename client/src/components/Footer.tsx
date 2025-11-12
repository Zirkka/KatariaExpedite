import { Building2 } from "lucide-react";

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Building2 className="w-8 h-8 text-primary" />
              <h3 className="text-xl font-bold text-foreground">KATARIA LLC</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Expert permit expediting and building compliance services for New York City. Navigating regulations with confidence since 2015.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Home", id: "hero" },
                { label: "Services", id: "services" },
                { label: "About", id: "about" },
                { label: "Contact", id: "contact" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-muted-foreground hover:text-primary transition-colors hover-elevate rounded px-1"
                    data-testid={`link-footer-${link.id}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-foreground">Contact</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li data-testid="text-address">New York, NY</li>
              <li>
                <a 
                  href="tel:+15551234567" 
                  className="hover:text-primary transition-colors"
                  data-testid="link-footer-phone"
                >
                  (555) 123-4567
                </a>
              </li>
              <li>
                <a 
                  href="mailto:info@katariallc.com" 
                  className="hover:text-primary transition-colors"
                  data-testid="link-footer-email"
                >
                  info@katariallc.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p data-testid="text-copyright">© {new Date().getFullYear()} Kataria LLC. All rights reserved.</p>
            <div className="flex gap-6">
              <button 
                className="hover:text-primary transition-colors"
                data-testid="button-privacy-policy"
              >
                Privacy Policy
              </button>
              <button 
                className="hover:text-primary transition-colors"
                data-testid="button-terms-of-service"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
