import { CheckCircle2, Award, Shield, FileCheck } from "lucide-react";

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-secondary/30 border-y border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Certifications & Gear
          </h2>
          <p className="text-lg text-muted-foreground">
            Built on safe operations and professional tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 max-w-5xl mx-auto">
          {/* Certifications Column */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-primary">
              <Shield className="h-6 w-6" />
              Safety & Compliance
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-border/50">
                <Award className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground">FAA Part 107 Remote Pilot</h4>
                  <p className="text-sm text-muted-foreground mt-1">Certified for commercial drone operations.</p>
                </div>
              </li>
              <li className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-border/50">
                <FileCheck className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground">Liability Insurance</h4>
                  <p className="text-sm text-muted-foreground mt-1">Full coverage for every project flight.</p>
                </div>
              </li>
              <li className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-border/50">
                <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground">Airspace Authorization</h4>
                  <p className="text-sm text-muted-foreground mt-1">LAANC coordination for controlled airspace.</p>
                </div>
              </li>
              <li className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-border/50">
                <Shield className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground">Safety Protocols</h4>
                  <p className="text-sm text-muted-foreground mt-1">Strict pre-flight and on-site procedures.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Gear Column */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-primary">
              <span className="text-2xl">📷</span>
              Professional Gear
            </h3>
            <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl h-full">
              <div className="space-y-6">
                <div className="border-l-2 border-primary pl-4">
                  <h4 className="font-bold text-lg mb-1">4K & 5.4K Cinema Drones</h4>
                  <p className="text-slate-400 text-sm">High-bitrate video and 20MP stills with 3-axis stabilization.</p>
                </div>
                <div className="border-l-2 border-primary pl-4">
                  <h4 className="font-bold text-lg mb-1">High Dynamic Range</h4>
                  <p className="text-slate-400 text-sm">Advanced sensors capable of capturing detail in sunrise/sunset lighting conditions.</p>
                </div>
                <div className="border-l-2 border-primary pl-4">
                  <h4 className="font-bold text-lg mb-1">Redundancy Systems</h4>
                  <p className="text-slate-400 text-sm">Backup aircraft and batteries always on site to ensure job completion.</p>
                </div>
                <div className="border-l-2 border-primary pl-4">
                  <h4 className="font-bold text-lg mb-1">Ground Production</h4>
                  <p className="text-slate-400 text-sm">Complementary handheld 4K cameras for complete property walkthroughs.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
