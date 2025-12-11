import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Drone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string, path: string) => {
    setIsMobileMenuOpen(false);
    
    if (path === "/services") {
      setLocation("/services");
      window.scrollTo(0, 0);
      return;
    }

    if (path === "/") {
      if (location !== "/") {
        setLocation("/");
        // Allow time for navigation before scrolling
        setTimeout(() => {
          const element = document.getElementById(id);
          if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
          } else {
             window.scrollTo(0, 0);
          }
        }, 100);
      } else {
        const element = document.getElementById(id);
        if (element) {
          const offset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        } else {
           window.scrollTo(0, 0);
        }
      }
    }
  };

  const navLinks = [
    { name: "Home", id: "home", path: "/" },
    { name: "About", id: "about", path: "/" },
    { name: "Services", id: "services", path: "/services" },
    { name: "Industries", id: "industries", path: "/" },
    { name: "Our Work", id: "portfolio", path: "/" },
    { name: "Gear", id: "certifications", path: "/" },
    { name: "Testimonials", id: "testimonials", path: "/" },
  ];

  // Determine text color based on page and scroll state
  // On Services page (white bg), text should be dark always unless scrolled? 
  // Actually Services page might have a header. Let's assume white bg for services page header for now or standard transparent.
  // If on /services, maybe default to dark text if no hero image there?
  // Let's stick to the transparent-to-white behavior.
  
  const isHomePage = location === "/";
  const textColorClass = isHomePage && !isScrolled ? "text-white" : "text-foreground";
  const logoColorClass = isHomePage && !isScrolled ? "text-white group-hover:text-primary" : "text-primary";

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled || !isHomePage
          ? "bg-white/95 backdrop-blur-md shadow-sm py-3 border-border/50"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => handleNavClick("home", "/")}
        >
          <Drone className={cn("h-8 w-8 transition-colors", logoColorClass)} />
          <span className={cn(
            "text-xl font-heading font-bold tracking-tight transition-colors",
            isHomePage && !isScrolled ? "text-white" : "text-foreground"
          )}>
            MIM Drones
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.id, link.path)}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary relative group",
                isHomePage && !isScrolled ? "text-white/90" : "text-foreground/80"
              )}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
            </button>
          ))}
          <Button 
            className="bg-primary hover:bg-primary/90 text-white font-medium shadow-lg shadow-primary/20 rounded-full px-6"
            onClick={() => handleNavClick("contact", "/")}
          >
            Get a Quote
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isHomePage && !isScrolled ? "text-white" : "text-foreground"} />
          ) : (
            <Menu className={isHomePage && !isScrolled ? "text-white" : "text-foreground"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t animate-in slide-in-from-top-5">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.id, link.path)}
                className="text-left text-foreground/80 font-medium py-3 border-b border-border/50 last:border-0 hover:text-primary text-lg"
              >
                {link.name}
              </button>
            ))}
            <Button 
              className="w-full bg-primary hover:bg-primary/90 text-lg py-6 mt-2 rounded-xl shadow-lg shadow-primary/20"
              onClick={() => handleNavClick("contact", "/")}
            >
              Get a Quote
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
