import { useState } from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { id: 'Hola, vi la pagina y quiero agendar mi cita', name: 'AGENDAMIENTO' },
  { id: 'Hola, vi la pagina y quiero comprar mi moto', name: 'CONTÁCTANOS' }
];

const ServicioAlCliente = ({ mobileView }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className={`py-3 ${mobileView ? 'bg-gray-50' : 'bg-gray-300'} ${!mobileView && 'shadow-sm'}`}>
      {/* Versión Desktop */}
      {!mobileView && (
        <ul className="flex gap-8 justify-center">
          {categories.map(category => (
            <li key={category.id}>
              <a
                href={`https://wa.me/573504699368?text=${encodeURIComponent(category.id)}`}
                target='_blank'
                className="px-4 py-2 text-gray-700 hover:text-blue-600 
                          font-medium transition-all duration-300
                          relative group"
              >
                {category.name}

              </a>
            </li>
          ))}
        </ul>
      )}

      {/* Versión Mobile */}
      {mobileView && (
        <ul className="mt-2 space-y-2">
          {categories.map(category => (
            <li key={category.id}>
              <a
                href={`https://wa.me/573504699368?text=${encodeURIComponent(category.id)}`}
                target='_blank'
                className="block w-full px-4 py-3 text-gray-700 
                              bg-white hover:bg-blue-50 rounded-lg
                              transition-colors duration-200 font-medium
                              shadow-sm"
              >
                {category.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default ServicioAlCliente;