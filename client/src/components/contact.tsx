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
    <section id="contact" className="py-20 bg-lion-cream" data-testid="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-lion-dark mb-6">
            Visit Our Premium Location
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the Lion's difference in our beautifully designed space where every detail reflects our commitment to excellence
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-playfair font-semibold text-lion-dark mb-6">Location & Hours</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <MapPin className="text-lion-orange mt-1" size={20} />
                  <div>
                    <div className="font-semibold text-lion-dark">123 Artisan Avenue</div>
                    <div className="text-gray-600">Downtown District, City, State 12345</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="text-lion-orange mt-1" size={20} />
                  <div>
                    <div className="font-semibold text-lion-dark">(555) 123-LION</div>
                    <div className="text-gray-600">Call for reservations & catering</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Mail className="text-lion-orange mt-1" size={20} />
                  <div>
                    <div className="font-semibold text-lion-dark">hello@lionscafebakery.com</div>
                    <div className="text-gray-600">We'd love to hear from you</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-playfair font-semibold text-lion-dark mb-6">Operating Hours</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center" data-testid="hours-weekday">
                  <span className="text-gray-700">Monday - Friday</span>
                  <span className="font-semibold text-lion-dark">6:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between items-center" data-testid="hours-saturday">
                  <span className="text-gray-700">Saturday</span>
                  <span className="font-semibold text-lion-dark">7:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between items-center" data-testid="hours-sunday">
                  <span className="text-gray-700">Sunday</span>
                  <span className="font-semibold text-lion-dark">7:00 AM - 7:00 PM</span>
                </div>
              </div>
              <div className="mt-6 p-4 bg-lion-cream rounded-xl">
                <div className="text-sm text-gray-600 flex items-start">
                  <Clock className="text-lion-orange mr-2 mt-0.5 flex-shrink-0" size={16} />
                  Fresh pastries available daily starting at opening time. Weekend brunch specials served until 2:00 PM.
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-playfair font-semibold text-lion-dark mb-6">Connect With Us</h3>
              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className="w-12 h-12 bg-lion-orange hover:bg-lion-orange/90 rounded-full flex items-center justify-center text-white transition-colors duration-200"
                  data-testid="social-instagram"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href="#" 
                  className="w-12 h-12 bg-lion-orange hover:bg-lion-orange/90 rounded-full flex items-center justify-center text-white transition-colors duration-200"
                  data-testid="social-facebook"
                >
                  <Facebook size={20} />
                </a>
                <a 
                  href="#" 
                  className="w-12 h-12 bg-lion-orange hover:bg-lion-orange/90 rounded-full flex items-center justify-center text-white transition-colors duration-200"
                  data-testid="social-twitter"
                >
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-playfair font-semibold text-lion-dark mb-6">Send Us a Message</h3>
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
