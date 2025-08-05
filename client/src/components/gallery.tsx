export default function Gallery() {
  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      alt: "Premium bakery pastries display"
    },
    {
      src: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      alt: "Artisan coffee and latte art"
    },
    {
      src: "https://pixabay.com/get/g6420b3ba809d687cb5104d840f5aa211c95ab6affee41e14b0fb8e105dad1c3abb96e99d99e25fd7753de30981396054e1d92c6c1b04428aea3c87d85130482e_1280.jpg",
      alt: "Fresh artisan bread and baked goods"
    },
    {
      src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      alt: "Elegant cafe interior"
    },
    {
      src: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      alt: "Fresh artisan bread"
    },
    {
      src: "https://images.unsplash.com/photo-1442975631115-c4f7b05b8a2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      alt: "Artisan coffee preparation"
    },
    {
      src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      alt: "Premium bakery pastries display"
    },
    {
      src: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      alt: "Artisan coffee and latte art"
    }
  ];

  return (
    <section className="py-20 bg-white" data-testid="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-lion-dark mb-6">
            Gallery of Excellence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A visual journey through our artisan creations and premium café experience
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div 
              key={index} 
              className="aspect-square rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              data-testid={`gallery-image-${index}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
