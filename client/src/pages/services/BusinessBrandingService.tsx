import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SEO, { ServiceSchema, LocalBusinessSchema } from "@/components/SEO";
import { Link } from "wouter";
import { Store, Video, Globe, Share2, CheckCircle, ArrowRight } from "lucide-react";

export default function BusinessBrandingService() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SEO
        title="Business & Branding Drone Services in Tallahassee | MIM Drones"
        description="Aerial media for Tallahassee businesses, venues, schools, and brands. Drone photos and video for websites, ads, and social media."
        canonicalUrl="https://mimdrones.com/services/drone-business-branding-tallahassee"
      />
      <ServiceSchema
        name="Business & Branding Drone Services"
        description="Professional aerial photography and video for Tallahassee businesses, venues, and brands."
        url="https://mimdrones.com/services/drone-business-branding-tallahassee"
      />
      <LocalBusinessSchema />
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <Breadcrumb items={[
            { label: "Services", href: "/services" },
            { label: "Business & Branding" }
          ]} />

          <article className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Drone Aerials for Tallahassee Businesses & Brands
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Make your business stand out with stunning aerial photography and video. From your Google Business Profile to website headers and social media, professional drone content elevates your brand's visual presence.
            </p>

            <div className="grid md:grid-cols-4 gap-4 mb-12">
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <Store className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Local Business</h3>
                <p className="text-xs text-muted-foreground mt-1">Storefronts & venues</p>
              </div>
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <Video className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Brand Video</h3>
                <p className="text-xs text-muted-foreground mt-1">Cinematic aerials</p>
              </div>
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <Globe className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Web Ready</h3>
                <p className="text-xs text-muted-foreground mt-1">Optimized files</p>
              </div>
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <Share2 className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Social Media</h3>
                <p className="text-xs text-muted-foreground mt-1">All formats</p>
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Stand Out in Tallahassee's Market</h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              In a competitive local market, the businesses that get noticed are the ones with the best visual content. Aerial photography and video immediately communicate <strong>professionalism, scale, and attention to detail</strong>—qualities that attract customers and build trust.
            </p>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Whether you're a car dealership on <strong>Apalachee Parkway</strong>, a wedding venue near <strong>Thomasville Road</strong>, a fitness center in <strong>Midtown</strong>, or a church serving the Tallahassee community, aerial content shows off your facility in ways ground-level photos simply can't.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Who Benefits from Business Aerial Photography?</h2>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Car Dealerships & Auto Businesses</strong>
                  <p className="text-muted-foreground">Show your full lot, service bays, and convenient location from above</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Event Venues & Wedding Locations</strong>
                  <p className="text-muted-foreground">Capture the beauty of outdoor ceremony spaces, gardens, and grounds</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Churches & Schools</strong>
                  <p className="text-muted-foreground">Welcome new members and students with impressive campus overviews</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Gyms & Fitness Centers</strong>
                  <p className="text-muted-foreground">Showcase your facility's size, parking, and outdoor amenities</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Hotels & Hospitality</strong>
                  <p className="text-muted-foreground">Give guests a preview of pools, grounds, and property features</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Retail & Shopping Centers</strong>
                  <p className="text-muted-foreground">Highlight anchor stores, parking access, and the full shopping experience</p>
                </div>
              </li>
            </ul>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Where to Use Your Aerial Content</h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Your investment in aerial photography pays dividends across every marketing channel:
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="bg-card p-4 rounded-lg border">
                <strong className="text-foreground block mb-1">Google Business Profile</strong>
                <p className="text-sm text-muted-foreground">Stand out in local search with eye-catching aerial imagery</p>
              </div>
              <div className="bg-card p-4 rounded-lg border">
                <strong className="text-foreground block mb-1">Website Headers</strong>
                <p className="text-sm text-muted-foreground">Make a powerful first impression on your homepage</p>
              </div>
              <div className="bg-card p-4 rounded-lg border">
                <strong className="text-foreground block mb-1">Social Media</strong>
                <p className="text-sm text-muted-foreground">Engaging content for Facebook, Instagram, and LinkedIn</p>
              </div>
              <div className="bg-card p-4 rounded-lg border">
                <strong className="text-foreground block mb-1">Advertising</strong>
                <p className="text-sm text-muted-foreground">Premium visuals for digital and print campaigns</p>
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Business Aerial Packages</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-card p-6 rounded-xl border shadow-sm">
                <h3 className="font-bold text-lg mb-2">Business Aerial Starter</h3>
                <p className="text-2xl font-bold text-primary mb-4">$325</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Up to 60 minutes on site</li>
                  <li>• 15 edited aerial photos</li>
                  <li>• Building, parking & signage</li>
                  <li>• Perfect for Google Business Profile</li>
                </ul>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm border-primary">
                <div className="text-xs font-bold text-primary mb-2">BEST VALUE</div>
                <h3 className="font-bold text-lg mb-2">Brand Story Aerial Video</h3>
                <p className="text-2xl font-bold text-primary mb-4">$650</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Up to 2 hours on site</li>
                  <li>• Aerial video + 10 photos</li>
                  <li>• 60-90 sec edited brand video</li>
                  <li>• Licensed music & titles</li>
                </ul>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border mt-12">
              <h2 className="text-2xl font-bold mb-4">Elevate Your Brand</h2>
              <p className="text-muted-foreground mb-6">
                Ready to show your business from a new perspective? Get professional aerial content that sets you apart from the competition.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/#contact">
                  <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-6">
                    Request a Quote
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" className="px-8 py-6">
                    View All Services
                  </Button>
                </Link>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t">
              <h3 className="font-bold mb-4">Related Services</h3>
              <div className="flex flex-wrap gap-4">
                <Link href="/services/drone-real-estate-photography-tallahassee" className="text-primary hover:underline flex items-center gap-1">
                  Real Estate Photography <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/services/drone-construction-progress-tallahassee" className="text-primary hover:underline flex items-center gap-1">
                  Construction Progress <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
