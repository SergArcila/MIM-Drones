import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SEO, { ServiceSchema, LocalBusinessSchema } from "@/components/SEO";
import { Link } from "wouter";
import { Camera, Video, MapPin, Clock, CheckCircle, ArrowRight } from "lucide-react";

export default function RealEstateService() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SEO
        title="Real Estate Drone Photography in Tallahassee | MIM Drones"
        description="Aerial real estate photography and video in Tallahassee. Capture listings with drone photos, cinematic video tours, and neighborhood context for MLS and social media."
        canonicalUrl="https://mimdrones.com/services/drone-real-estate-photography-tallahassee"
      />
      <ServiceSchema
        name="Real Estate Drone Photography & Video"
        description="Professional aerial photography and video for real estate listings in Tallahassee and North Florida."
        url="https://mimdrones.com/services/drone-real-estate-photography-tallahassee"
      />
      <LocalBusinessSchema />
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <Breadcrumb items={[
            { label: "Services", href: "/services" },
            { label: "Real Estate Drone Photography" }
          ]} />

          <article className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Real Estate Drone Photography & Video in Tallahassee
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              In Tallahassee's competitive real estate market, aerial photography gives your listings the edge they need to stand out. Professional drone photos and videos showcase properties from perspectives that ground-level shots simply can't match.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
                <Camera className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-bold text-lg mb-2">Aerial Photos</h3>
                <p className="text-sm text-muted-foreground">High-resolution images from multiple angles and elevations</p>
              </div>
              <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
                <Video className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-bold text-lg mb-2">Cinematic Video</h3>
                <p className="text-sm text-muted-foreground">Smooth flyover videos perfect for social media and MLS</p>
              </div>
              <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
                <Clock className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-bold text-lg mb-2">Fast Turnaround</h3>
                <p className="text-sm text-muted-foreground">24-48 hour delivery on most projects</p>
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Why Aerial Photography Helps Sell Homes Faster</h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Listings with aerial photography receive up to 68% more views than those without. In Tallahassee neighborhoods like <strong>Southwood</strong>, <strong>Killearn Estates</strong>, <strong>Golden Eagle</strong>, and <strong>Betton Hills</strong>, drone photography highlights the unique features that make each property special—from sprawling lots and mature trees to proximity to parks, schools, and downtown.
            </p>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              For waterfront properties on Lake Jackson, Lake Talquin, or along the St. Marks River, aerial shots capture the full scope of water views and dock access that buyers crave. Acreage listings in Leon County and surrounding areas benefit tremendously from overhead perspectives that show property boundaries, clearings, and land features.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Types of Aerial Shots We Capture</h2>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Front Elevation</strong>
                  <p className="text-muted-foreground">Classic aerial view showcasing the home's facade, landscaping, and curb appeal</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Neighborhood Context</strong>
                  <p className="text-muted-foreground">Wider shots showing proximity to amenities, parks, and community features</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Backyard & Outdoor Living</strong>
                  <p className="text-muted-foreground">Pool, patio, outdoor kitchen, and entertainment areas from above</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Lot Lines & Acreage</strong>
                  <p className="text-muted-foreground">Overhead views that help buyers understand property boundaries and land</p>
                </div>
              </li>
            </ul>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Perfect for Every Platform</h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Our aerial media is optimized for wherever you market your listings. We deliver files ready for <strong>MLS uploads</strong>, <strong>Zillow</strong>, <strong>Realtor.com</strong>, and other listing sites. We also create vertical reels sized perfectly for <strong>Instagram</strong>, <strong>TikTok</strong>, and <strong>Facebook Stories</strong>—because that's where today's buyers are scrolling.
            </p>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Whether you're listing a starter home in Midtown Tallahassee or a luxury estate in Ox Bottom, professional drone photography elevates your marketing and attracts more qualified buyers.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Our Real Estate Packages</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-card p-6 rounded-xl border shadow-sm">
                <h3 className="font-bold text-lg mb-2">Aerial Essentials</h3>
                <p className="text-2xl font-bold text-primary mb-4">$175</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Up to 15 edited aerial photos</li>
                  <li>• Front, rear & neighborhood shots</li>
                  <li>• Color correction & sky enhancement</li>
                  <li>• 24-48 hour delivery</li>
                </ul>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm border-primary">
                <div className="text-xs font-bold text-primary mb-2">MOST POPULAR</div>
                <h3 className="font-bold text-lg mb-2">Aerial + Social Reel</h3>
                <p className="text-2xl font-bold text-primary mb-4">$275</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Everything in Aerial Essentials</li>
                  <li>• 30-45 sec vertical reel (9:16)</li>
                  <li>• Perfect for Instagram/TikTok</li>
                  <li>• Music & basic text labels</li>
                </ul>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border mt-12">
              <h2 className="text-2xl font-bold mb-4">Ready to Elevate Your Listings?</h2>
              <p className="text-muted-foreground mb-6">
                Get professional drone photography for your next Tallahassee listing. Fast turnaround, competitive pricing, and stunning results.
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
                <Link href="/services/drone-business-branding-tallahassee" className="text-primary hover:underline flex items-center gap-1">
                  Business & Branding Aerials <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/services/drone-mapping-tallahassee" className="text-primary hover:underline flex items-center gap-1">
                  Land & Mapping Services <ArrowRight className="h-4 w-4" />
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
