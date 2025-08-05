import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: ""
  });

  const { toast } = useToast();

  const contactMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you as soon as possible.",
      });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        subject: "",
        message: ""
      });
    },
    onError: () => {
      toast({
        title: "Failed to send message",
        description: "Please try again later.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.subject || !formData.message) {
      toast({
        title: "Please fill in all fields",
        description: "All fields are required to send your message.",
        variant: "destructive",
      });
      return;
    }
    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-lion-cream via-white to-lion-cream" data-testid="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-lion-orange/10 rounded-full mb-6">
            <MapPin className="text-lion-orange w-8 h-8" />
          </div>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-lion-dark mb-6">
            Visit Our Location
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience the Lion's difference in our beautifully designed space where every detail reflects our commitment to excellence
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-10 shadow-xl border border-lion-orange/10">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-lion-orange/10 rounded-full flex items-center justify-center mr-4">
                  <MapPin className="text-lion-orange w-6 h-6" />
                </div>
                <h3 className="text-2xl font-playfair font-semibold text-lion-dark">Location & Contact</h3>
              </div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4 p-4 bg-lion-cream/30 rounded-2xl">
                  <MapPin className="text-lion-orange mt-1 flex-shrink-0" size={24} />
                  <div>
                    <div className="font-bold text-lion-dark text-lg">123 Artisan Avenue</div>
                    <div className="text-gray-600 text-sm">Downtown District, City, State 12345</div>
                    <div className="text-lion-orange text-sm font-medium mt-1">Prime downtown location</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-lion-cream/30 rounded-2xl">
                  <Phone className="text-lion-orange mt-1 flex-shrink-0" size={24} />
                  <div>
                    <div className="font-bold text-lion-dark text-lg">(555) 123-LION</div>
                    <div className="text-gray-600 text-sm">Call for reservations & catering</div>
                    <div className="text-lion-orange text-sm font-medium mt-1">Available 7 days a week</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-lion-cream/30 rounded-2xl">
                  <Mail className="text-lion-orange mt-1 flex-shrink-0" size={24} />
                  <div>
                    <div className="font-bold text-lion-dark text-lg">hello@lionscafebakery.com</div>
                    <div className="text-gray-600 text-sm">We'd love to hear from you</div>
                    <div className="text-lion-orange text-sm font-medium mt-1">Quick response guaranteed</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-xl border border-lion-orange/10">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-lion-orange/10 rounded-full flex items-center justify-center mr-4">
                  <Clock className="text-lion-orange w-6 h-6" />
                </div>
                <h3 className="text-2xl font-playfair font-semibold text-lion-dark">Operating Hours</h3>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-lion-cream/30 rounded-2xl" data-testid="hours-weekday">
                  <span className="text-gray-700 font-medium">Monday - Friday</span>
                  <span className="font-bold text-lion-dark text-lg">6:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-lion-cream/30 rounded-2xl" data-testid="hours-saturday">
                  <span className="text-gray-700 font-medium">Saturday</span>
                  <span className="font-bold text-lion-dark text-lg">7:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-lion-cream/30 rounded-2xl" data-testid="hours-sunday">
                  <span className="text-gray-700 font-medium">Sunday</span>
                  <span className="font-bold text-lion-dark text-lg">7:00 AM - 7:00 PM</span>
                </div>
              </div>
              <div className="mt-8 p-6 bg-gradient-to-r from-lion-orange/5 to-lion-orange/10 rounded-2xl border border-lion-orange/20">
                <div className="text-gray-700 flex items-start">
                  <Clock className="text-lion-orange mr-3 mt-0.5 flex-shrink-0" size={20} />
                  <div>
                    <div className="font-semibold text-lion-dark mb-1">Daily Fresh Baking</div>
                    <div className="text-sm">Fresh pastries available daily starting at opening time. Weekend brunch specials served until 2:00 PM.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-xl border border-lion-orange/10">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-lion-orange/10 rounded-full flex items-center justify-center mr-4">
                  <Instagram className="text-lion-orange w-6 h-6" />
                </div>
                <h3 className="text-2xl font-playfair font-semibold text-lion-dark">Connect With Us</h3>
              </div>
              <p className="text-gray-600 mb-6">Follow us for daily updates, behind-the-scenes content, and exclusive offers!</p>
              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className="flex-1 group bg-lion-orange/10 hover:bg-lion-orange text-lion-orange hover:text-white rounded-2xl p-4 flex items-center justify-center transition-all duration-300"
                  data-testid="social-instagram"
                >
                  <Instagram size={24} className="mr-2" />
                  <span className="font-medium">Instagram</span>
                </a>
                <a 
                  href="#" 
                  className="flex-1 group bg-lion-orange/10 hover:bg-lion-orange text-lion-orange hover:text-white rounded-2xl p-4 flex items-center justify-center transition-all duration-300"
                  data-testid="social-facebook"
                >
                  <Facebook size={24} className="mr-2" />
                  <span className="font-medium">Facebook</span>
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-10 shadow-xl border border-lion-orange/10">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-lion-orange/10 rounded-full flex items-center justify-center mr-4">
                <Mail className="text-lion-orange w-6 h-6" />
              </div>
              <h3 className="text-2xl font-playfair font-semibold text-lion-dark">Send Us a Message</h3>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-2">
                    First Name
                  </label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-lion-orange focus:border-transparent transition-colors duration-200"
                    data-testid="input-first-name"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-2">
                    Last Name
                  </label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-lion-orange focus:border-transparent transition-colors duration-200"
                    data-testid="input-last-name"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <Input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-lion-orange focus:border-transparent transition-colors duration-200"
                  data-testid="input-email"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                  Subject
                </label>
                <Select value={formData.subject} onValueChange={(value) => handleInputChange("subject", value)}>
                  <SelectTrigger 
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-lion-orange focus:border-transparent transition-colors duration-200"
                    data-testid="select-subject"
                  >
                    <SelectValue placeholder="Select a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General Inquiry</SelectItem>
                    <SelectItem value="catering">Catering Services</SelectItem>
                    <SelectItem value="events">Private Events</SelectItem>
                    <SelectItem value="feedback">Feedback</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  placeholder="Tell us how we can help you..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-lion-orange focus:border-transparent transition-colors duration-200 resize-none"
                  data-testid="textarea-message"
                />
              </div>
              <Button
                type="submit"
                disabled={contactMutation.isPending}
                className="w-full bg-lion-orange hover:bg-lion-orange/90 text-white py-4 rounded-xl font-semibold text-lg transition-colors duration-200 transform hover:scale-[1.02]"
                data-testid="button-send-message"
              >
                {contactMutation.isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
