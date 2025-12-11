import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SEO, { LocalBusinessSchema } from "@/components/SEO";
import { Link, useLocation } from "wouter";

const pricingCategories = [
  {
    title: "Residential Real Estate",
    packages: [
      {
        name: "MIM Aerial Essentials",
        price: "$175",
        unit: "/ listing",
        features: [
          "Up to 15 edited aerial photos",
          "Front, rear, and neighborhood context",
          "Basic color correction & sky enhancement",
          "Delivery within 24–48 hours"
        ]
      },
      {
        name: "Aerial + Social Reel",
        price: "$275",
        unit: "/ listing",
        popular: true,
        features: [
          "Everything in Aerial Essentials",
          "30–45 sec vertical reel (9:16)",
          "For Instagram / TikTok / Shorts",
          "Simple music & basic text labels"
        ]
      },
      {
        name: "Premium Listing Aerials",
        price: "$375+",
        unit: "",
        features: [
          "Up to 25 edited aerial photos",
          "60–75 sec horizontal highlight video",
          "1 vertical reel included",
          "Great for luxury, acreage, farms, or lakefront properties"
        ]
      }
    ]
  },
  {
    title: "Roof & Inspections",
    packages: [
      {
        name: "Standard Roof Photo",
        price: "$250",
        unit: "",
        features: [
          "Up to ~2,500 sq ft roof",
          "30+ high-resolution photos",
          "All major planes & penetrations",
          "Organized labeled folders"
        ]
      },
      {
        name: "Extended Inspection",
        price: "$350",
        unit: "",
        features: [
          "Larger complex roofs",
          "50+ high-resolution photos",
          "Roof + exterior elements",
          "Simple PDF photo summary"
        ]
      },
      {
        name: "Investor / Portfolio Pack",
        price: "$425",
        unit: "",
        features: [
          "Up to 2 nearby properties",
          "20–25 exterior/roof photos per property",
          "Great for out-of-town investors",
          "Same trip efficiency"
        ]
      }
    ]
  },
  {
    title: "Construction & Land",
    packages: [
      {
        name: "Small Site Progress",
        price: "$300",
        unit: "/ visit",
        features: [
          "Up to 1 acre",
          "20–30 aerial photos",
          "15–30 sec flyover video",
          "Ideal for single homes"
        ]
      },
      {
        name: "Standard Site Progress",
        price: "$450",
        unit: "/ visit",
        features: [
          "1–5 acre sites",
          "30–40 aerial photos",
          "30–45 sec progress video",
          "For subdivisions & commercial"
        ]
      },
      {
        name: "Basic Site Map",
        price: "$300+",
        unit: "",
        features: [
          "Up to 5 acres",
          "2D orthomosaic aerial map",
          "High-res export",
          "For planning & marketing"
        ]
      }
    ]
  },
  {
    title: "Business & Branding",
    packages: [
      {
        name: "Business Aerial Starter",
        price: "$325",
        unit: "",
        features: [
          "Up to 60 minutes on site",
          "15 edited aerial photos",
          "Building, parking, & signage",
          "Perfect for Google Business Profile"
        ]
      },
      {
        name: "Brand Story Aerial Video",
        price: "$650",
        unit: "",
        features: [
          "Up to 2 hours on site",
          "Aerial video + 10 edited photos",
          "60–90 sec edited brand video",
          "Licensed music & titles"
        ]
      }
    ]
  }
];

const serviceLinks: Record<string, string> = {
  "Residential Real Estate": "/services/drone-real-estate-photography-tallahassee",
  "Roof & Inspections": "/services/drone-roof-inspection-tallahassee",
  "Construction & Land": "/services/drone-construction-progress-tallahassee",
  "Business & Branding": "/services/drone-business-branding-tallahassee"
};

export default function ServicesPage() {
  const [, setLocation] = useLocation();

  const handleBookNow = () => {
    setLocation("/contact");
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      <SEO
        title="Drone Services in Tallahassee | MIM Drones"
        description="Explore all MIM Drones services in Tallahassee: real estate aerial photography, roof inspections, construction progress, land mapping, and business aerial media."
        canonicalUrl="https://mimdrones.com/services"
      />
      <LocalBusinessSchema />
      <Navbar />
      
      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6">
        <Breadcrumb items={[{ label: "Services" }]} />
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Drone Services in Tallahassee & North Florida
          </h1>
          <p className="text-lg text-muted-foreground">
            Clear deliverables and transparent pricing. No hidden fees, just professional aerial results.
          </p>
        </div>

        <div className="space-y-20">
          {pricingCategories.map((category) => (
            <div key={category.title} className="scroll-mt-24" id={category.title.toLowerCase().replace(/\s+/g, '-')}>
              <div className="text-center mb-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-3 flex items-center justify-center gap-4">
                  <span className="h-px w-8 bg-primary/30"></span>
                  {category.title}
                  <span className="h-px w-8 bg-primary/30"></span>
                </h2>
                {serviceLinks[category.title] && (
                  <Link href={serviceLinks[category.title]} className="text-primary text-sm hover:underline inline-flex items-center gap-1">
                    Learn more about this service <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                {category.packages.map((pkg) => (
                  <div 
                    key={pkg.name} 
                    className={`relative bg-card rounded-2xl p-8 border shadow-sm hover:shadow-lg transition-shadow flex flex-col ${
                      pkg.popular ? 'border-primary ring-2 ring-primary/10' : 'border-border'
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide shadow-md">
                        Most Popular
                      </div>
                    )}
                    <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                    <div className="flex items-baseline mb-6">
                      <span className="text-3xl font-bold text-foreground">{pkg.price}</span>
                      <span className="text-muted-foreground ml-2 text-sm">{pkg.unit}</span>
                    </div>
                    <ul className="space-y-4 mb-8 flex-1">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start text-sm text-muted-foreground/90">
                          <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className={`w-full py-6 text-base ${
                        pkg.popular 
                          ? 'bg-primary hover:bg-primary/90 shadow-md shadow-primary/20' 
                          : 'bg-secondary hover:bg-secondary/80 text-foreground'
                      }`}
                      onClick={handleBookNow}
                    >
                      Book This Package
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 bg-slate-50 p-10 rounded-3xl border border-border text-center max-w-4xl mx-auto">
          <h3 className="text-xl font-bold mb-6">Add-Ons & Custom Work</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-sm text-muted-foreground">
            <div className="p-4 bg-white rounded-xl shadow-sm border border-border/50">
              <span className="block font-bold text-foreground text-lg mb-1">Rush Delivery</span>
              +$75 (Same Day)
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm border border-border/50">
              <span className="block font-bold text-foreground text-lg mb-1">Raw Footage</span>
              +$75 (All Clips)
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm border border-border/50">
              <span className="block font-bold text-foreground text-lg mb-1">Twilight</span>
              +$100 / location
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm border border-border/50">
              <span className="block font-bold text-foreground text-lg mb-1">Hourly Rate</span>
              $175/hr (2hr min)
            </div>
          </div>
          <p className="mt-8 text-sm text-muted-foreground italic">
            Travel included within ~25 miles of downtown Tallahassee. Additional travel fees may apply for jobs further out.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
