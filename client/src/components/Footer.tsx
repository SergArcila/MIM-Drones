import { Drone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Drone className="h-6 w-6 text-primary" />
              <span className="text-2xl font-heading font-bold text-white tracking-tight">
                MIM Drones
              </span>
            </div>
            <p className="text-sm max-w-xs">
              Professional aerial cinematography and technical drone services for North Florida.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm font-medium">
            <a href="#about" className="text-white hover:text-primary transition-colors">About</a>
            <a href="#services" className="text-white hover:text-primary transition-colors">Services</a>
            <a href="#portfolio" className="text-white hover:text-primary transition-colors">Our Work</a>
            <a href="#contact" className="text-white hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <p>&copy; {currentYear} MIM Drones. All rights reserved.</p>
            <p className="mt-1">Based in Tallahassee, Florida</p>
          </div>
          
          <div className="text-center md:text-right text-xs text-slate-600">
             Part of the MIM (Miami Interiors Media) family.
          </div>
        </div>
      </div>
    </footer>
  );
}
