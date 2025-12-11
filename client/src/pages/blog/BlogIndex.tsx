import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SEO, { LocalBusinessSchema } from "@/components/SEO";
import { Link } from "wouter";
import { ArrowRight, Calendar } from "lucide-react";

const blogPosts = [
  {
    slug: "how-drone-photos-help-sell-homes-faster-in-tallahassee",
    title: "How Drone Photos Help Sell Homes Faster in Tallahassee",
    excerpt: "Learn how drone real estate photography can help Tallahassee agents attract more buyers, get more showings, and stand out in the local market.",
    date: "December 5, 2024",
    category: "Real Estate"
  },
  {
    slug: "drone-roof-inspections-vs-traditional-inspections-tallahassee",
    title: "Drone Roof Inspections vs. Traditional Inspections in Tallahassee",
    excerpt: "Compare drone roof inspections to traditional methods in Tallahassee. Learn when aerial inspections make sense for homeowners, realtors, and investors.",
    date: "November 28, 2024",
    category: "Inspections"
  },
  {
    slug: "guide-to-drone-construction-progress-photos-in-tallahassee",
    title: "Guide to Drone Construction Progress Photos in Tallahassee",
    excerpt: "A complete guide to using drone construction progress photos in Tallahassee. Learn how builders and owners can benefit from regular aerial documentation.",
    date: "November 15, 2024",
    category: "Construction"
  }
];

export default function BlogIndex() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SEO
        title="MIM Drones Blog | Drone Tips & Aerial Insights for Tallahassee"
        description="Articles on drone photography, real estate marketing, inspections, and mapping in Tallahassee and North Florida."
        canonicalUrl="https://mimdrones.com/blog"
      />
      <LocalBusinessSchema />
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <Breadcrumb items={[
            { label: "Blog" }
          ]} />

          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              MIM Drones Blog
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
              Tips, insights, and guides on drone photography, real estate marketing, roof inspections, construction documentation, and more—all focused on the Tallahassee and North Florida market.
            </p>

            <div className="space-y-8">
              {blogPosts.map((post) => (
                <article 
                  key={post.slug}
                  className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs font-bold uppercase tracking-wide text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {post.date}
                    </span>
                  </div>
                  
                  <h2 className="text-2xl font-bold mb-3 hover:text-primary transition-colors">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="link" className="p-0 h-auto text-primary font-medium">
                      Read More <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-16 bg-slate-50 p-8 rounded-2xl border text-center">
              <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-muted-foreground mb-6">
                Have questions about drone services for your project? We're here to help.
              </p>
              <Link href="/#contact">
                <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-6">
                  Request a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
