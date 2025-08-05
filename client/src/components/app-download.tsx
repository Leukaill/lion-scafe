import { Smartphone, Star, Bell, Calendar } from "lucide-react";

export default function AppDownload() {
  const features = [
    {
      icon: Smartphone,
      title: "Quick Ordering",
      description: "Skip the line with mobile ordering and pickup notifications"
    },
    {
      icon: Star,
      title: "Loyalty Rewards",
      description: "Earn points with every purchase and unlock exclusive perks"
    },
    {
      icon: Bell,
      title: "Fresh Updates",
      description: "Get notified about new seasonal items and special offers"
    },
    {
      icon: Calendar,
      title: "Pre-ordering",
      description: "Schedule your favorites for pickup at your convenience"
    }
  ];

  return (
    <section id="app" className="py-20 bg-lion-dark relative overflow-hidden" data-testid="app-download">
      <div className="absolute inset-0 bg-gradient-to-r from-lion-orange/20 to-lion-orange-light/10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-6">
              Experience Lion's on the Go
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Download our premium app for seamless ordering, exclusive rewards, and first access to seasonal specialties. Enjoy the Lion's experience wherever you are.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4" data-testid={`app-feature-${index}`}>
                  <div className="w-12 h-12 bg-lion-orange rounded-full flex items-center justify-center flex-shrink-0">
                    <feature.icon className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-300">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-200 flex items-center justify-center space-x-3"
                data-testid="button-app-store"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-lg font-semibold">App Store</div>
                </div>
              </button>
              <button 
                className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-200 flex items-center justify-center space-x-3"
                data-testid="button-google-play"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
                <div className="text-left">
                  <div className="text-xs">Get it on</div>
                  <div className="text-lg font-semibold">Google Play</div>
                </div>
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10">
              {/* Enhanced Smartphone mockup */}
              <div className="w-80 h-[600px] mx-auto bg-gradient-to-b from-gray-900 to-black rounded-[3rem] p-3 shadow-2xl" data-testid="phone-mockup">
                {/* Phone frame details */}
                <div className="relative bg-white rounded-[2.5rem] h-full overflow-hidden">
                  {/* Status bar */}
                  <div className="h-8 bg-black rounded-t-[2.5rem] flex items-center justify-between px-6">
                    <div className="flex items-center space-x-1">
                      <div className="w-1 h-1 bg-white rounded-full"></div>
                      <div className="w-1 h-1 bg-white rounded-full"></div>
                      <div className="w-1 h-1 bg-white rounded-full"></div>
                    </div>
                    <div className="text-white text-xs font-medium">9:41</div>
                    <div className="flex items-center space-x-1">
                      <div className="w-4 h-2 bg-white rounded-sm"></div>
                    </div>
                  </div>
                  
                  {/* App header */}
                  <div className="h-16 bg-gradient-to-r from-lion-orange to-lion-orange-light flex items-center justify-center">
                    <span className="text-white font-bold text-lg">Lion's Café</span>
                  </div>
                  
                  {/* App content */}
                  <div className="flex-1 p-4 space-y-4 bg-gray-50">
                    {/* Hero banner */}
                    <div className="bg-lion-cream rounded-2xl p-4 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-lion-orange/20 rounded-full -mr-10 -mt-10"></div>
                      <h3 className="font-bold text-lion-dark mb-2">Welcome Back!</h3>
                      <p className="text-sm text-gray-600 mb-3">Your usual order is ready</p>
                      <button className="bg-lion-orange text-white px-4 py-2 rounded-lg text-sm font-semibold">
                        Reorder Now
                      </button>
                    </div>
                    
                    {/* Quick actions */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white rounded-xl p-4 shadow-sm">
                        <div className="w-8 h-8 bg-lion-orange/20 rounded-lg mb-2 flex items-center justify-center">
                          <div className="w-4 h-4 bg-lion-orange rounded-sm"></div>
                        </div>
                        <h4 className="font-semibold text-gray-800 text-sm">Order Coffee</h4>
                        <p className="text-xs text-gray-500">2 min pickup</p>
                      </div>
                      <div className="bg-white rounded-xl p-4 shadow-sm">
                        <div className="w-8 h-8 bg-lion-orange/20 rounded-lg mb-2 flex items-center justify-center">
                          <div className="w-4 h-4 bg-lion-orange rounded-sm"></div>
                        </div>
                        <h4 className="font-semibold text-gray-800 text-sm">Fresh Pastries</h4>
                        <p className="text-xs text-gray-500">Just baked</p>
                      </div>
                    </div>
                    
                    {/* Today's specials */}
                    <div className="bg-white rounded-xl p-4 shadow-sm">
                      <h4 className="font-semibold text-gray-800 mb-3">Today's Specials</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Almond Croissant</span>
                          <span className="text-sm font-semibold text-lion-orange">$6.75</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Seasonal Latte</span>
                          <span className="text-sm font-semibold text-lion-orange">$5.50</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Loyalty points */}
                    <div className="bg-gradient-to-r from-lion-orange to-lion-orange-light rounded-xl p-4 text-white">
                      <h4 className="font-semibold mb-2">Loyalty Points</h4>
                      <div className="flex justify-between items-center">
                        <span className="text-sm opacity-90">850 points</span>
                        <span className="text-sm opacity-90">150 to next reward</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                        <div className="bg-white rounded-full h-2" style={{width: '85%'}}></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Bottom navigation */}
                  <div className="h-16 bg-white border-t border-gray-200 flex items-center justify-around">
                    <div className="text-lion-orange text-xs font-semibold">Home</div>
                    <div className="text-gray-400 text-xs">Menu</div>
                    <div className="text-gray-400 text-xs">Orders</div>
                    <div className="text-gray-400 text-xs">Profile</div>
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
