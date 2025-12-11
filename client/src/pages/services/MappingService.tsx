import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SEO, { ServiceSchema, LocalBusinessSchema } from "@/components/SEO";
import { Link } from "wouter";
import { Map, Ruler, TreePine, FileImage, CheckCircle, ArrowRight } from "lucide-react";

export default function MappingService() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SEO
        title="Land & Mapping Drone Services in Tallahassee | MIM Drones"
        description="Drone mapping and land overview services in Tallahassee and North Florida. Orthomosaic maps, land marketing visuals, and site overviews."
        canonicalUrl="https://mimdrones.com/services/drone-mapping-tallahassee"
      />
      <ServiceSchema
        name="Land & Mapping Drone Services"
        description="Aerial mapping and land overview services for landowners, developers, and investors in Tallahassee."
        url="https://mimdrones.com/services/drone-mapping-tallahassee"
      />
      <LocalBusinessSchema />
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <Breadcrumb items={[
            { label: "Services", href: "/services" },
            { label: "Land & Mapping" }
          ]} />

          <article className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Land & Mapping Drone Services in Tallahassee
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Visualize your land from above with professional aerial mapping and overview services. From simple marketing imagery to detailed orthomosaic maps, we help landowners, developers, and investors see the full picture.
            </p>

            <div className="grid md:grid-cols-4 gap-4 mb-12">
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <Map className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Orthomosaic</h3>
                <p className="text-xs text-muted-foreground mt-1">Detailed 2D maps</p>
              </div>
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <Ruler className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Accurate</h3>
                <p className="text-xs text-muted-foreground mt-1">High-resolution output</p>
              </div>
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <TreePine className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Land Features</h3>
                <p className="text-xs text-muted-foreground mt-1">Trees, clearings, water</p>
              </div>
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <FileImage className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Deliverables</h3>
                <p className="text-xs text-muted-foreground mt-1">Multiple formats</p>
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">What is an Orthomosaic Map?</h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              An orthomosaic is a highly detailed, geometrically corrected aerial image created by stitching together hundreds of individual drone photos. Unlike a single aerial photo, an orthomosaic provides a <strong>true bird's-eye view</strong> where every point is positioned accurately—meaning you can measure distances, calculate areas, and see features in their correct locations.
            </p>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              For landowners in <strong>Leon County</strong>, <strong>Wakulla County</strong>, <strong>Jefferson County</strong>, and throughout North Florida, orthomosaic maps are invaluable for understanding exactly what you own. See tree lines, cleared areas, wetlands, ponds, roads, and structures all in one cohesive, scalable image.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Use Cases for Aerial Land Mapping</h2>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Land Listings & Marketing</strong>
                  <p className="text-muted-foreground">Give potential buyers a comprehensive view of acreage listings. Show timber, pasture, waterfront, and improvements clearly.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Development Planning</strong>
                  <p className="text-muted-foreground">Developers use orthomosaic maps to plan lot layouts, road access, and utility routing before breaking ground.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Investment Due Diligence</strong>
                  <p className="text-muted-foreground">Investors purchasing land remotely can assess properties thoroughly with detailed aerial imagery.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Farm & Timber Management</strong>
                  <p className="text-muted-foreground">Agricultural landowners use aerial maps to monitor crops, plan harvests, and manage forest resources.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Estate & Family Property</strong>
                  <p className="text-muted-foreground">Document family land holdings, create visual records for estate planning, or share with family members.</p>
                </div>
              </li>
            </ul>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Simple Aerial Overviews</h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Not every project requires a full orthomosaic. For smaller parcels or marketing purposes, a set of <strong>high-altitude aerial photos</strong> showing the full property may be all you need. We offer simple land overview packages that provide beautiful, comprehensive imagery without the complexity of full mapping.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Tallahassee & North Florida Coverage</h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              We serve landowners throughout the Tallahassee metro and surrounding counties. Whether your property is near <strong>Lake Talquin</strong>, out past <strong>Crawfordville</strong>, up toward <strong>Thomasville</strong>, or anywhere in Leon, Wakulla, Gadsden, or Jefferson County, we can map it. Travel is included within 25 miles of downtown Tallahassee, with reasonable travel fees for properties further out.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Land & Mapping Packages</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-card p-6 rounded-xl border shadow-sm">
                <h3 className="font-bold text-lg mb-2">Basic Site Map</h3>
                <p className="text-2xl font-bold text-primary mb-4">$300+</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Up to 5 acres</li>
                  <li>• 2D orthomosaic aerial map</li>
                  <li>• High-res export</li>
                  <li>• Planning & marketing use</li>
                </ul>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm">
                <h3 className="font-bold text-lg mb-2">Large Parcel Mapping</h3>
                <p className="text-2xl font-bold text-primary mb-4">Custom Quote</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 5+ acres</li>
                  <li>• Full orthomosaic coverage</li>
                  <li>• Multiple export formats</li>
                  <li>• Contact us for pricing</li>
                </ul>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border mt-12">
              <h2 className="text-2xl font-bold mb-4">Map Your Land</h2>
              <p className="text-muted-foreground mb-6">
                Get a clear aerial view of your property. Whether you're selling, developing, or just want to see what you own, we can help.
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
                <Link href="/services/drone-construction-progress-tallahassee" className="text-primary hover:underline flex items-center gap-1">
                  Construction Progress <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/services/drone-real-estate-photography-tallahassee" className="text-primary hover:underline flex items-center gap-1">
                  Real Estate Photography <ArrowRight className="h-4 w-4" />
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
