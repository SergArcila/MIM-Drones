import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SEO, { ServiceSchema, LocalBusinessSchema } from "@/components/SEO";
import { Link } from "wouter";
import { Shield, Eye, FileImage, Zap, CheckCircle, ArrowRight } from "lucide-react";

export default function RoofInspectionService() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SEO
        title="Drone Roof Inspection in Tallahassee | MIM Drones"
        description="Drone roof and exterior inspections in Tallahassee for homeowners, realtors, and investors. High-resolution images without climbing on the roof."
        canonicalUrl="https://mimdrones.com/services/drone-roof-inspection-tallahassee"
      />
      <ServiceSchema
        name="Drone Roof & Exterior Inspections"
        description="Safe, detailed drone roof inspections for homeowners, realtors, and investors in Tallahassee."
        url="https://mimdrones.com/services/drone-roof-inspection-tallahassee"
      />
      <LocalBusinessSchema />
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <Breadcrumb items={[
            { label: "Services", href: "/services" },
            { label: "Drone Roof Inspection" }
          ]} />

          <article className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Drone Roof & Exterior Inspections in Tallahassee
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Get a complete visual overview of any roof—safely from the ground. Our drone roof inspections provide high-resolution imagery of every plane, penetration, and potential problem area without anyone climbing a ladder.
            </p>

            <div className="grid md:grid-cols-4 gap-4 mb-12">
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <Shield className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Safer</h3>
                <p className="text-xs text-muted-foreground mt-1">No climbing required</p>
              </div>
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <Zap className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Faster</h3>
                <p className="text-xs text-muted-foreground mt-1">15-20 min on site</p>
              </div>
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <Eye className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Detailed</h3>
                <p className="text-xs text-muted-foreground mt-1">High-res imagery</p>
              </div>
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <FileImage className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Documented</h3>
                <p className="text-xs text-muted-foreground mt-1">Organized folders</p>
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Why Choose Drone Roof Inspections?</h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Traditional roof inspections require someone to physically climb onto the roof—which poses safety risks, can potentially damage shingles, and takes significant time. Drone inspections eliminate these concerns while delivering <strong>more comprehensive coverage</strong> than a person walking on a roof could ever achieve.
            </p>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              In Tallahassee, where <strong>Florida storms, intense summer heat, and aging roofs</strong> are common concerns, regular aerial inspections help homeowners and property managers stay ahead of problems. Our drones capture every angle—valleys, ridges, flashing, gutters, and areas around penetrations like vents, skylights, and chimneys.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Who Uses Drone Roof Inspections?</h2>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Homeowners</strong>
                  <p className="text-muted-foreground">Document roof condition before or after storm season, track wear over time, or prepare for insurance claims</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Real Estate Agents & Buyers</strong>
                  <p className="text-muted-foreground">Quick visual due diligence during home purchases without waiting for a full roofing contractor visit</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Investors & Property Managers</strong>
                  <p className="text-muted-foreground">Assess multiple properties efficiently, especially for out-of-town investors managing Tallahassee rentals</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Insurance & Claims</strong>
                  <p className="text-muted-foreground">Provide visual documentation for insurance purposes or dispute resolution</p>
                </div>
              </li>
            </ul>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">What You Receive</h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              After every drone roof inspection, we deliver a complete set of high-resolution images organized into clearly labeled folders. Photos are grouped by roof section—front slope, rear slope, east/west sides, and close-ups of any areas of concern. You'll receive files suitable for sharing with roofers, insurance adjusters, or keeping for your records.
            </p>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              For properties with complex roof lines—multi-level homes in Killearn Lakes, large commercial buildings, or historic structures in downtown Tallahassee—our systematic approach ensures nothing is missed.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Roof Inspection Packages</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-card p-6 rounded-xl border shadow-sm">
                <h3 className="font-bold text-lg mb-2">Standard Roof Photo</h3>
                <p className="text-2xl font-bold text-primary mb-4">$250</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Up to ~2,500 sq ft roof</li>
                  <li>• 30+ high-resolution photos</li>
                  <li>• All major planes & penetrations</li>
                  <li>• Organized labeled folders</li>
                </ul>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm">
                <h3 className="font-bold text-lg mb-2">Extended Inspection</h3>
                <p className="text-2xl font-bold text-primary mb-4">$350</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Larger or complex roofs</li>
                  <li>• 50+ high-resolution photos</li>
                  <li>• Roof + exterior elements</li>
                  <li>• Simple PDF photo summary</li>
                </ul>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border mt-12">
              <h2 className="text-2xl font-bold mb-4">Need a Roof Inspection?</h2>
              <p className="text-muted-foreground mb-6">
                Get detailed aerial imagery of your roof without the hassle or risk of climbing. Same-day availability for urgent requests.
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
