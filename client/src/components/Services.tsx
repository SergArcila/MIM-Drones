import { motion } from "framer-motion";
import { Home, Search, HardHat, Map, Briefcase } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    icon: Home,
    title: "Residential Real Estate",
    description: "Aerial photos and videos that make your listings stand out on MLS, Zillow, and social media.",
    bullets: ["MLS-ready aerial photos", "Social media reels", "Neighborhood context shots"],
    price: "From $175"
  },
  {
    icon: Search,
    title: "Roof & Exterior Inspections",
    description: "High-resolution roof and exterior imagery for homeowners, realtors, and insurance documentation.",
    bullets: ["Roof condition imagery", "Exterior elevations", "Photo-labeled folders"],
    price: "From $250"
  },
  {
    icon: HardHat,
    title: "Construction Progress",
    description: "Consistent aerial documentation of your job site to track progress and keep stakeholders informed.",
    bullets: ["Regular site visits", "Progress photos & videos", "Ideal for builders & GCs"],
    price: "From $300"
  },
  {
    icon: Map,
    title: "Land & Mapping",
    description: "Orthomosaic maps and site overviews for land listings, planning, and investor presentations.",
    bullets: ["2D aerial maps", "Land marketing visuals", "Site overview media"],
    price: "From $300"
  },
  {
    icon: Briefcase,
    title: "Business & Branding",
    description: "Eye-catching aerial media for Tallahassee businesses, venues, schools, churches, and more.",
    bullets: ["Website & Google visuals", "Brand story videos", "Social media content"],
    price: "From $325"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Drone Services We Offer
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-lg text-muted-foreground">
            MIM Drones combines cinematic visuals with practical aerial data for your property or project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 border-border/50 bg-white group hover:-translate-y-1">
                <CardHeader>
                  <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <service.icon className="h-7 w-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col h-full justify-between">
                  <div>
                    <CardDescription className="text-base mb-4 leading-relaxed">
                      {service.description}
                    </CardDescription>
                    <ul className="space-y-2 mb-6">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-center text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mr-2" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-border/50">
                    <p className="text-sm font-semibold text-primary bg-primary/5 inline-block px-3 py-1 rounded-full">
                      {service.price}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
