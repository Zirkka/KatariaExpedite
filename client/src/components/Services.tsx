import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  FileText, 
  ShieldCheck, 
  Wrench, 
  Users, 
  MessageSquare, 
  Clock 
} from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Secure Permits",
    description: "We prepare and submit applications for building permits, ensuring all paperwork is accurate and complete. Navigate the DOB process with expert guidance.",
  },
  {
    icon: ShieldCheck,
    title: "Manage Compliance",
    description: "Ensure your projects comply with NYC's building codes and regulations, minimizing risks like fines or stop-work orders through proactive oversight.",
  },
  {
    icon: Wrench,
    title: "Resolve Violations",
    description: "If your property has building violations, we handle the entire process to rectify these issues with city agencies efficiently and effectively.",
  },
  {
    icon: Users,
    title: "Coordinate Approvals",
    description: "We serve as liaisons between project stakeholders and city departments (DOB, DOT, Landmarks Committee), navigating bureaucracy for faster approvals.",
  },
  {
    icon: MessageSquare,
    title: "Track & Facilitate Communication",
    description: "Keep projects moving by tracking the permit process and streamlining communication with officials, architects, and property owners.",
  },
  {
    icon: Clock,
    title: "Save Time & Costs",
    description: "Our expertise in NYC's regulations and administrative systems helps prevent delays, saving both time and money for developers and contractors.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-16 sm:py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground">
            Comprehensive permit expediting and compliance solutions tailored to your NYC construction and renovation projects
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="hover-elevate border-card-border"
                data-testid={`card-service-${index}`}
              >
                <CardHeader className="space-y-4">
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl sm:text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
