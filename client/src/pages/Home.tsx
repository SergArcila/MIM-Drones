import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedWork from "@/components/FeaturedWork";
import About from "@/components/About";
import Services from "@/components/Services";
import Industries from "@/components/Industries";
import Portfolio from "@/components/Portfolio";
import Certifications from "@/components/Certifications";
import Testimonials from "@/components/Testimonials";
import ServiceLinks from "@/components/ServiceLinks";
import BlogTeaser from "@/components/BlogTeaser";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SEO, { LocalBusinessSchema } from "@/components/SEO";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      <SEO
        title="MIM Drones | Tallahassee Drone Services & Aerial Photography"
        description="MIM Drones provides professional drone photography, video, inspections, and mapping services in Tallahassee and North Florida. Real estate, construction, land, and business aerial media."
        canonicalUrl="https://mimdrones.com"
      />
      <LocalBusinessSchema />
      <Navbar />
      <Hero />
      <FeaturedWork />
      <About />
      <Services />
      <Industries />
      <Portfolio />
      <ServiceLinks />
      <Certifications />
      <Testimonials />
      <BlogTeaser />
      <Contact />
      <Footer />
    </div>
  );
}
