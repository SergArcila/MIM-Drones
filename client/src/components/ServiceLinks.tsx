import { Link } from "wouter";
import { ArrowRight, Camera, Shield, Building2, Map, Store } from "lucide-react";

const services = [
  {
    slug: "drone-real-estate-photography-tallahassee",
    title: "Real Estate Drone Photography",
    description: "Aerial photos and video for MLS listings and social media",
    icon: Camera,
    keywords: "drone photography Tallahassee, aerial real estate"
  },
  {
    slug: "drone-roof-inspection-tallahassee",
    title: "Roof & Exterior Inspections",
    description: "Safe, detailed roof imagery for homeowners and investors",
    icon: Shield,
    keywords: "drone roof inspection Tallahassee"
  },
  {
    slug: "drone-construction-progress-tallahassee",
    title: "Construction Progress",
    description: "Regular aerial documentation for builders and owners",
    icon: Building2,
    keywords: "drone construction progress Tallahassee"
  },
  {
    slug: "drone-mapping-tallahassee",
    title: "Land & Mapping Services",
    description: "Orthomosaic maps and aerial land overviews",
    icon: Map,
    keywords: "drone mapping Tallahassee, aerial mapping"
  },
  {
    slug: "drone-business-branding-tallahassee",
    title: "Business & Branding Aerials",
    description: "Professional aerial content for businesses and venues",
    icon: Store,
    keywords: "business drone photography Tallahassee"
  }
];

export default function ServiceLinks() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Drone Services in Tallahassee
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Professional aerial photography, video, and mapping for every need.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              <div className="bg-slate-50 p-6 rounded-xl border hover:border-primary hover:shadow-md transition-all group h-full">
                <service.icon className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {service.description}
                </p>
                <span className="text-primary text-sm font-medium flex items-center gap-1">
                  Learn More <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
