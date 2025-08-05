import { CheckCircle, Coffee, Croissant } from "lucide-react";

export default function PremiumShowcase() {
  return (
    <section className="py-24 bg-gradient-to-br from-lion-cream via-lion-cream to-white" data-testid="premium-showcase">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-lion-orange/10 rounded-full mb-6">
            <div className="flex space-x-1">
              <Croissant className="text-lion-orange w-6 h-6" />
              <Coffee className="text-lion-orange w-6 h-6" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-lion-dark mb-6">
            Artisan Excellence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Every morning, our master bakers craft exceptional pastries and our baristas prepare extraordinary coffee experiences that elevate your daily rituals.
          </p>
        </div>

        {/* Artisan Bakery Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-8">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-lion-orange/10 rounded-full"></div>
              <h3 className="text-3xl font-playfair font-semibold text-lion-dark mb-6 relative z-10">
                Artisan Bakery
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                From flaky croissants to artisan sourdough, each baked good is crafted with precision using the finest ingredients and time-honored techniques passed down through generations.
              </p>
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-lion-orange/10">
                  <CheckCircle className="text-lion-orange mt-1 h-5 w-5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lion-dark">Fresh Daily Artisan Breads</h4>
                    <p className="text-sm text-gray-600">Baked fresh every morning using traditional methods</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-lion-orange/10">
                  <CheckCircle className="text-lion-orange mt-1 h-5 w-5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lion-dark">European-Style Pastries</h4>
                    <p className="text-sm text-gray-600">Authentic recipes from France and Italy</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-lion-orange/10">
                  <CheckCircle className="text-lion-orange mt-1 h-5 w-5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lion-dark">Custom Celebration Cakes</h4>
                    <p className="text-sm text-gray-600">Made to order for your special occasions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-6">
              <img
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                alt="Artisan bakery pastries display"
                className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:scale-[1.02]"
                data-testid="img-bakery-1"
              />
              <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                alt="European pastries selection"
                className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:scale-[1.02]"
                data-testid="img-bakery-3"
              />
            </div>
            <div className="space-y-6 mt-8">
              <img
                src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                alt="Fresh artisan bread"
                className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:scale-[1.02]"
                data-testid="img-bakery-2"
              />
              <img
                src="https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                alt="Custom celebration cakes"
                className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:scale-[1.02]"
                data-testid="img-bakery-4"
              />
            </div>
          </div>
        </div>

        {/* Specialty Coffee Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 grid grid-cols-2 gap-6">
            <div className="space-y-6 mt-8">
              <img
                src="https://images.unsplash.com/photo-1442975631115-c4f7b05b8a2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                alt="Artisan coffee and latte art"
                className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:scale-[1.02]"
                data-testid="img-coffee-1"
              />
              <img
                src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                alt="Specialty coffee brewing"
                className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:scale-[1.02]"
                data-testid="img-coffee-3"
              />
            </div>
            <div className="space-y-6">
              <img
                src="https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                alt="Artisan latte art"
                className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:scale-[1.02]"
                data-testid="img-coffee-2"
              />
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                alt="Artisan coffee preparation"
                className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:scale-[1.02]"
                data-testid="img-coffee-4"
              />
            </div>
          </div>
          <div className="order-1 md:order-2 space-y-8">
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-lion-orange/10 rounded-full"></div>
              <h3 className="text-3xl font-playfair font-semibold text-lion-dark mb-6 relative z-10">
                Specialty Coffee
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Our coffee program features single-origin beans roasted to perfection, expertly prepared by certified baristas who understand the art of extraction and flavor development.
              </p>
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-lion-orange/10">
                  <CheckCircle className="text-lion-orange mt-1 h-5 w-5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lion-dark">Single-Origin Specialty Beans</h4>
                    <p className="text-sm text-gray-600">Carefully sourced from sustainable farms worldwide</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-lion-orange/10">
                  <CheckCircle className="text-lion-orange mt-1 h-5 w-5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lion-dark">Expert Latte Art & Brewing</h4>
                    <p className="text-sm text-gray-600">Certified baristas creating perfect extractions</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-lion-orange/10">
                  <CheckCircle className="text-lion-orange mt-1 h-5 w-5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lion-dark">Seasonal Specialty Drinks</h4>
                    <p className="text-sm text-gray-600">Rotating menu featuring innovative flavor profiles</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
