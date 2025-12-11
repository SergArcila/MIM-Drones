import { motion } from "framer-motion";
import { Link } from "wouter";
import { Camera, Search, HardHat, Map, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const highlightedServices = [
  {
    icon: Camera,
    title: "Real Estate Aerial Media",
    description: "Standout listing photos and cinematic drone video for MLS, Zillow, and social media. Show off location, lot lines, and neighborhood context in a way ground photos never can.",
    price: "Starting at $175"
  },
  {
    icon: Search,
    title: "Roof & Exterior Inspections",
    description: "High-resolution roof and exterior imagery for homeowners, realtors, investors, and insurance documentation. Clear photos labeled and organized so your team can review conditions.",
    price: "Starting at $250"
  },
  {
    icon: HardHat,
    title: "Construction Site Progress",
    description: "Consistent aerial documentation of your job site. Regular flights with repeatable angles to help you monitor progress, wow owners, and keep stakeholders in the loop.",
    price: "Starting at $300"
  },
  {
    icon: Map,
    title: "Land & Mapping",
    description: "Orthomosaic maps and site overviews for land listings, planning, and investor decks. Visualize roads, tree lines, water features, and more from above.",
    price: "Starting at $300"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            What We Do
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-lg text-muted-foreground">
            Aerial visuals and data that work for your listings, projects, and brand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlightedServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 border-border/50 bg-white group hover:-translate-y-1 flex flex-col">
                <CardHeader>
                  <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <service.icon className="h-7 w-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <CardTitle className="text-xl font-bold leading-tight min-h-[3rem] flex items-center">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between">
                  <CardDescription className="text-base leading-relaxed text-muted-foreground/90 mb-6">
                    {service.description}
                  </CardDescription>
                  <div className="pt-4 border-t border-border/50">
                    <p className="font-bold text-primary">{service.price}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/services">
            <Button size="lg" className="rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300">
              Our Services <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
