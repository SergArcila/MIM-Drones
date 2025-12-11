import { Link } from "wouter";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const blogPosts = [
  {
    slug: "how-drone-photos-help-sell-homes-faster-in-tallahassee",
    title: "How Drone Photos Help Sell Homes Faster in Tallahassee",
    excerpt: "Learn why aerial photography is essential for real estate listings in today's market.",
    category: "Real Estate"
  },
  {
    slug: "drone-roof-inspections-vs-traditional-inspections-tallahassee",
    title: "Drone vs Traditional Roof Inspections",
    excerpt: "Compare the benefits of aerial roof inspections to traditional methods.",
    category: "Inspections"
  },
  {
    slug: "guide-to-drone-construction-progress-photos-in-tallahassee",
    title: "Guide to Construction Progress Photos",
    excerpt: "How builders and developers use regular drone documentation.",
    category: "Construction"
  }
];

export default function BlogTeaser() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            From the Blog
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Tips, insights, and guides on drone services in Tallahassee and North Florida.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <article className="bg-white p-6 rounded-xl border shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                <span className="text-xs font-bold uppercase tracking-wide text-primary mb-3">
                  {post.category}
                </span>
                <h3 className="font-bold text-lg mb-3 hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground flex-1">
                  {post.excerpt}
                </p>
                <div className="mt-4 text-primary text-sm font-medium flex items-center gap-1">
                  Read More <ArrowRight className="h-4 w-4" />
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/blog">
            <Button variant="outline" className="px-8">
              View All Articles
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
