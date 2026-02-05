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
  email: z.string().email("Invalid email address").max(255),
  country: z.string().min(1, "Please select a country"),
  phone: z.string().min(1, "Phone number is required").max(20),
  userType: z.string().min(1, "Please select an option"),
  additionalDetails: z.string().max(1000).optional(),
});

type FormData = z.infer<typeof formSchema>;

const countries = [
  "India", "United States", "United Kingdom", "Canada", "Australia",
  "Germany", "France", "UAE", "Saudi Arabia", "Singapore", "Malaysia",
  "South Africa", "Nigeria", "Kenya", "Other"
];

const userTypes = [
  "Medical Equipment Distributor",
  "Clinic / Hospital Owner",
  "Healthcare Professional",
  "Physiotherapy Center",
  "Rehabilitation Center",
  "Other"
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
      country: "",
      phone: "",
      userType: "",
      additionalDetails: "",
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
    <section id="inquiry" className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Main Form Card */}
          <div className="bg-background rounded-2xl p-8 md:p-12 shadow-sm border border-border/50">
            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-6">
                <Mail className="w-7 h-7 text-primary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-heading mb-3">
                Get a Custom Quote
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                Are you a distributor or a clinic owner? Fill out the form below for our B2B catalog and bulk pricing
              </p>
            </div>

            {/* Form */}
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Full Name & Company Row */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name*</FormLabel>
                        <FormControl>
                          <Input placeholder="Dr. John Doe" {...field} />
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
                        <FormLabel>Company / Clinic Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Alive Wellness Clinic" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Work Email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Work Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="john@clinic.com" {...field} />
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
                        <FormLabel>Country*</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a country" />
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
                        <FormLabel>Phone Number / Whatsapp Number*</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="+91 98765 43211" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* User Type */}
                <FormField
                  control={form.control}
                  name="userType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>I am a...</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select an option" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {userTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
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
                          placeholder="Tell us about your requirements..."
                          className="min-h-[100px] resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Submit Button */}
                <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Request Callback"}
                </Button>

                <p className="text-sm text-muted-foreground text-center">
                  By submitting this form you are agreeing to our{" "}
                  <a href="#" className="text-primary hover:underline">privacy policy</a>
                </p>
              </form>
            </Form>
          </div>

          {/* Contact Bar */}
          <div className="mt-6 bg-primary/5 rounded-xl py-4 px-6">
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
              <a
                href="tel:+919811567982"
                className="flex items-center gap-2 text-muted-foreground hover:text-heading transition-colors text-sm"
              >
                <Phone className="h-4 w-4" />
                <span>+91 9811567982</span>
              </a>
              
              <a
                href="mailto:inquiry@sunmedisys.com"
                className="flex items-center gap-2 text-muted-foreground hover:text-heading transition-colors text-sm"
              >
                <Mail className="h-4 w-4" />
                <span>inquiry@sunmedisys.com</span>
              </a>
              
              <a
                href="https://wa.me/919811567982"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-heading transition-colors text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span>+91 9811567982</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InquiryForm;
