import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters").max(100),
  companyName: z.string().max(100).optional().or(z.literal("")),
  email: z.string().email("Invalid email address").max(255).optional().or(z.literal("")),
  phone: z.string().max(20).optional().or(z.literal("")),
  country: z.string().min(1, "Please select a country"),
  productCategory: z.string().min(1, "Please select a product category"),
  message: z.string().max(1000).optional(),
}).refine((data) => data.email || data.phone, {
  message: "Either email or phone number is required",
  path: ["email"],
});

type FormData = z.infer<typeof formSchema>;

const countries = [
  "India", "United States", "United Kingdom", "Canada", "Australia",
  "Germany", "France", "UAE", "Saudi Arabia", "Singapore", "Malaysia",
  "South Africa", "Nigeria", "Kenya", "Other"
];

const productCategories = [
  "TENS Therapy Equipment",
  "Ultrasound Therapy Equipment",
  "LASER Therapy Equipment",
  "Interferential Therapy (IFT)",
  "Special Therapy Equipment",
  "Multiple Products / Other"
];

const InquiryForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      country: "",
      productCategory: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast({
      title: "Request Submitted!",
      description: "We'll get back to you within 24 hours.",
    });
    
    form.reset();
    setIsSubmitting(false);
  };

  return (
    <section id="inquiry" className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get a Custom Quote</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Request detailed information about our products, pricing or after sales service and get a callback
          </p>
        </div>

        {/* Form Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 md:p-10 shadow-lg">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Name Row */}
              <div className="grid sm:grid-cols-2 gap-5">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground text-sm">Full Name*</FormLabel>
                      <FormControl>
                        <Input placeholder="Dr. John Doe" className="h-12 bg-muted/30 border-0" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground text-sm">Company/Clinic Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Rx Ortho Neuro Clinic" className="h-12 bg-muted/30 border-0" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Email */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground text-sm">Work Email*</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="john@clinic.com" className="h-12 bg-muted/30 border-0" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Country & Phone Row */}
              <div className="grid sm:grid-cols-2 gap-5">
                <FormField
                  control={form.control}
                  name="country"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground text-sm">Country*</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-12 bg-muted/30 border-0">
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
                      <FormLabel className="text-muted-foreground text-sm">Phone Number / WhatsApp Number*</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="+91 98765 43210" className="h-12 bg-muted/30 border-0" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Product Category */}
              <FormField
                control={form.control}
                name="productCategory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground text-sm">Items</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-12 bg-muted/30 border-0">
                          <SelectValue placeholder="Medical Equipment Electronics" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {productCategories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Message */}
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground text-sm">Additional Notes</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Tell us about your requirements..."
                        className="min-h-[100px] bg-muted/30 border-0 resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Submit Button */}
              <Button type="submit" size="lg" className="w-full h-12 bg-primary hover:bg-primary/90 text-white rounded-lg" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Request Callback"}
              </Button>
            </form>
          </Form>

          {/* Contact Methods */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-border">
            <a
              href="tel:+919876543210"
              className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-heading transition-colors"
            >
              <Phone className="h-4 w-4 text-primary" />
              <span>+91 98765 43210</span>
            </a>
            
            <a
              href="mailto:sales@sunmedisys.com"
              className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-heading transition-colors"
            >
              <Mail className="h-4 w-4 text-primary" />
              <span>sales@sunmedisys.com</span>
            </a>
            
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-heading transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-primary" />
              <span>+91 98654 87632</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InquiryForm;
