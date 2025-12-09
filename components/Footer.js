function Footer() {
  try {
    return (
      <footer className="bg-gradient-to-br from-amber-900 to-orange-900 text-white py-12" data-name="footer" data-file="components/Footer.js">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="icon-coffee text-3xl"></div>
              <h3 className="text-2xl font-bold">Ximton Café</h3>
            </div>
            <p className="text-lg">Tu cafetería pet-friendly de especialidad</p>
            <div className="flex justify-center space-x-6 pt-4">
              <a href="mailto:ximton0612@gmail.com" className="hover:text-[var(--secondary-color)] transition">
                <div className="icon-mail text-2xl"></div>
              </a>
              <a href="https://facebook.com/ximton1205" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--secondary-color)] transition">
                <div className="icon-facebook text-2xl"></div>
              </a>
              <a href="https://instagram.com/ximton_cafe05" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--secondary-color)] transition">
                <div className="icon-instagram text-2xl"></div>
              </a>
            </div>
            <p className="text-sm pt-8 opacity-80">© 2025 Ximton Café. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}