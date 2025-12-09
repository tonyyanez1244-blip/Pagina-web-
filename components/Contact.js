function Contact() {
  try {
    const contactInfo = [
      { icon: 'mail', label: 'Email', value: 'ximton0612@gmail.com', link: 'mailto:ximton0612@gmail.com' },
      { icon: 'facebook', label: 'Facebook', value: 'ximton1205', link: 'https://facebook.com/ximton1205' },
      { icon: 'instagram', label: 'Instagram', value: '@ximton_cafe05', link: 'https://instagram.com/ximton_cafe05' }
    ];

    return (
      <section id="contacto" className="py-20 bg-gradient-to-b from-orange-50 to-amber-100" data-name="contact" data-file="components/Contact.js">
        <div className="container mx-auto px-4">
          <h2 className="section-title mb-4">Contáctanos</h2>
          <p className="text-center text-xl text-[var(--text-light)] mb-16">
            Síguenos en redes sociales y mantente al día con nuestras novedades
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {contactInfo.map((info, index) => (
              <a 
                key={index} 
                href={info.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-gradient-to-br from-[var(--secondary-color)] to-white p-8 rounded-2xl shadow-lg card-hover text-center animate-slide-up"
                style={{animationDelay: `${index * 0.15}s`}}
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-md animate-pulse-slow">
                  <div className={`icon-${info.icon} text-2xl text-[var(--primary-color)]`}></div>
                </div>
                <h3 className="text-lg font-bold mb-2 text-[var(--primary-color)]">{info.label}</h3>
                <p className="text-[var(--text-dark)] font-medium">{info.value}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Contact component error:', error);
    return null;
  }
}