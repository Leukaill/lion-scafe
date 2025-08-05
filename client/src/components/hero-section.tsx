import lionLogo from "@assets/509248693_18059664560223974_3939236321042090081_n_1754404764662.jpg";

export default function HeroSection() {
  const scrollToMenu = () => {
    const element = document.getElementById("menu");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-testid="hero-section"
    >
      {/* Background Image */}
      <div className="absolute inset-0 bg-gradient-to-br from-lion-cream/90 to-lion-orange/20"></div>
      <img
        src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
        alt="Elegant café interior"
        className="absolute inset-0 w-full h-full object-cover"
        data-testid="hero-background"
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <img
            src={lionLogo}
            alt="Lion's Café & Bakery Logo"
            className="mx-auto h-32 w-32 rounded-full shadow-2xl border-4 border-white object-cover"
            data-testid="hero-logo"
          />
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair font-bold text-white mb-6 drop-shadow-lg">
          Lion's Café & Bakery
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-4 font-crimson italic">
          Pride of Peace of Mind
        </p>
        <p className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
          Where artisan craftsmanship meets premium coffee culture. Experience the finest baked goods and specialty beverages in an atmosphere of refined elegance.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={scrollToMenu}
            className="bg-lion-orange hover:bg-lion-orange/90 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            data-testid="button-explore-menu"
          >
            Explore Our Menu
          </button>
          <button
            onClick={scrollToContact}
            className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 border-2 border-white/30"
            data-testid="button-visit-store"
          >
            Visit Our Store
          </button>
        </div>
      </div>
    </section>
  );
}
