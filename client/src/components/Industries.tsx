import { motion } from "framer-motion";

const industries = [
  {
    title: "Residential & Commercial Real Estate",
    description: "Aerial photos, video, and reels to help properties stand out."
  },
  {
    title: "Builders & Construction",
    description: "Progress documentation, site overview imagery, and mapping for your projects."
  },
  {
    title: "Land, Farms & Acreage",
    description: "Wide-area coverage, mapping, and content for land listings and agricultural properties."
  },
  {
    title: "Local Businesses & Venues",
    description: "Aerial visuals for gyms, dealerships, churches, schools, event venues, and more."
  },
  {
    title: "Marketing & Productions",
    description: "Drone footage to integrate into brand videos, campaigns, and creative projects."
  },
  {
    title: "Consulting & Custom Projects",
    description: "Support for permitting, flight planning, and specialized aerial needs."
  }
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-800/30 skew-x-12 transform translate-x-20 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="mb-16 border-l-4 border-primary pl-6">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Industries & Use Cases
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl">
            We adapt our aerial solutions to fit the specific needs of diverse industries across North Florida.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {industries.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="flex items-baseline gap-4 mb-3 border-b border-slate-700 pb-3 group-hover:border-primary transition-colors duration-300">
                <span className="text-3xl font-bold text-slate-700 group-hover:text-primary transition-colors">
                  0{index + 1}
                </span>
                <h3 className="text-xl font-bold font-heading">
                  {item.title}
                </h3>
              </div>
              <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
