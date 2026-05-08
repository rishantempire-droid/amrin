import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateQuote } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building2 } from "lucide-react";

const quoteSchema = z.object({
  product: z.string().min(2, "Product name is required"),
  quantity: z.coerce.number().min(1, "Quantity must be at least 1"),
  originCountry: z.string().min(2, "Origin is required"),
  destinationCountry: z.string().min(2, "Destination is required"),
  shippingMethod: z.enum(["sea", "air", "express"]),
  contactName: z.string().min(2, "Name is required"),
  contactEmail: z.string().email("Invalid email"),
});

export default function Quote() {
  const { toast } = useToast();
  const createQuote = useCreateQuote();
  
  const form = useForm<z.infer<typeof quoteSchema>>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      product: "",
      quantity: 1,
      originCountry: "China",
      destinationCountry: "India",
      shippingMethod: "sea",
      contactName: "",
      contactEmail: "",
    },
  });

  const onSubmit = (values: z.infer<typeof quoteSchema>) => {
    createQuote.mutate({ data: values }, {
      onSuccess: (data) => {
        toast({
          title: "Quote Request Received",
          description: `We will process your request (ID: ${data.id}) and reply within 24 hours.`,
        });
        form.reset();
      },
      onError: () => {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to submit quote request. Please try again.",
        });
      }
    });
  };

  return (
    <div className="w-full min-h-screen pt-24 bg-[#F9F6EE]">
      <section className="bg-[#142334] py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-white">Request a <span className="text-[#C9AD98]">Quote</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">Partner with Amrin Global for transparent pricing, optimized routing, and uncompromised reliability.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="bg-white p-8 md:p-12 border border-[#EAE3E0] shadow-xl">
            <div className="flex items-center mb-8 border-b border-[#EAE3E0] pb-6">
              <Building2 className="text-[#C9AD98] mr-4" size={32} />
              <div>
                <h2 className="text-2xl font-serif font-bold text-[#142334]">Commercial Details</h2>
                <p className="text-gray-500 text-sm">Provide details for an accurate logistics estimate.</p>
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="product"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[#142334] font-bold">Commodity / Product</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. Industrial Machinery" {...field} className="rounded-none border-[#EAE3E0] focus-visible:ring-[#C9AD98]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[#142334] font-bold">Quantity (Units/CBM)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} className="rounded-none border-[#EAE3E0] focus-visible:ring-[#C9AD98]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="originCountry"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[#142334] font-bold">Origin</FormLabel>
                        <FormControl>
                          <Input {...field} className="rounded-none border-[#EAE3E0] focus-visible:ring-[#C9AD98]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="destinationCountry"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[#142334] font-bold">Destination</FormLabel>
                        <FormControl>
                          <Input {...field} className="rounded-none border-[#EAE3E0] focus-visible:ring-[#C9AD98]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="shippingMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[#142334] font-bold">Preferred Transit Mode</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="rounded-none border-[#EAE3E0] focus:ring-[#C9AD98]">
                              <SelectValue placeholder="Select mode" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="rounded-none border-[#EAE3E0]">
                            <SelectItem value="sea">Sea Freight (FCL/LCL)</SelectItem>
                            <SelectItem value="air">Air Freight</SelectItem>
                            <SelectItem value="express">Express Courier</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="border-t border-[#EAE3E0] pt-6 mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="contactName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[#142334] font-bold">Contact Name</FormLabel>
                        <FormControl>
                          <Input {...field} className="rounded-none border-[#EAE3E0] focus-visible:ring-[#C9AD98]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="contactEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[#142334] font-bold">Corporate Email</FormLabel>
                        <FormControl>
                          <Input type="email" {...field} className="rounded-none border-[#EAE3E0] focus-visible:ring-[#C9AD98]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="pt-6 text-center">
                  <Button 
                    type="submit" 
                    className="w-full md:w-auto bg-[#142334] hover:bg-[#1a2d42] text-white rounded-none px-12 py-6 uppercase tracking-widest text-sm font-bold"
                    disabled={createQuote.isPending}
                  >
                    {createQuote.isPending ? "Submitting..." : "Submit Inquiry"}
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </section>
    </div>
  );
}
