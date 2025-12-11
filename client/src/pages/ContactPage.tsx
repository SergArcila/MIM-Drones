import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SEO, { LocalBusinessSchema } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  serviceType: z.string().min(1, "Please select a service"),
  location: z.string().min(2, "Project location is required"),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to submit");
      return response.json();
    },
    onSuccess: () => {
      setIsSubmitted(true);
      reset();
      toast({
        title: "Request Sent!",
        description: "We'll get back to you within 24 hours.",
      });
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SEO
        title="Contact MIM Drones | Tallahassee Drone Services"
        description="Contact MIM Drones for drone photography, video, inspections, and mapping in Tallahassee and North Florida."
        canonicalUrl="https://mimdrones.com/contact"
      />
      <LocalBusinessSchema />
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <Breadcrumb items={[
            { label: "Contact" }
          ]} />

          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6 text-center">
              Contact MIM Drones
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 text-center max-w-2xl mx-auto">
              Ready to capture your property from a new perspective? Fill out the form below or give us a call. We respond to all inquiries within 24 hours.
            </p>

            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                {isSubmitted ? (
                  <div className="bg-primary/5 border border-primary/20 rounded-2xl p-12 text-center">
                    <CheckCircle className="h-16 w-16 text-primary mx-auto mb-6" />
                    <h2 className="text-2xl font-bold mb-4">Thank You!</h2>
                    <p className="text-muted-foreground mb-6">
                      We've received your request and will get back to you within 24 hours. 
                      Check your email for a confirmation.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)} variant="outline">
                      Send Another Request
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Your Name *</Label>
                        <Input
                          id="name"
                          {...register("name")}
                          placeholder="John Smith"
                          className="mt-2"
                          data-testid="input-name"
                        />
                        {errors.name && (
                          <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          {...register("email")}
                          placeholder="john@example.com"
                          className="mt-2"
                          data-testid="input-email"
                        />
                        {errors.email && (
                          <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          {...register("phone")}
                          placeholder="(786) 203-9240"
                          className="mt-2"
                          data-testid="input-phone"
                        />
                        {errors.phone && (
                          <p className="text-sm text-red-500 mt-1">{errors.phone.message}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="serviceType">Service Interested In *</Label>
                        <Select onValueChange={(value) => setValue("serviceType", value)}>
                          <SelectTrigger className="mt-2" data-testid="select-service">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="residential">Real Estate Photography</SelectItem>
                            <SelectItem value="inspection">Roof & Inspection</SelectItem>
                            <SelectItem value="construction">Construction Progress</SelectItem>
                            <SelectItem value="mapping">Land & Mapping</SelectItem>
                            <SelectItem value="business">Business & Branding</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.serviceType && (
                          <p className="text-sm text-red-500 mt-1">{errors.serviceType.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="location">Project Location *</Label>
                      <Input
                        id="location"
                        {...register("location")}
                        placeholder="Address or neighborhood (e.g., Southwood, Tallahassee)"
                        className="mt-2"
                        data-testid="input-location"
                      />
                      {errors.location && (
                        <p className="text-sm text-red-500 mt-1">{errors.location.message}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="message">Project Details (Optional)</Label>
                      <Textarea
                        id="message"
                        {...register("message")}
                        placeholder="Tell us about your project - property type, timeline, special requirements, etc."
                        className="mt-2 min-h-[120px]"
                        data-testid="input-message"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg"
                      disabled={mutation.isPending}
                      data-testid="button-submit"
                    >
                      {mutation.isPending ? (
                        "Sending..."
                      ) : (
                        <>
                          <Send className="mr-2 h-5 w-5" />
                          Send Request
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>

              <div className="space-y-8">
                <div className="bg-card p-6 rounded-xl border">
                  <h3 className="font-bold text-lg mb-4">Contact Information</h3>
                  
                  <div className="space-y-4">
                    <a 
                      href="tel:7862039240" 
                      className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Phone</p>
                        <p className="font-medium text-foreground">(786) 203-9240</p>
                      </div>
                    </a>

                    <a 
                      href="mailto:Miamiinteriorsmedia@gmail.com" 
                      className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="font-medium text-foreground">Miamiinteriorsmedia@gmail.com</p>
                      </div>
                    </a>

                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Service Area</p>
                        <p className="font-medium text-foreground">Tallahassee & North Florida</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-xl border">
                  <h3 className="font-bold text-lg mb-3">Service Area</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    We serve Tallahassee and surrounding areas including:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Leon County</li>
                    <li>• Wakulla County</li>
                    <li>• Gadsden County</li>
                    <li>• Jefferson County</li>
                    <li>• Thomasville, GA area</li>
                  </ul>
                  <p className="text-sm text-muted-foreground mt-4 italic">
                    Travel included within 25 miles of downtown Tallahassee. Additional travel fees may apply beyond.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
