import { Button } from "@/components/ui/button";
import heroImage from "@assets/stock_images/new_york_city_manhat_042d1238.jpg";

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="New York City Skyline"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 text-center">
        <div className="space-y-8">
          {/* Company Name */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight">
              KATARIA LLC
            </h1>
            <div className="h-1 w-24 bg-primary mx-auto rounded-full" />
          </div>

          {/* Headline */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-4xl mx-auto leading-tight">
            Navigating NYC Building Regulations With Confidence
          </h2>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner for permit expediting, building compliance, and violation resolution in New York City
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              onClick={() => scrollToSection("contact")}
              data-testid="button-hero-consultation"
              className="text-lg px-8 py-6 h-auto bg-primary/90 backdrop-blur-sm hover:bg-primary"
            >
              Schedule Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("services")}
              data-testid="button-hero-services"
              className="text-lg px-8 py-6 h-auto bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            >
              View Services
            </Button>
          </div>

          {/* Trust Indicator */}
          <div className="pt-8">
            <p className="text-white/80 text-base sm:text-lg font-medium" data-testid="text-trust-indicator">
              ✓ Serving NYC Developers & Property Owners Since 2015
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
