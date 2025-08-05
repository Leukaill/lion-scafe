export default function MenuHighlights() {
  const bakeryItems = [
    {
      name: "Classic Croissants",
      description: "Buttery, flaky perfection with 72-hour fermentation",
      price: "$4.50"
    },
    {
      name: "Sourdough Artisan Loaf",
      description: "Traditional fermentation with organic flour",
      price: "$8.00"
    },
    {
      name: "Danish Pastries",
      description: "Selection of fruit and cream-filled delicacies",
      price: "$5.25"
    },
    {
      name: "Almond Croissants",
      description: "House-made almond cream and toasted almonds",
      price: "$6.75"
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
      price: "$3.25"
    },
    {
      name: "Cappuccino Supreme",
      description: "Perfectly steamed milk with intricate latte art",
      price: "$4.75"
    },
    {
      name: "Cold Brew Premium",
      description: "24-hour cold extraction for smooth, rich flavor",
      price: "$4.25"
    },
    {
      name: "Seasonal Latte",
      description: "Rotating selection of artisan-crafted flavors",
      price: "$5.50"
    },
    {
      name: "Pour Over Selection",
      description: "Hand-selected single origins, expertly brewed",
      price: "$6.00"
    }
  ];

  return (
    <section id="menu" className="py-20 bg-white" data-testid="menu-highlights">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-lion-dark mb-6">
            Our Signature Selection
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our carefully curated menu featuring the finest baked goods and specialty beverages
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Bakery Menu */}
          <div className="bg-lion-cream rounded-2xl p-8">
            <h3 className="text-3xl font-playfair font-semibold text-lion-dark mb-8 text-center">
              Artisan Bakery
            </h3>
            <div className="space-y-6">
              {bakeryItems.map((item, index) => (
                <div 
                  key={index} 
                  className="flex justify-between items-start border-b border-lion-orange/20 pb-4 last:border-b-0"
                  data-testid={`menu-bakery-item-${index}`}
                >
                  <div>
                    <h4 className="text-xl font-semibold text-lion-dark">{item.name}</h4>
                    <p className="text-gray-600 mt-1">{item.description}</p>
                  </div>
                  <span className="text-lion-orange font-semibold text-lg">{item.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Coffee Menu */}
          <div className="bg-white border-2 border-lion-cream rounded-2xl p-8">
            <h3 className="text-3xl font-playfair font-semibold text-lion-dark mb-8 text-center">
              Specialty Coffee
            </h3>
            <div className="space-y-6">
              {coffeeItems.map((item, index) => (
                <div 
                  key={index} 
                  className="flex justify-between items-start border-b border-lion-orange/20 pb-4 last:border-b-0"
                  data-testid={`menu-coffee-item-${index}`}
                >
                  <div>
                    <h4 className="text-xl font-semibold text-lion-dark">{item.name}</h4>
                    <p className="text-gray-600 mt-1">{item.description}</p>
                  </div>
                  <span className="text-lion-orange font-semibold text-lg">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button 
            className="bg-lion-orange hover:bg-lion-orange/90 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            data-testid="button-view-full-menu"
          >
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}
