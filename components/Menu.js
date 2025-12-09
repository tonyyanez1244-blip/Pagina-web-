function Menu() {
  try {
    const menuItems = [
      { name: 'Flat White', desc: 'Espresso con microespuma de leche cremosa', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=400&q=80', price: '$55' },
      { name: 'Cappuccino', desc: 'Espresso, leche vaporizada y espuma', image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=400&q=80', price: '$50.00' },
      { name: 'Latte', desc: 'Espresso suave con leche cremosa', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=80', price: '$65.00' },
      { name: 'Cold Brew', desc: 'Café filtrado en frío, suave y refrescante', image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?auto=format&fit=crop&w=400&q=80', price: '$90.00' },
      { name: 'Espresso', desc: 'Shot puro de café concentrado', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=400&q=80', price: '$40.00' },
      { name: 'Mocha', desc: 'Espresso con chocolate y leche vaporizada', image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=400&q=80', price: '$75.00' }
    ];

    return (
      <section id="menu" className="py-20 bg-gradient-to-br from-orange-100 via-amber-100 to-yellow-50" data-name="menu" data-file="components/Menu.js">
        <div className="container mx-auto px-4">
          <h2 className="section-title">Nuestro Menú</h2>
          <p className="text-center text-xl text-[var(--text-light)] mb-16">
            Bebidas de especialidad preparadas con pasión
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {menuItems.map((item, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl shadow-lg card-hover overflow-hidden animate-fade-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="h-48 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold">{item.name}</h3>
                    <span className="text-2xl font-bold text-[var(--accent-color)]">{item.price}</span>
                  </div>
                  <p className="text-[var(--text-light)]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Menu component error:', error);
    return null;
  }
}