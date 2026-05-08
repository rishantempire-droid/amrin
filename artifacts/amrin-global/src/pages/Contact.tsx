import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateInquiry } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { MapPin, Phone, Mail } from "lucide-react";

const inquirySchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Contact() {
  const { toast } = useToast();
  const createInquiry = useCreateInquiry();
  
  const form = useForm<z.infer<typeof inquirySchema>>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    },
  });

  const onSubmit = (values: z.infer<typeof inquirySchema>) => {
    createInquiry.mutate({ data: values }, {
      onSuccess: () => {
        toast({
          title: "Message Sent",
          description: "Our corporate team will contact you shortly.",
        });
        form.reset();
      },
      onError: () => {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to send message.",
        });
      }
    });
  };

  return (
    <div className="w-full min-h-screen pt-24 bg-[#F9F6EE]">
      <section className="bg-[#142334] py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Global <span className="text-[#C9AD98]">Presence</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">Connect with our executive team. We operate across time zones to ensure continuous supply chain momentum.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-serif font-bold text-[#142334] mb-8">Corporate Offices</h2>
                
                <div className="space-y-8">
                  <div className="flex items-start">
                    <MapPin className="text-[#C9AD98] mr-4 mt-1" size={24} />
                    <div>
                      <h3 className="font-bold text-[#142334] text-lg mb-1">Mumbai Headquarters (India)</h3>
                      <p className="text-gray-600 leading-relaxed">Level 42, World Trade Centre<br/>Cuffe Parade, Mumbai 400005<br/>Maharashtra, India</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <MapPin className="text-[#C9AD98] mr-4 mt-1" size={24} />
                    <div>
                      <h3 className="font-bold text-[#142334] text-lg mb-1">Shanghai Operations (China)</h3>
                      <p className="text-gray-600 leading-relaxed">Suite 2801, Shanghai Tower<br/>Lujiazui, Pudong<br/>Shanghai, China</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <MapPin className="text-[#C9AD98] mr-4 mt-1" size={24} />
                    <div>
                      <h3 className="font-bold text-[#142334] text-lg mb-1">Delhi NCR Branch</h3>
                      <p className="text-gray-600 leading-relaxed">Cyber Hub, Building 10<br/>DLF Phase 2, Gurugram<br/>Haryana, India</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-8 bg-[#142334] text-white">
                <h3 className="font-serif font-bold text-xl mb-6">Direct Channels</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Phone className="text-[#C9AD98] mr-4" size={20} />
                    <span>+91 22 6123 4567</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="text-[#C9AD98] mr-4" size={20} />
                    <span>corporate@amringlobal.com</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white p-8 md:p-10 border border-[#EAE3E0] shadow-xl">
              <h2 className="text-2xl font-serif font-bold text-[#142334] mb-8">Send an Inquiry</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[#142334] font-bold">Full Name</FormLabel>
                          <FormControl>
                            <Input {...field} className="rounded-none border-[#EAE3E0] focus-visible:ring-[#C9AD98]" />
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
                          <FormLabel className="text-[#142334] font-bold">Email</FormLabel>
                          <FormControl>
                            <Input type="email" {...field} className="rounded-none border-[#EAE3E0] focus-visible:ring-[#C9AD98]" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[#142334] font-bold">Company</FormLabel>
                          <FormControl>
                            <Input {...field} className="rounded-none border-[#EAE3E0] focus-visible:ring-[#C9AD98]" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[#142334] font-bold">Phone</FormLabel>
                          <FormControl>
                            <Input {...field} className="rounded-none border-[#EAE3E0] focus-visible:ring-[#C9AD98]" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[#142334] font-bold">Message</FormLabel>
                        <FormControl>
                          <Textarea rows={5} {...field} className="rounded-none border-[#EAE3E0] focus-visible:ring-[#C9AD98]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    className="w-full bg-[#142334] hover:bg-[#1a2d42] text-white rounded-none py-6 uppercase tracking-widest text-sm font-bold"
                    disabled={createInquiry.isPending}
                  >
                    {createInquiry.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
}
