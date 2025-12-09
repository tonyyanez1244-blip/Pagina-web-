function About() {
  try {
    const features = [
      { icon: 'coffee', title: 'Café de Especialidad', desc: 'Selección premium de granos y métodos de extracción profesional' },
      { icon: 'dog', title: 'Pet-Friendly', desc: 'Espacio cómodo y seguro para disfrutar con tus mascotas' },
      { icon: 'heart', title: 'Ambiente Acogedor', desc: 'Diseñado para que pases momentos memorables' },
      { icon: 'chef-hat', title: 'Preparaciones Artesanales', desc: 'Cada bebida preparada con dedicación y expertise' }
    ];

    return (
      <section id="nosotros" className="py-20 bg-gradient-to-b from-white to-amber-50" data-name="about" data-file="components/About.js">
        <div className="container mx-auto px-4">
          <h2 className="section-title">Bienvenido a Ximton</h2>
          <p className="text-center text-xl text-[var(--text-light)] mb-16 max-w-3xl mx-auto">
            Somos más que una cafetería. Somos un espacio donde el amor por el café de especialidad se encuentra con el amor por las mascotas.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="text-center p-6 rounded-2xl bg-[var(--secondary-color)] card-hover animate-slide-up"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-2xl flex items-center justify-center animate-pulse-slow">
                  <div className={`icon-${feature.icon} text-3xl text-[var(--primary-color)]`}></div>
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-[var(--text-light)]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('About component error:', error);
    return null;
  }
}