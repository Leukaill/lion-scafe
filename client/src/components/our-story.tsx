import { Award, Heart, Users, Clock } from "lucide-react";

export default function OurStory() {
  return (
    <section id="story" className="py-24 bg-gradient-to-br from-lion-cream via-white to-lion-cream/50" data-testid="our-story">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-lion-orange/10 rounded-full mb-6">
            <Heart className="text-lion-orange w-8 h-8" />
          </div>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-lion-dark mb-6">
            Our Story of Excellence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A journey of passion, craftsmanship, and community that began with a simple dream
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-center mb-20">
          <div className="space-y-8">
            <div className="space-y-6 text-lg leading-relaxed text-gray-600">
              <p className="text-xl leading-relaxed">
                Founded with a passion for artisan craftsmanship, Lion's Café & Bakery represents the perfect marriage of traditional baking techniques and modern coffee culture. Our journey began with a simple belief: that exceptional ingredients and time-honored methods create extraordinary experiences.
              </p>
              <p>
                Every morning before dawn, our master bakers begin their craft, working with imported European flours and locally sourced ingredients. Our baristas, trained in the art of espresso extraction and latte artistry, ensure each cup meets the highest standards of excellence.
              </p>
              <div className="bg-lion-orange/5 rounded-2xl p-6 border-l-4 border-lion-orange">
                <p className="font-crimson italic text-xl text-lion-dark">
                  "Pride of Peace of Mind" isn't just our motto—it's our promise to deliver consistent quality that brings comfort and joy to every visit.
                </p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800"
              alt="Master baker crafting artisan bread"
              className="rounded-3xl shadow-2xl transform hover:scale-[1.02] transition-transform duration-300"
              data-testid="img-master-baker"
            />
            <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl p-6 shadow-2xl border border-lion-orange/10">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-to-br from-lion-orange to-lion-orange-light rounded-full flex items-center justify-center">
                  <Award className="text-white" size={28} />
                </div>
                <div>
                  <div className="font-bold text-lion-dark text-lg">Award Winning</div>
                  <div className="text-gray-600">Best Local Bakery 2023</div>
                  <div className="text-lion-orange text-sm font-medium">Community Choice</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Section */}
        <div className="bg-white rounded-3xl p-12 shadow-lg border border-lion-orange/10">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center group" data-testid="stat-experience">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-lion-orange/10 rounded-full mb-4 group-hover:bg-lion-orange/20 transition-colors duration-300">
                <Clock className="text-lion-orange w-8 h-8" />
              </div>
              <div className="text-4xl font-playfair font-bold text-lion-orange mb-2">15+</div>
              <div className="text-gray-800 font-semibold text-lg">Years Experience</div>
              <div className="text-gray-600 text-sm mt-1">Serving excellence since 2009</div>
            </div>
            <div className="text-center group" data-testid="stat-customers">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-lion-orange/10 rounded-full mb-4 group-hover:bg-lion-orange/20 transition-colors duration-300">
                <Users className="text-lion-orange w-8 h-8" />
              </div>
              <div className="text-4xl font-playfair font-bold text-lion-orange mb-2">50k+</div>
              <div className="text-gray-800 font-semibold text-lg">Happy Customers</div>
              <div className="text-gray-600 text-sm mt-1">And counting every day</div>
            </div>
            <div className="text-center group" data-testid="stat-items">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-lion-orange/10 rounded-full mb-4 group-hover:bg-lion-orange/20 transition-colors duration-300">
                <Heart className="text-lion-orange w-8 h-8" />
              </div>
              <div className="text-4xl font-playfair font-bold text-lion-orange mb-2">100+</div>
              <div className="text-gray-800 font-semibold text-lg">Daily Fresh Items</div>
              <div className="text-gray-600 text-sm mt-1">Baked fresh every morning</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
