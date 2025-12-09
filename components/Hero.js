function Hero() {
  try {
    return (
      <section id="inicio" className="pt-20 min-h-screen flex items-center bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100" data-name="hero" data-file="components/Hero.js">
        <div className="container mx-auto px-4 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Café de Especialidad con tu <span className="text-[var(--accent-color)]">Mejor Amigo</span>
              </h1>
              <p className="text-xl text-[var(--text-light)]">
                Disfruta de nuestras preparaciones artesanales en un ambiente acogedor, diseñado para ti y tus mascotas.
              </p>
              <div className="flex flex-wrap gap-4">
                <button onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })} className="btn-primary">
                  Ver Menú
                </button>
                <button onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })} className="btn-primary bg-[var(--accent-color)]">
                  Visítanos
                </button>
              </div>
            </div>
            
            <div className="relative animate-slide-up">
              <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80" alt="Café con mascota" className="rounded-3xl shadow-2xl w-full animate-float" />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl animate-bounce-in">
                <div className="flex items-center space-x-3">
                  <div className="icon-heart text-3xl text-red-500"></div>
                  <div>
                    <p className="font-bold text-lg">Pet-Friendly</p>
                    <p className="text-sm text-gray-600">100% amigable con mascotas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}