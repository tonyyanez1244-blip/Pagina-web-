function BrunchMenu() {
  try {
    const brunchItems = [
      { 
        name: 'Tostadas Francesas', 
        desc: 'Pan brioche con frutos rojos, miel de maple y mantequilla', 
        image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=400&q=80', 
        price: '$145' 
      },
      { 
        name: 'Avocado Toast', 
        desc: 'Pan multigrano, aguacate fresco, huevo pochado y semillas', 
        image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=400&q=80', 
        price: '$165' 
      },
      { 
        name: 'Bagel de Salmón', 
        desc: 'Bagel artesanal con salmón ahumado, queso crema y alcaparras', 
        image: 'https://cheforopeza.com.mx/wp-content/uploads/2017/07/bagel-de-salmon-ahumado-con-alcaparras_recetas_chef-oropeza-jpg', 
        price: '$180.00' 
      },
      { 
        name: 'Bowl de Frutas', 
        desc: 'Frutas frescas de temporada, granola casera y yogurt griego', 
        image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=400&q=80', 
        price: '$105' 
      }
    ];

    return (
      <section id="brunch" className="py-20 bg-gradient-to-b from-amber-50 to-orange-50" data-name="brunch-menu" data-file="components/BrunchMenu.js">
        <div className="container mx-auto px-4">
          <h2 className="section-title">Menú Brunch</h2>
          <p className="text-center text-xl text-[var(--text-light)] mb-16">
            Platillos frescos y deliciosos para comenzar tu día
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {brunchItems.map((item, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl shadow-lg card-hover overflow-hidden animate-slide-up"
                style={{animationDelay: `${index * 0.15}s`}}
              >
                <div className="h-48 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <div className="text-center mb-2">
                    <span className="text-2xl font-bold text-[var(--primary-color)]">{item.price}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-center">{item.name}</h3>
                  <p className="text-[var(--text-light)] text-center text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('BrunchMenu component error:', error);
    return null;
  }
}