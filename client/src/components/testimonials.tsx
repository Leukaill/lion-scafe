import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Food Blogger",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      rating: 5,
      text: "Lion's Café has become my sanctuary. Their almond croissants are absolutely divine, and the coffee is consistently exceptional. The ambiance makes it perfect for both work and relaxation."
    },
    {
      name: "Marcus Rodriguez",
      role: "Local Business Owner",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      rating: 5,
      text: "I've been coming here for three years, and the quality never disappoints. The baristas know my order by heart, and their sourdough bread is the best in the city. Truly a community gem."
    },
    {
      name: "Emily Chen",
      role: "University Student",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b142?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      rating: 5,
      text: "The perfect study spot! Great Wi-Fi, comfortable seating, and their seasonal lattes are incredible. The mobile app makes ordering so convenient between classes."
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={16}
        className={`${
          index < rating ? 'fill-lion-orange text-lion-orange' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-white" data-testid="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-lion-dark mb-6">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover why Lion's Café & Bakery has become a beloved part of our community
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-lion-cream rounded-2xl p-8 relative shadow-lg hover:shadow-xl transition-shadow duration-300"
              data-testid={`testimonial-${index}`}
            >
              <Quote className="text-lion-orange/30 absolute top-6 right-6" size={32} />
              
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                  data-testid={`testimonial-image-${index}`}
                />
                <div>
                  <h4 className="font-semibold text-lion-dark text-lg">{testimonial.name}</h4>
                  <p className="text-gray-600">{testimonial.role}</p>
                  <div className="flex mt-1">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 leading-relaxed italic">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-lion-orange/10 rounded-full px-6 py-3">
            <Star className="fill-lion-orange text-lion-orange" size={20} />
            <span className="text-lion-dark font-semibold">4.9/5 Average Rating</span>
            <span className="text-gray-600">• 500+ Reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}