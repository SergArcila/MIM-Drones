import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    quote: "Working with MIM Drones made our listing stand out instantly. The aerial photos and reel helped us attract more showings in the first week.",
    author: "Sarah Jenkins",
    role: "Realtor",
    company: "Premier Tallahassee Realty"
  },
  {
    quote: "MIM Drones has been a huge asset for our construction updates. The regular progress flights make it easy to keep owners in the loop.",
    author: "Michael Ross",
    role: "Project Manager",
    company: "Ross Construction Group"
  },
  {
    quote: "The drone footage gave us exactly what we needed for our marketing video. Professional, easy to work with, and quick turnaround.",
    author: "David Chen",
    role: "Business Owner",
    company: "Capital Fitness Center"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Real feedback from real projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <Card key={index} className="bg-secondary/20 border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-8 pb-8 px-6 flex flex-col h-full">
                <Quote className="h-10 w-10 text-primary/20 mb-6" />
                <p className="text-foreground/80 italic text-lg mb-8 flex-grow">
                  "{item.quote}"
                </p>
                <div className="mt-auto">
                  <p className="font-bold text-foreground">{item.author}</p>
                  <p className="text-sm text-primary font-medium">{item.role}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.company}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
