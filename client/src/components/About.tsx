import { ShieldCheck, Clock, CheckCircle } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Why Choose MIM Drones?
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                Based right here in Tallahassee, MIM Drones is dedicated to providing high-quality aerial solutions for the real estate, construction, and business communities of North Florida.
              </p>
              <p>
                We understand that in real estate and development, speed and quality matter. That's why we focus on fast turnarounds without compromising on the cinematic quality that makes your project stand out. Whether you need a simple roof inspection or a full marketing video production, we treat every flight with professional care.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-primary h-6 w-6" />
                <span className="font-semibold text-foreground">FAA Part 107 Certified</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-primary h-6 w-6" />
                <span className="font-semibold text-foreground">Fully Insured</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="text-primary h-6 w-6" />
                <span className="font-semibold text-foreground">24-48 Hour Turnaround</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-primary h-6 w-6" />
                <span className="font-semibold text-foreground">Upfront Pricing</span>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-sm font-medium text-muted-foreground">
                <span className="text-accent font-bold">Service Area:</span> Serving Tallahassee, Leon County, and nearby areas in North Florida.
              </p>
            </div>
          </div>
          
          <div className="lg:w-1/2 relative">
            <div className="aspect-video rounded-2xl bg-gray-100 overflow-hidden shadow-2xl relative z-10">
               {/* Placeholder for an about image or video - using a pattern for now if no image */}
               <div className="w-full h-full bg-slate-800 flex items-center justify-center text-white/20">
                  <span className="text-6xl font-bold">MIM</span>
               </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-full h-full rounded-2xl border-2 border-primary/30 z-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
