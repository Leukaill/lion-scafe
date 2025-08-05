import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import lionLogo from "@assets/509248693_18059664560223974_3939236321042090081_n_1754404764662.jpg";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 border-b border-gray-100 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-lg" : "bg-white/95 backdrop-blur-sm"
      }`}
      data-testid="navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <img
              src={lionLogo}
              alt="Lion's Café & Bakery Logo"
              className="h-10 w-10 rounded-full object-cover"
              data-testid="logo"
            />
            <span className="ml-3 text-xl font-playfair font-semibold text-lion-dark">
              Lion's Café & Bakery
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("home")}
              className="text-lion-dark hover:text-lion-orange transition-colors duration-200"
              data-testid="nav-home"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("menu")}
              className="text-lion-dark hover:text-lion-orange transition-colors duration-200"
              data-testid="nav-menu"
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection("story")}
              className="text-lion-dark hover:text-lion-orange transition-colors duration-200"
              data-testid="nav-story"
            >
              Our Story
            </button>
            <button
              onClick={() => scrollToSection("app")}
              className="text-lion-dark hover:text-lion-orange transition-colors duration-200"
              data-testid="nav-app"
            >
              App
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-lion-dark hover:text-lion-orange transition-colors duration-200"
              data-testid="nav-testimonials"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-lion-dark hover:text-lion-orange transition-colors duration-200"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-lion-dark hover:text-lion-orange"
              data-testid="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-4 py-4 space-y-3">
              <button
                onClick={() => scrollToSection("home")}
                className="block w-full text-left text-lion-dark hover:text-lion-orange transition-colors duration-200"
                data-testid="mobile-nav-home"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("menu")}
                className="block w-full text-left text-lion-dark hover:text-lion-orange transition-colors duration-200"
                data-testid="mobile-nav-menu"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection("story")}
                className="block w-full text-left text-lion-dark hover:text-lion-orange transition-colors duration-200"
                data-testid="mobile-nav-story"
              >
                Our Story
              </button>
              <button
                onClick={() => scrollToSection("app")}
                className="block w-full text-left text-lion-dark hover:text-lion-orange transition-colors duration-200"
                data-testid="mobile-nav-app"
              >
                App
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="block w-full text-left text-lion-dark hover:text-lion-orange transition-colors duration-200"
                data-testid="mobile-nav-testimonials"
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left text-lion-dark hover:text-lion-orange transition-colors duration-200"
                data-testid="mobile-nav-contact"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
