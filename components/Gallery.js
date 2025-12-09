function Gallery() {
  try {
    const images = [
      { url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80', alt: 'Café con perro' },
      { url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80', alt: 'Preparación de café' },
      { url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80', alt: 'Interior cafetería' },
      { url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80', alt: 'Latte art' }
    ];

    return (
      <section className="py-20 bg-gradient-to-br from-amber-100 to-orange-100" data-name="gallery" data-file="components/Gallery.js">
        <div className="container mx-auto px-4">
          <h2 className="section-title mb-4">Nuestro Ambiente</h2>
          <p className="text-center text-xl text-[var(--text-light)] mb-16">
            Un vistazo a lo que te espera en Ximton
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div 
                key={index} 
                className="relative overflow-hidden rounded-2xl shadow-lg card-hover h-64 animate-fade-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <img src={image.url} alt={image.alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white font-semibold p-4">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Gallery component error:', error);
    return null;
  }
}