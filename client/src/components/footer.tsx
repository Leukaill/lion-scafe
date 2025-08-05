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
    <footer className="bg-lion-dark text-white py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center mb-6">
              <img
                src={lionLogo}
                alt="Lion's Café & Bakery Logo"
                className="h-12 w-12 rounded-full object-cover"
                data-testid="footer-logo"
              />
              <span className="ml-3 text-2xl font-playfair font-bold">Lion's Café & Bakery</span>
            </div>
            <p className="text-gray-300 text-lg leading-relaxed mb-6 max-w-md">
              Where artisan craftsmanship meets premium coffee culture. Experience the pride of peace of mind with every visit.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-lion-orange hover:bg-lion-orange/90 rounded-full flex items-center justify-center transition-colors duration-200"
                data-testid="footer-instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.624 5.367 11.99 11.988 11.99s11.987-5.366 11.987-11.99C24.004 5.367 18.641.001 12.017.001zm0 21.989c-5.524 0-10.002-4.478-10.002-10.002 0-5.524 4.478-10.002 10.002-10.002s10.002 4.478 10.002 10.002c0 5.524-4.478 10.002-10.002 10.002z"/>
                  <path d="M15.196 3.904c-1.297 0-2.316 1.019-2.316 2.316v11.56c0 1.297 1.019 2.316 2.316 2.316h4.784c1.297 0 2.316-1.019 2.316-2.316V6.22c0-1.297-1.019-2.316-2.316-2.316h-4.784zm2.392 2.316c.485 0 .878.393.878.878s-.393.878-.878.878-.878-.393-.878-.878.393-.878.878-.878zm-5.576 2.316c1.85 0 3.348 1.498 3.348 3.348s-1.498 3.348-3.348 3.348-3.348-1.498-3.348-3.348 1.498-3.348 3.348-3.348zm0 1.439c-1.053 0-1.909.856-1.909 1.909s.856 1.909 1.909 1.909 1.909-.856 1.909-1.909-.856-1.909-1.909-1.909z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-lion-orange hover:bg-lion-orange/90 rounded-full flex items-center justify-center transition-colors duration-200"
                data-testid="footer-facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-lion-orange hover:bg-lion-orange/90 rounded-full flex items-center justify-center transition-colors duration-200"
                data-testid="footer-twitter"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-playfair font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection("menu")} 
                  className="text-gray-300 hover:text-lion-orange transition-colors duration-200"
                  data-testid="footer-menu-link"
                >
                  Our Menu
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("story")} 
                  className="text-gray-300 hover:text-lion-orange transition-colors duration-200"
                  data-testid="footer-story-link"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("app")} 
                  className="text-gray-300 hover:text-lion-orange transition-colors duration-200"
                  data-testid="footer-app-link"
                >
                  Mobile App
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("testimonials")} 
                  className="text-gray-300 hover:text-lion-orange transition-colors duration-200"
                  data-testid="footer-testimonials-link"
                >
                  Reviews
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("contact")} 
                  className="text-gray-300 hover:text-lion-orange transition-colors duration-200"
                  data-testid="footer-contact-link"
                >
                  Contact
                </button>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-lion-orange transition-colors duration-200">
                  Catering
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-lion-orange transition-colors duration-200">
                  Events
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-playfair font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center">
                <MapPin className="text-lion-orange mr-3" size={16} />
                123 Artisan Avenue
              </li>
              <li className="flex items-center">
                <Phone className="text-lion-orange mr-3" size={16} />
                (555) 123-LION
              </li>
              <li className="flex items-center">
                <Mail className="text-lion-orange mr-3" size={16} />
                hello@lionscafebakery.com
              </li>
              <li className="flex items-center">
                <Clock className="text-lion-orange mr-3" size={16} />
                Mon-Fri: 6AM-8PM
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Lion's Café & Bakery. All rights reserved. | 
            <a href="#" className="hover:text-lion-orange transition-colors duration-200 ml-1">Privacy Policy</a> | 
            <a href="#" className="hover:text-lion-orange transition-colors duration-200 ml-1">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
