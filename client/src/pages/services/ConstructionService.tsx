import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SEO, { ServiceSchema, LocalBusinessSchema } from "@/components/SEO";
import { Link } from "wouter";
import { Building2, Calendar, Users, TrendingUp, CheckCircle, ArrowRight } from "lucide-react";

export default function ConstructionService() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SEO
        title="Construction Drone Progress in Tallahassee | MIM Drones"
        description="Track construction progress in Tallahassee with regular drone flights. Aerial documentation for builders, GCs, and owners."
        canonicalUrl="https://mimdrones.com/services/drone-construction-progress-tallahassee"
      />
      <ServiceSchema
        name="Construction Site Drone Progress"
        description="Regular aerial documentation for construction projects in Tallahassee and North Florida."
        url="https://mimdrones.com/services/drone-construction-progress-tallahassee"
      />
      <LocalBusinessSchema />
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <Breadcrumb items={[
            { label: "Services", href: "/services" },
            { label: "Construction Progress" }
          ]} />

          <article className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Construction Site Drone Progress in Tallahassee
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Document every phase of your construction project with professional aerial photography and video. Regular drone flights create a visual timeline that keeps stakeholders informed and provides valuable records for the future.
            </p>

            <div className="grid md:grid-cols-4 gap-4 mb-12">
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <Building2 className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Full Coverage</h3>
                <p className="text-xs text-muted-foreground mt-1">Entire site captured</p>
              </div>
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <Calendar className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Scheduled</h3>
                <p className="text-xs text-muted-foreground mt-1">Weekly or monthly</p>
              </div>
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <Users className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Stakeholders</h3>
                <p className="text-xs text-muted-foreground mt-1">Easy sharing</p>
              </div>
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 text-center">
                <TrendingUp className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-sm">Timeline</h3>
                <p className="text-xs text-muted-foreground mt-1">Visual milestones</p>
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Why Builders Use Drone Progress Photos</h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Construction projects involve multiple stakeholders—owners, investors, lenders, architects, subcontractors—who need to stay informed about progress. Rather than relying on phone calls and written updates, <strong>aerial progress documentation</strong> provides undeniable visual proof of where a project stands.
            </p>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              In Tallahassee's growing market, with new developments in <strong>Canopy</strong>, <strong>SouthWood</strong>, commercial projects along <strong>Thomasville Road</strong>, and residential builds throughout Leon County, drone documentation has become an essential tool for professional builders and general contractors.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Benefits of Regular Aerial Documentation</h2>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Remote Stakeholder Updates</strong>
                  <p className="text-muted-foreground">Investors, owners, or partners who can't visit the site regularly can see exactly what's happening from anywhere</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Visual Milestones</strong>
                  <p className="text-muted-foreground">Compare progress week-over-week or month-over-month with consistent aerial perspectives</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Marketing Content</strong>
                  <p className="text-muted-foreground">Use progress imagery for pre-sales, investor presentations, and company portfolios</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Dispute Resolution</strong>
                  <p className="text-muted-foreground">Dated aerial records can help resolve questions about timelines, work completed, or site conditions</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Site Planning & Safety</strong>
                  <p className="text-muted-foreground">Overhead views help project managers spot potential issues with layout, staging, or site organization</p>
                </div>
              </li>
            </ul>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Flexible Scheduling Options</h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              We offer flexible scheduling based on your project timeline and needs:
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-card p-6 rounded-xl border shadow-sm">
                <h3 className="font-bold text-lg mb-3">Weekly Flights</h3>
                <p className="text-muted-foreground text-sm">Ideal for fast-moving projects where stakeholders want frequent updates. Perfect for tight timelines or projects with remote owners.</p>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm">
                <h3 className="font-bold text-lg mb-3">Monthly Flights</h3>
                <p className="text-muted-foreground text-sm">Cost-effective option for longer-term projects. Great for documenting major milestones like foundation, framing, roofing, and completion.</p>
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Deliverables</h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Each visit includes a set of high-resolution aerial photos from multiple angles and elevations, plus a short progress video (15-45 seconds depending on package). Files are delivered digitally within 24-48 hours and organized by date for easy reference over the life of your project.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Construction Progress Packages</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-card p-6 rounded-xl border shadow-sm">
                <h3 className="font-bold text-lg mb-2">Small Site Progress</h3>
                <p className="text-2xl font-bold text-primary mb-4">$300 <span className="text-sm font-normal text-muted-foreground">/ visit</span></p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Up to 1 acre</li>
                  <li>• 20-30 aerial photos</li>
                  <li>• 15-30 sec flyover video</li>
                  <li>• Ideal for single homes</li>
                </ul>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm">
                <h3 className="font-bold text-lg mb-2">Standard Site Progress</h3>
                <p className="text-2xl font-bold text-primary mb-4">$450 <span className="text-sm font-normal text-muted-foreground">/ visit</span></p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 1-5 acre sites</li>
                  <li>• 30-40 aerial photos</li>
                  <li>• 30-45 sec progress video</li>
                  <li>• Subdivisions & commercial</li>
                </ul>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border mt-12">
              <h2 className="text-2xl font-bold mb-4">Start Documenting Your Build</h2>
              <p className="text-muted-foreground mb-6">
                Whether you're breaking ground or mid-project, it's never too late to start capturing aerial progress. Contact us to set up a schedule.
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
                <Link href="/services/drone-mapping-tallahassee" className="text-primary hover:underline flex items-center gap-1">
                  Land & Mapping <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/services/drone-roof-inspection-tallahassee" className="text-primary hover:underline flex items-center gap-1">
                  Roof Inspection <ArrowRight className="h-4 w-4" />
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
