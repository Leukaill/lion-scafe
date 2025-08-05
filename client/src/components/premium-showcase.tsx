import { CheckCircle } from "lucide-react";

export default function PremiumShowcase() {
  return (
    <section className="py-20 bg-lion-cream" data-testid="premium-showcase">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-lion-dark mb-6">
            Artisan Excellence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Every morning, our master bakers craft exceptional pastries and our baristas prepare extraordinary coffee experiences that elevate your daily rituals.
          </p>
        </div>

        {/* Premium Bakery Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-playfair font-semibold text-lion-dark mb-4">
                Artisan Bakery
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                From flaky croissants to artisan sourdough, each baked good is crafted with precision using the finest ingredients and time-honored techniques.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-lion-orange mr-3 h-5 w-5" />
                  Fresh daily artisan breads
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-lion-orange mr-3 h-5 w-5" />
                  European-style pastries
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-lion-orange mr-3 h-5 w-5" />
                  Custom celebration cakes
                </li>
              </ul>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
              alt="Premium bakery pastries display"
              className="rounded-xl shadow-lg"
              data-testid="img-bakery-1"
            />
            <img
              src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
              alt="Fresh artisan bread"
              className="rounded-xl shadow-lg"
              data-testid="img-bakery-2"
            />
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
              alt="Premium bakery pastries display"
              className="rounded-xl shadow-lg"
              data-testid="img-bakery-3"
            />
            <img
              src="https://pixabay.com/get/gb00e2739ea93f7683f4a8c098dde092d9a9801483a36a62aee1dd5331a2cfcd390a424e8694fc034aa337b411e79c2da32c0a26fa47d10cb948aa48b5efcc322_1280.jpg"
              alt="Fresh artisan baked goods"
              className="rounded-xl shadow-lg"
              data-testid="img-bakery-4"
            />
          </div>
        </div>

        {/* Specialty Coffee Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1442975631115-c4f7b05b8a2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
              alt="Artisan coffee and latte art"
              className="rounded-xl shadow-lg"
              data-testid="img-coffee-1"
            />
            <img
              src="https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
              alt="Artisan latte art"
              className="rounded-xl shadow-lg"
              data-testid="img-coffee-2"
            />
            <img
              src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
              alt="Specialty coffee brewing"
              className="rounded-xl shadow-lg"
              data-testid="img-coffee-3"
            />
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
              alt="Artisan coffee preparation"
              className="rounded-xl shadow-lg"
              data-testid="img-coffee-4"
            />
          </div>
          <div className="order-1 md:order-2 space-y-8">
            <div>
              <h3 className="text-3xl font-playfair font-semibold text-lion-dark mb-4">
                Specialty Coffee
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Our coffee program features single-origin beans roasted to perfection, expertly prepared by certified baristas who understand the art of extraction.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-lion-orange mr-3 h-5 w-5" />
                  Single-origin specialty beans
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-lion-orange mr-3 h-5 w-5" />
                  Expert latte art & brewing
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-lion-orange mr-3 h-5 w-5" />
                  Seasonal specialty drinks
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
