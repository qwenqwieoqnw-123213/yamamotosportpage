import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import SecondaryNav from '../components/SecondaryNav';
import ServicioAlCliente from '../components/ServicioAlCliente';

const Linea = ({ isOpen }) => (
  <svg 
    className={`w-3 h-3 transform transition-transform duration-200 ${
      isOpen ? 'rotate-0' : 'rotate-180'
    } text-blue-600`}
    fill="none" 
    stroke="currentColor" 
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={5} d="M5 15l7-7 7 7" />
  </svg>
);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isDesktop, setIsDesktop] = useState(typeof window !== 'undefined' ? window.innerWidth >= 768 : true);
  const hoverTimeout = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      const isNowDesktop = window.innerWidth >= 768;
      setIsDesktop(isNowDesktop);
      if (isNowDesktop) {
        setIsMenuOpen(false);
        setActiveDropdown(null);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleDropdownHover = (item) => {
    if (isDesktop) {
      clearTimeout(hoverTimeout.current);
      setActiveDropdown(item);
    }
  };

  const handleDropdownLeave = () => {
    if (isDesktop) {
      hoverTimeout.current = setTimeout(() => {
        setActiveDropdown(null);
      }, 200);
    }
  };

  const handleMobileClick = (item) => {
    if (!isDesktop) {
      setActiveDropdown(prev => prev === item ? null : item);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white" ref={headerRef}>
      {/* Barra principal */}
      <div className="flex items-center h-[4.3rem] justify-between bg-white py-1 px-8 shadow-md z-50 ">
        <div className="w-41">
          <Link to="/" onClick={() => { setIsMenuOpen(false); setActiveDropdown(null); }}>
            <img src="/img/logo.svg" alt="Logo" className="w-full h-auto" />
          </Link>
        </div>
        
        <nav className="relative">
          <ul className={`md:flex gap-4 ${isMenuOpen ? 'flex flex-col fixed inset-0 bg-white z-50 items-start justify-center pt-16' : 'hidden'}`}>
            <li 
              className="relative group "
              onMouseEnter={() => handleDropdownHover('motos')}
              onMouseLeave={handleDropdownLeave}
            >
              <Link
                to="#"
                className="flex items-center gap-2 px-3 py-2 font-medium 
                          text-gray-800 hover:text-blue-500 transition-colors 
                          duration-300 hover:font-semibold tracking-wide"
                onClick={() => handleMobileClick('motos')}
              >
                MOTOCICLETAS
                <Linea isOpen={activeDropdown === 'motos'} />
              </Link>

              {/* Submenú móvil */}
              {!isDesktop && activeDropdown === 'motos' && (
                <div className="w-screen  mt-">
                  <SecondaryNav mobileView />
                </div>
              )}
            </li>

            <li 
              className="relative group"
              onMouseEnter={() => handleDropdownHover('servicio')}
              onMouseLeave={handleDropdownLeave}
            >
              <Link
                to="#"
                className="flex items-center gap-2 px-3 py-2 font-medium 
                          text-gray-800 hover:text-blue-500 transition-colors 
                          duration-300 hover:font-semibold tracking-wide"
                onClick={() => handleMobileClick('servicio')}
              >
                SERVICIO AL CLIENTE
                <Linea isOpen={activeDropdown === 'servicio'} />
              </Link>

              {/* Submenú móvil */}
              {!isDesktop && activeDropdown === 'servicio' && (
                <div className="w-screen">
                  <ServicioAlCliente mobileView />
                </div>
              )}
            </li>
          </ul>

          {/* Botón del menú móvil */}
          <button 
            className={`md:hidden flex flex-col gap-1 z-50 transition-transform ${
              isMenuOpen ? 'fixed top-5 right-5' : ''
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className={`w-6 h-0.5 bg-black transition-transform duration-300 ${
              isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
            }`}></span>
            <span className={`w-6 h-0.5 bg-black transition-opacity duration-300 ${
              isMenuOpen ? 'opacity-0' : 'opacity-100'
            }`}></span>
            <span className={`w-6 h-0.5 bg-black transition-transform duration-300 ${
              isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
            }`}></span>
          </button>
        </nav>
      </div>

      {/* Submenú Desktop */}
      {isDesktop && activeDropdown && (
        <div 
          className="absolute top-full left-0 w-full bg-white shadow-lg z-40 
                    border-t border-gray-100"
          onMouseEnter={() => clearTimeout(hoverTimeout.current)}
          onMouseLeave={handleDropdownLeave}
        >
          <div className="max-w-screen mx-auto ">
          {activeDropdown === 'servicio' ? <ServicioAlCliente /> : <SecondaryNav />}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;