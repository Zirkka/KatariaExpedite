import { Card } from "@/components/ui/card";
import { Building2, CheckCircle2, Users2 } from "lucide-react";

const stats = [
  {
    icon: Building2,
    value: "500+",
    label: "Projects Completed",
  },
  {
    icon: Users2,
    value: "8+",
    label: "Years Experience",
  },
  {
    icon: CheckCircle2,
    value: "5",
    label: "City Departments",
  },
];

export function About() {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
                NYC Building Regulation Experts
              </h2>
              <div className="h-1 w-20 bg-primary rounded-full" />
            </div>

            <div className="space-y-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p>
                At Kataria LLC, we specialize in navigating the complex landscape of New York City's building regulations and permit processes. Our deep expertise and established relationships with city agencies make us the trusted partner for developers, property owners, and contractors.
              </p>
              <p>
                Managing complex real estate developments or renovations in New York City requires intimate knowledge of local regulations and administrative systems. We eliminate the red tape and keep your projects moving forward efficiently.
              </p>
              <p>
                From the Department of Buildings (DOB) to the Department of Transportation (DOT) and Landmarks Preservation Commission (LPC), we coordinate seamlessly across all city departments to secure the approvals you need.
              </p>
            </div>

            {/* Key Benefits */}
            <div className="space-y-3 pt-4">
              {[
                "Expert knowledge of NYC building codes",
                "Established relationships with city agencies",
                "Fast-track approval processes",
                "Comprehensive violation resolution",
              ].map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card 
                  key={index} 
                  className="p-8 text-center hover-elevate"
                  data-testid={`card-stat-${index}`}
                >
                  <div className="flex flex-col items-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <div className="text-4xl sm:text-5xl font-bold text-foreground mb-2">
                        {stat.value}
                      </div>
                      <div className="text-sm sm:text-base text-muted-foreground font-medium">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
