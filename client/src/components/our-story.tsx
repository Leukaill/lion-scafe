import { Award } from "lucide-react";

export default function OurStory() {
  return (
    <section id="story" className="py-20 bg-gradient-to-br from-lion-cream to-white" data-testid="our-story">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-lion-dark mb-8">
              Our Story of Excellence
            </h2>
            <div className="space-y-6 text-lg leading-relaxed text-gray-600">
              <p>
                Founded with a passion for artisan craftsmanship, Lion's Café & Bakery represents the perfect marriage of traditional baking techniques and modern coffee culture. Our journey began with a simple belief: that exceptional ingredients and time-honored methods create extraordinary experiences.
              </p>
              <p>
                Every morning before dawn, our master bakers begin their craft, working with imported European flours and locally sourced ingredients. Our baristas, trained in the art of espresso extraction and latte artistry, ensure each cup meets the highest standards of excellence.
              </p>
              <p className="font-crimson italic text-xl text-lion-orange">
                "Pride of Peace of Mind" isn't just our motto—it's our promise to deliver consistent quality that brings comfort and joy to every visit.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-8">
              <div className="text-center" data-testid="stat-experience">
                <div className="text-3xl font-playfair font-bold text-lion-orange mb-2">15+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="text-center" data-testid="stat-customers">
                <div className="text-3xl font-playfair font-bold text-lion-orange mb-2">50k+</div>
                <div className="text-gray-600">Happy Customers</div>
              </div>
              <div className="text-center" data-testid="stat-items">
                <div className="text-3xl font-playfair font-bold text-lion-orange mb-2">100+</div>
                <div className="text-gray-600">Daily Fresh Items</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800"
              alt="Master baker crafting artisan bread"
              className="rounded-2xl shadow-2xl"
              data-testid="img-master-baker"
            />
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-xl">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-lion-orange rounded-full flex items-center justify-center">
                  <Award className="text-white" size={24} />
                </div>
                <div>
                  <div className="font-semibold text-lion-dark">Award Winning</div>
                  <div className="text-gray-600 text-sm">Best Local Bakery 2023</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
