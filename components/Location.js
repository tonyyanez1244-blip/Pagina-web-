function Location() {
  try {
    const address = 'Pachuca #12, Col. Condesa, 06140, Ciudad de México';
    const mapUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.642193874898!2d-99.17195892496893!3d19.41138498189287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff35f5bd1563%3A0x6c366f0e2de02ff7!2sCalle%20Pachuca%2012%2C%20Condesa%2C%20Cuauht%C3%A9moc%2C%2006140%20Ciudad%20de%20M%C3%A9xico%2C%20CDMX!5e0!3m2!1ses!2smx!4v1733765620000!5m2!1ses!2smx';

    return (
      <section id="ubicacion" className="py-20 bg-gradient-to-br from-yellow-100 via-amber-100 to-orange-100" data-name="location" data-file="components/Location.js">
        <div className="container mx-auto px-4">
          <h2 className="section-title mb-4">Nuestra Ubicación</h2>
          <p className="text-center text-xl text-[var(--text-light)] mb-16">
            Ven a visitarnos, te esperamos con tu mejor amigo
          </p>
          
          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden animate-fade-in">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="p-8 md:p-12 flex flex-col justify-center animate-slide-left">
                  <div className="w-16 h-16 mb-6 bg-[var(--secondary-color)] rounded-2xl flex items-center justify-center">
                    <div className="icon-map-pin text-3xl text-[var(--primary-color)]"></div>
                  </div>
                  <h3 className="text-3xl font-bold mb-6 text-[var(--primary-color)]">Encuéntranos</h3>
                  <p className="text-xl text-[var(--text-dark)] mb-8 leading-relaxed">
                    {address}
                  </p>
                  <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center justify-center space-x-2 w-fit"
                  >
                    <span>Abrir en Google Maps</span>
                    <div className="icon-external-link text-lg"></div>
                  </a>
                </div>
                
                <div className="h-full min-h-[400px]">
                  <iframe
                    src={mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '400px' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación de Ximton Café"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Location component error:', error);
    return null;
  }
}