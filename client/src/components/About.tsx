import { ShieldCheck, Zap, Users, CheckCircle2 } from "lucide-react";
import droneOpImg from "@assets/generated_images/drone_operator_with_gear.png";

export default function About() {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={droneOpImg} 
                alt="MIM Drones Pilot" 
                className="w-full h-full object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-dots-pattern opacity-20" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
          </div>

          <div className="lg:w-1/2 order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              About MIM Drones
            </h2>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed mb-8">
              <p>
                MIM Drones is a Tallahassee-based drone services company specializing in real estate, construction, land, and local business aerials. We help realtors, investors, builders, and brands see their projects from a new angle.
              </p>
              <p>
                From clean listing photos and dynamic reels to roof inspections, construction tracking, and land overview maps, we deliver visuals and data you can actually use. We combine cinematic storytelling with practical technical precision.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="text-primary h-6 w-6 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-foreground">FAA Part 107 Certified</h4>
                  <p className="text-sm text-muted-foreground">Licensed & legal operations</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-primary h-6 w-6 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-foreground">Fully Insured</h4>
                  <p className="text-sm text-muted-foreground">Liability coverage included</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Zap className="text-primary h-6 w-6 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-foreground">Fast Delivery</h4>
                  <p className="text-sm text-muted-foreground">Quick turnaround on most shoots</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="text-primary h-6 w-6 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-foreground">Clear Communication</h4>
                  <p className="text-sm text-muted-foreground">Simple onboarding process</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
