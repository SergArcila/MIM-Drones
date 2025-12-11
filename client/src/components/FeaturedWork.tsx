import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import golfEstateImg from "@assets/generated_images/golf_course_estate_aerial.png";
import constructionSiteImg from "@assets/generated_images/large_construction_site_aerial.png";
import landMappingImg from "@assets/generated_images/land_acreage_mapping_aerial.png";

const featuredProjects = [
  {
    image: golfEstateImg,
    category: "Residential Estate",
    location: "Golden Eagle, Tallahassee",
    description: "High-impact aerial photos and cinematic motion shots showcasing a golf course community listing from every angle."
  },
  {
    image: constructionSiteImg,
    category: "Construction Progress",
    location: "Southwood Development",
    description: "Regular drone flights capturing site progression, helping builders and owners track milestones visually."
  },
  {
    image: landMappingImg,
    category: "Land & Mapping",
    location: "North Florida Acreage",
    description: "Aerial overview and mapping of a multi-acre parcel, highlighting access roads, tree coverage, and nearby features."
  }
];

export default function FeaturedWork() {
  const scrollToPortfolio = () => {
    const element = document.getElementById("portfolio");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="featured-work" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Featured Work
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-lg text-muted-foreground">
            A glimpse at recent flights and projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg mb-6 aspect-[4/3] bg-gray-100">
                <img 
                  src={project.image} 
                  alt={project.category} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {project.category}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    {project.location}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-white rounded-full px-8 transition-colors"
            onClick={scrollToPortfolio}
          >
            View More Work
          </Button>
        </div>
      </div>
    </section>
  );
}
