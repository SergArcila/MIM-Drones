import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Are you FAA Part 107 certified?",
    answer: "Yes, absolutely. All our pilots hold a valid FAA Part 107 Remote Pilot Certificate, ensuring we operate legally and safely within the national airspace system."
  },
  {
    question: "How far in advance should I book?",
    answer: "We recommend booking at least 3-5 days in advance to ensure your preferred time slot, especially for weather-dependent shoots. However, we can often accommodate rush requests."
  },
  {
    question: "Can you fly near airports or downtown Tallahassee?",
    answer: "Yes, in most cases. We handle all airspace authorizations (LAANC) required to fly in controlled airspace near TLH airport. Some restricted zones may require additional waiver time."
  },
  {
    question: "What if the weather is bad on the day of my shoot?",
    answer: "Safety and image quality are our priorities. If weather (rain, high winds) prevents flying, we will reschedule your shoot for the next available slot at no extra charge."
  },
  {
    question: "Do you offer interior photos and video too?",
    answer: "Currently, we specialize in aerial exterior media. However, we can recommend excellent local partners for interior real estate photography if needed."
  },
  {
    question: "Can you create custom packages for multiple properties?",
    answer: "Yes! We offer volume discounts for realtors and investors with multiple properties. Contact us for a custom quote."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8 text-center">
          Frequently Asked Questions
        </h2>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-lg font-medium text-foreground hover:text-primary transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
