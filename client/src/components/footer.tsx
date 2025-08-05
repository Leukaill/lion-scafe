import { MapPin, Phone, Mail, Clock } from "lucide-react";
import lionLogo from "@assets/509248693_18059664560223974_3939236321042090081_n_1754404764662.jpg";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-lion-dark via-lion-dark to-gray-900 text-white py-20" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center mb-8">
              <div className="relative">
                <img
                  src={lionLogo}
                  alt="Lion's Café & Bakery Logo"
                  className="h-16 w-16 rounded-full object-cover border-2 border-lion-orange/30"
                  data-testid="footer-logo"
                />
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-lion-orange rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold">L</span>
                </div>
              </div>
              <div className="ml-4">
                <span className="text-2xl font-playfair font-bold block">Lion's Café & Bakery</span>
                <span className="text-lion-orange text-sm font-medium">Pride of Peace of Mind</span>
              </div>
            </div>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-md">
              Where artisan craftsmanship meets exceptional coffee culture. Every visit promises comfort, quality, and the peace of mind that comes with true excellence.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="group w-12 h-12 bg-lion-orange/20 hover:bg-lion-orange rounded-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                data-testid="footer-instagram"
              >
                <svg className="w-6 h-6 text-lion-orange group-hover:text-white transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="group w-12 h-12 bg-lion-orange/20 hover:bg-lion-orange rounded-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                data-testid="footer-facebook"
              >
                <svg className="w-6 h-6 text-lion-orange group-hover:text-white transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="group w-12 h-12 bg-lion-orange/20 hover:bg-lion-orange rounded-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                data-testid="footer-twitter"
              >
                <svg className="w-6 h-6 text-lion-orange group-hover:text-white transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-xl font-playfair font-semibold mb-6 text-lion-orange">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <button 
                  onClick={() => scrollToSection("menu")} 
                  className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 flex items-center group"
                  data-testid="footer-menu-link"
                >
                  <span className="w-2 h-2 bg-lion-orange/50 group-hover:bg-lion-orange rounded-full mr-3 transition-colors duration-200"></span>
                  Our Menu
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("story")} 
                  className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 flex items-center group"
                  data-testid="footer-story-link"
                >
                  <span className="w-2 h-2 bg-lion-orange/50 group-hover:bg-lion-orange rounded-full mr-3 transition-colors duration-200"></span>
                  Our Story
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("app")} 
                  className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 flex items-center group"
                  data-testid="footer-app-link"
                >
                  <span className="w-2 h-2 bg-lion-orange/50 group-hover:bg-lion-orange rounded-full mr-3 transition-colors duration-200"></span>
                  Mobile App
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("testimonials")} 
                  className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 flex items-center group"
                  data-testid="footer-testimonials-link"
                >
                  <span className="w-2 h-2 bg-lion-orange/50 group-hover:bg-lion-orange rounded-full mr-3 transition-colors duration-200"></span>
                  Reviews
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("contact")} 
                  className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 flex items-center group"
                  data-testid="footer-contact-link"
                >
                  <span className="w-2 h-2 bg-lion-orange/50 group-hover:bg-lion-orange rounded-full mr-3 transition-colors duration-200"></span>
                  Contact
                </button>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 flex items-center group">
                  <span className="w-2 h-2 bg-lion-orange/50 group-hover:bg-lion-orange rounded-full mr-3 transition-colors duration-200"></span>
                  Catering
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xl font-playfair font-semibold mb-6 text-lion-orange">Contact Info</h4>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start group">
                <MapPin className="text-lion-orange mr-3 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-200" size={18} />
                <div>
                  <div className="group-hover:text-white transition-colors duration-200">123 Artisan Avenue</div>
                  <div className="text-sm text-gray-400">Downtown District</div>
                </div>
              </li>
              <li className="flex items-center group">
                <Phone className="text-lion-orange mr-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-200" size={18} />
                <span className="group-hover:text-white transition-colors duration-200">(555) 123-LION</span>
              </li>
              <li className="flex items-center group">
                <Mail className="text-lion-orange mr-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-200" size={18} />
                <span className="group-hover:text-white transition-colors duration-200">hello@lionscafebakery.com</span>
              </li>
              <li className="flex items-start group">
                <Clock className="text-lion-orange mr-3 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-200" size={18} />
                <div>
                  <div className="group-hover:text-white transition-colors duration-200">Mon-Fri: 6AM-8PM</div>
                  <div className="text-sm text-gray-400">Weekend hours vary</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700/50 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400">
              <p className="text-center md:text-left">
                © 2024 Lion's Café & Bakery. All rights reserved.
              </p>
              <p className="text-sm text-center md:text-left mt-1">
                Crafted with pride, served with excellence.
              </p>
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-lion-orange transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-lion-orange transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-lion-orange transition-colors duration-200">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
