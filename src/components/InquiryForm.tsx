import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address").max(255).optional().or(z.literal("")),
  country: z.string().min(1, "Please select a country"),
  phone: z.string().min(1, "Phone number is required").max(20),
  productOfInterest: z.string().optional(),
  additionalDetails: z.string().max(1000).optional()
});

type FormData = z.infer<typeof formSchema>;

const countries = [
  "India", "United States", "United Kingdom", "Canada", "Australia", 
  "Germany", "France", "UAE", "Saudi Arabia", "Singapore", 
  "Malaysia", "South Africa", "Nigeria", "Kenya", "Other"
];

const products = [
  "Physiotherapy Equipment",
  "Rehabilitation Devices", 
  "Diagnostic Equipment",
  "Therapy Machines",
  "Medical Furniture",
  "Fitness Equipment",
  "Other"
];

const companyInfo = [
  { icon: MapPin, label: "Address", value: "New Delhi, India" },
  { icon: Mail, label: "Email", value: "query@sunmedisys.com", href: "mailto:query@sunmedisys.com" },
  { icon: MessageCircle, label: "WhatsApp", value: "+91 9811567982", href: "https://wa.me/919811567982" },
  { icon: Phone, label: "Phone", value: "+91 9354797576", href: "tel:+919354797576" },
];

const InquiryForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      country: "",
      phone: "",
      productOfInterest: "",
      additionalDetails: ""
    }
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast({
      title: "Quote Request Submitted!",
      description: "We'll get back to you within 24 hours."
    });
    form.reset();
    setIsSubmitting(false);
  };

  return (
    <section id="inquiry" className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-heading mb-4">
              Get a Custom Quote
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Are you a distributor or a clinic owner? Fill out the form below for our B2B catalog and bulk pricing
            </p>
          </div>

          {/* Main Content - Two Column Layout */}
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Company Info Column */}
            <div className="lg:col-span-2 bg-primary rounded-2xl p-8 text-primary-foreground">
              <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
              <p className="text-primary-foreground/80 mb-8 text-sm">
                Reach out to us directly or fill the form and we'll get back to you promptly.
              </p>

              <div className="space-y-6">
                {companyInfo.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-primary-foreground/70">{item.label}</p>
                      {item.href ? (
                        <a 
                          href={item.href} 
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="font-medium hover:underline"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Decorative Element */}
              <div className="mt-12 pt-8 border-t border-primary-foreground/20">
                <p className="text-sm text-primary-foreground/70">
                  Business Hours
                </p>
                <p className="font-medium">Mon - Sat: 9:00 AM - 6:00 PM IST</p>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-3 bg-background rounded-2xl p-8 shadow-sm border border-border/50">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  {/* Full Name & Email Row */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name <span className="text-destructive">*</span></FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Work Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@company.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Country & Phone Row */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="country"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Country <span className="text-destructive">*</span></FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select country" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {countries.map((country) => (
                                <SelectItem key={country} value={country}>
                                  {country}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone / WhatsApp <span className="text-destructive">*</span></FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="+91 98765 43210" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Product of Interest */}
                  <FormField
                    control={form.control}
                    name="productOfInterest"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Product of Interest</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a product category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {products.map((product) => (
                              <SelectItem key={product} value={product}>
                                {product}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Additional Details */}
                  <FormField
                    control={form.control}
                    name="additionalDetails"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Additional Details</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about your requirements, quantity needed, or any specific questions..."
                            className="min-h-[100px] resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Submit Button */}
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full rounded-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Request Quote"}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting, you agree to our{" "}
                    <a href="#" className="text-primary hover:underline">Privacy Policy</a>
                  </p>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InquiryForm;
