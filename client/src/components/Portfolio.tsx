import { motion } from "framer-motion";
import residentialImg from "@assets/generated_images/residential_real_estate_aerial.png";
import roofImg from "@assets/generated_images/roof_inspection_aerial.png";
import constructionImg from "@assets/generated_images/construction_progress_aerial.png";
import landImg from "@assets/generated_images/land_mapping_aerial.png";
import businessImg from "@assets/generated_images/business_branding_aerial.png";
import golfEstateImg from "@assets/generated_images/golf_course_estate_aerial.png";
import largeConstructionImg from "@assets/generated_images/large_construction_site_aerial.png";
import landMappingWideImg from "@assets/generated_images/land_acreage_mapping_aerial.png";

const portfolioItems = [
  { img: residentialImg, label: "Residential Listing" },
  { img: constructionImg, label: "Construction Site" },
  { img: landImg, label: "Land Mapping" },
  { img: businessImg, label: "Business Aerials" },
  { img: golfEstateImg, label: "Golf Course Estate" },
  { img: roofImg, label: "Roof Inspection" },
  { img: largeConstructionImg, label: "Development Project" },
  { img: landMappingWideImg, label: "Acreage Survey" },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Our Work
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto mb-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {portfolioItems.map((item, index) => (
            <motion.div 
              key={index}
              className="group relative overflow-hidden rounded-lg aspect-square cursor-pointer bg-gray-100"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <img 
                src={item.img} 
                alt={item.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                <span className="text-white font-heading font-bold text-lg border-2 border-white/80 px-4 py-2 rounded-md tracking-wide">
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
