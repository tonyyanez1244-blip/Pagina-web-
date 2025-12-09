function Header() {
  try {
    const [isOpen, setIsOpen] = React.useState(false);

    const scrollToSection = (sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    };

    return (
      <header className="fixed w-full top-0 z-50 bg-white shadow-md relative" data-name="header" data-file="components/Header.js">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="icon-coffee text-3xl text-[var(--primary-color)]"></div>
              <h1 className="text-2xl font-bold text-[var(--primary-color)]">Ximton Café</h1>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('inicio')} className="hover:text-[var(--primary-color)] transition">Inicio</button>
              <button onClick={() => scrollToSection('nosotros')} className="hover:text-[var(--primary-color)] transition">Nosotros</button>
              <button onClick={() => scrollToSection('menu')} className="hover:text-[var(--primary-color)] transition">Menú</button>
              <button onClick={() => scrollToSection('brunch')} className="hover:text-[var(--primary-color)] transition">Brunch</button>
              <button onClick={() => scrollToSection('mascotas')} className="hover:text-[var(--primary-color)] transition">Para Mascotas</button>
              <button onClick={() => scrollToSection('ubicacion')} className="hover:text-[var(--primary-color)] transition">Ubicación</button>
              <button onClick={() => scrollToSection('contacto')} className="hover:text-[var(--primary-color)] transition">Contacto</button>
            </div>
            
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
              <div className={`icon-${isOpen ? 'x' : 'menu'} text-2xl`}></div>
            </button>
          </div>
          
          {isOpen && (
            <div className="md:hidden mt-4 space-y-4">
              <button onClick={() => scrollToSection('inicio')} className="block w-full text-left hover:text-[var(--primary-color)]">Inicio</button>
              <button onClick={() => scrollToSection('nosotros')} className="block w-full text-left hover:text-[var(--primary-color)]">Nosotros</button>
              <button onClick={() => scrollToSection('menu')} className="block w-full text-left hover:text-[var(--primary-color)]">Menú</button>
              <button onClick={() => scrollToSection('brunch')} className="block w-full text-left hover:text-[var(--primary-color)]">Brunch</button>
              <button onClick={() => scrollToSection('mascotas')} className="block w-full text-left hover:text-[var(--primary-color)]">Para Mascotas</button>
              <button onClick={() => scrollToSection('ubicacion')} className="block w-full text-left hover:text-[var(--primary-color)]">Ubicación</button>
              <button onClick={() => scrollToSection('contacto')} className="block w-full text-left hover:text-[var(--primary-color)]">Contacto</button>
            </div>
          )}
        </nav>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}