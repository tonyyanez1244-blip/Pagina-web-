function PetMenu() {
  try {
    const petItems = [
      { name: 'Gelatina de Pollo con Verdura', desc: 'Nutritiva y deliciosa, hecha con ingredientes frescos', icon: 'beef' },
      { name: 'Galletas Especiales', desc: 'Horneadas con amor, perfectas para tu mascota', icon: 'cookie' },
      { name: 'Postres con Crema Batida', desc: 'Crema especial para mascotas, segura y deliciosa', icon: 'ice-cream-cone' }
    ];

    return (
      <section id="mascotas" className="py-20 bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-100" data-name="pet-menu" data-file="components/PetMenu.js">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-[var(--secondary-color)] rounded-full mb-6 animate-zoom-in">
              <div className="icon-dog text-4xl text-[var(--primary-color)] animate-pulse-slow"></div>
            </div>
            <h2 className="section-title">Menú para Mascotas</h2>
            <p className="text-xl text-[var(--text-light)] max-w-2xl mx-auto">
              Porque tu mejor amigo también merece disfrutar. Todos nuestros productos son seguros y nutritivos.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {petItems.map((item, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-[var(--secondary-color)] to-white p-8 rounded-3xl shadow-xl card-hover text-center animate-bounce-in"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-white rounded-2xl flex items-center justify-center shadow-md">
                  <div className={`icon-${item.icon} text-4xl text-[var(--accent-color)]`}></div>
                </div>
                <h3 className="text-2xl font-bold mb-3">{item.name}</h3>
                <p className="text-[var(--text-light)]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('PetMenu component error:', error);
    return null;
  }
}