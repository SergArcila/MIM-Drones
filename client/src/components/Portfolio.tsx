import { motion } from "framer-motion";
import residentialImg from "@assets/generated_images/residential_real_estate_aerial.png";
import roofImg from "@assets/generated_images/roof_inspection_aerial.png";
import constructionImg from "@assets/generated_images/construction_progress_aerial.png";
import landImg from "@assets/generated_images/land_mapping_aerial.png";
import businessImg from "@assets/generated_images/business_branding_aerial.png";

const portfolioItems = [
  { img: residentialImg, category: "Residential Real Estate", title: "Luxury Home in Killearn" },
  { img: constructionImg, category: "Construction Progress", title: "Commercial Site Development" },
  { img: landImg, category: "Land Mapping", title: "20 Acre Parcel Survey" },
  { img: roofImg, category: "Inspection", title: "Roof Condition Report" },
  { img: businessImg, category: "Business Branding", title: "Downtown Office Complex" },
  { img: residentialImg, category: "Residential", title: "Lakefront Property" }, // Reuse for grid balance
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Recent Flights & Sample Work
          </h2>
          <p className="text-lg text-muted-foreground">
            A selection of our recent projects across Tallahassee.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <motion.div 
              key={index}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <img 
                src={item.img} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-accent text-sm font-bold uppercase tracking-wider mb-1">
                  {item.category}
                </span>
                <h3 className="text-white text-xl font-heading font-bold">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
