import { Bot } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Bot className="h-6 w-6 text-primary" />
            <span className="text-xl font-heading font-bold text-white tracking-tight">
              MIM Drones
            </span>
          </div>
          
          <div className="flex flex-wrap gap-6 text-sm justify-center">
            <a href="#home" className="hover:text-primary transition-colors">Home</a>
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
            <a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <p>&copy; {currentYear} MIM Drones. All rights reserved.</p>
            <p>Based in Tallahassee, FL</p>
          </div>
          
          <div className="flex gap-6">
            <span className="cursor-pointer hover:text-slate-300">Privacy Policy</span>
            <span className="cursor-pointer hover:text-slate-300">Terms of Service</span>
          </div>
        </div>
        
        <div className="mt-8 text-center text-xs text-slate-600">
          Part of the MIM (Miami Interiors Media) family.
        </div>
      </div>
    </footer>
  );
}
