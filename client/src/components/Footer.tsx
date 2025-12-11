import { Drone } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Drone className="h-6 w-6 text-primary" />
              <span className="text-2xl font-heading font-bold text-white tracking-tight">
                MIM Drones
              </span>
            </div>
            <p className="text-sm max-w-xs">
              Professional drone photography, video, inspections, and mapping services in Tallahassee and North Florida.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/drone-real-estate-photography-tallahassee" className="hover:text-primary transition-colors">
                  Real Estate Photography
                </Link>
              </li>
              <li>
                <Link href="/services/drone-roof-inspection-tallahassee" className="hover:text-primary transition-colors">
                  Roof Inspections
                </Link>
              </li>
              <li>
                <Link href="/services/drone-construction-progress-tallahassee" className="hover:text-primary transition-colors">
                  Construction Progress
                </Link>
              </li>
              <li>
                <Link href="/services/drone-mapping-tallahassee" className="hover:text-primary transition-colors">
                  Land & Mapping
                </Link>
              </li>
              <li>
                <Link href="/services/drone-business-branding-tallahassee" className="hover:text-primary transition-colors">
                  Business & Branding
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:7862039240" className="hover:text-primary transition-colors">
                  (786) 203-9240
                </a>
              </li>
              <li>
                <a href="mailto:Miamiinteriorsmedia@gmail.com" className="hover:text-primary transition-colors">
                  Miamiinteriorsmedia@gmail.com
                </a>
              </li>
              <li className="text-slate-500">
                Tallahassee, Florida
              </li>
            </ul>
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
