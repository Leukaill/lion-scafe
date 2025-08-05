import { Star, Leaf } from "lucide-react";

export default function MenuHighlights() {
  const bakeryItems = [
    {
      name: "Classic Croissants",
      description: "Buttery, flaky perfection with 72-hour fermentation",
      price: "$4.50",
      popular: true
    },
    {
      name: "Sourdough Artisan Loaf",
      description: "Traditional fermentation with organic flour",
      price: "$8.00",
      organic: true
    },
    {
      name: "Danish Pastries",
      description: "Selection of fruit and cream-filled delicacies",
      price: "$5.25"
    },
    {
      name: "Almond Croissants",
      description: "House-made almond cream and toasted almonds",
      price: "$6.75",
      popular: true
    },
    {
      name: "Seasonal Tarts",
      description: "Fresh fruit tarts with vanilla pastry cream",
      price: "$7.50"
    }
  ];

  const coffeeItems = [
    {
      name: "Signature Espresso",
      description: "Single-origin blend with notes of chocolate and caramel",
      price: "$3.25",
      popular: true
    },
    {
      name: "Cappuccino Supreme",
      description: "Perfectly steamed milk with intricate latte art",
      price: "$4.75"
    },
    {
      name: "Cold Brew Premium",
      description: "24-hour cold extraction for smooth, rich flavor",
      price: "$4.25",
      organic: true
    },
    {
      name: "Seasonal Latte",
      description: "Rotating selection of artisan-crafted flavors",
      price: "$5.50",
      popular: true
    },
    {
      name: "Pour Over Selection",
      description: "Hand-selected single origins, expertly brewed",
      price: "$6.00"
    }
  ];

  return (
    <section id="menu" className="py-24 bg-white" data-testid="menu-highlights">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-lion-orange/10 rounded-full mb-6">
            <Star className="text-lion-orange w-8 h-8" />
          </div>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-lion-dark mb-6">
            Our Signature Selection
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our carefully curated menu featuring the finest baked goods and specialty beverages, crafted with passion and perfection.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Bakery Menu */}
          <div className="bg-gradient-to-br from-lion-cream via-lion-cream to-white rounded-3xl p-10 shadow-lg border border-lion-orange/10">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-lion-orange/10 rounded-full mb-4">
                <Leaf className="text-lion-orange w-6 h-6" />
              </div>
              <h3 className="text-3xl font-playfair font-semibold text-lion-dark">
                Artisan Bakery
              </h3>
            </div>
            <div className="space-y-6">
              {bakeryItems.map((item, index) => (
                <div 
                  key={index} 
                  className="group relative bg-white/70 hover:bg-white rounded-2xl p-6 transition-all duration-300 hover:shadow-md border border-lion-orange/5"
                  data-testid={`menu-bakery-item-${index}`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="text-xl font-semibold text-lion-dark">{item.name}</h4>
                        {item.popular && (
                          <div className="flex items-center space-x-1 bg-lion-orange/10 px-2 py-1 rounded-full">
                            <Star className="text-lion-orange w-3 h-3 fill-current" />
                            <span className="text-lion-orange text-xs font-medium">Popular</span>
                          </div>
                        )}
                        {item.organic && (
                          <div className="flex items-center space-x-1 bg-green-100 px-2 py-1 rounded-full">
                            <Leaf className="text-green-600 w-3 h-3" />
                            <span className="text-green-600 text-xs font-medium">Organic</span>
                          </div>
                        )}
                      </div>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                    <span className="text-lion-orange font-bold text-xl ml-6">{item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Coffee Menu */}
          <div className="bg-white rounded-3xl p-10 shadow-lg border-2 border-lion-cream">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-lion-orange/10 rounded-full mb-4">
                <Star className="text-lion-orange w-6 h-6" />
              </div>
              <h3 className="text-3xl font-playfair font-semibold text-lion-dark">
                Specialty Coffee
              </h3>
            </div>
            <div className="space-y-6">
              {coffeeItems.map((item, index) => (
                <div 
                  key={index} 
                  className="group relative bg-lion-cream/30 hover:bg-lion-cream/50 rounded-2xl p-6 transition-all duration-300 hover:shadow-md border border-lion-orange/5"
                  data-testid={`menu-coffee-item-${index}`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="text-xl font-semibold text-lion-dark">{item.name}</h4>
                        {item.popular && (
                          <div className="flex items-center space-x-1 bg-lion-orange/10 px-2 py-1 rounded-full">
                            <Star className="text-lion-orange w-3 h-3 fill-current" />
                            <span className="text-lion-orange text-xs font-medium">Popular</span>
                          </div>
                        )}
                        {item.organic && (
                          <div className="flex items-center space-x-1 bg-green-100 px-2 py-1 rounded-full">
                            <Leaf className="text-green-600 w-3 h-3" />
                            <span className="text-green-600 text-xs font-medium">Organic</span>
                          </div>
                        )}
                      </div>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                    <span className="text-lion-orange font-bold text-xl ml-6">{item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-lion-cream to-white rounded-2xl p-8 mb-8">
            <p className="text-gray-600 text-lg mb-6">
              All items are prepared fresh daily using the finest ingredients. Dietary accommodations available upon request.
            </p>
            <button 
              className="bg-lion-orange hover:bg-lion-orange/90 text-white px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              data-testid="button-view-full-menu"
            >
              View Full Menu & Prices
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
