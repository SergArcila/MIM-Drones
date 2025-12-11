import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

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
          "Great for luxury & acreage"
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
  }
];

export default function Pricing() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Transparent Packages & Pricing
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-lg text-muted-foreground">
            Clear deliverables and straightforward pricing. Custom quotes available for larger projects.
          </p>
        </div>

        <div className="space-y-16">
          {pricingCategories.map((category) => (
            <div key={category.title}>
              <h3 className="text-2xl font-bold mb-8 text-center text-primary border-b border-primary/20 pb-4 inline-block w-full">
                {category.title}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                {category.packages.map((pkg) => (
                  <div 
                    key={pkg.name} 
                    className={`relative bg-card rounded-xl p-8 border shadow-sm flex flex-col transition-all hover:shadow-md ${
                      pkg.popular ? 'border-primary ring-2 ring-primary/20' : 'border-border'
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                        Most Popular
                      </div>
                    )}
                    <h4 className="text-xl font-bold mb-2">{pkg.name}</h4>
                    <div className="flex items-baseline mb-6">
                      <span className="text-3xl font-bold text-foreground">{pkg.price}</span>
                      <span className="text-muted-foreground ml-2 text-sm">{pkg.unit}</span>
                    </div>
                    <ul className="space-y-3 mb-8 flex-1">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start text-sm text-muted-foreground">
                          <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className={`w-full py-6 text-base ${pkg.popular ? 'bg-primary hover:bg-primary/90' : 'bg-secondary hover:bg-secondary/80 text-foreground'}`}
                      onClick={scrollToContact}
                    >
                      Request This
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white p-8 rounded-xl border border-border text-center max-w-4xl mx-auto shadow-sm">
          <h4 className="text-lg font-bold mb-4">Add-Ons & Custom Work</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
            <div className="p-3 bg-secondary/50 rounded-lg">
              <span className="block font-bold text-foreground mb-1">Rush Delivery</span>
              +$75 (Same Day)
            </div>
            <div className="p-3 bg-secondary/50 rounded-lg">
              <span className="block font-bold text-foreground mb-1">Raw Footage</span>
              +$75 (All Clips)
            </div>
            <div className="p-3 bg-secondary/50 rounded-lg">
              <span className="block font-bold text-foreground mb-1">Twilight Flight</span>
              +$100 / location
            </div>
            <div className="p-3 bg-secondary/50 rounded-lg">
              <span className="block font-bold text-foreground mb-1">Hourly Rate</span>
              $175/hr (2hr min)
            </div>
          </div>
          <p className="mt-6 text-sm text-muted-foreground italic">
            Travel included within ~25 miles of downtown Tallahassee. Additional travel fees may apply for jobs further out.
          </p>
        </div>
      </div>
    </section>
  );
}
