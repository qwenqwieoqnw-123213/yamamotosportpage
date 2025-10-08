import { useState } from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { id: 'automaticas', name: 'AUTOMÁTICAS' },
  { id: 'urbanas', name: 'URBANAS' },
  { id: 'deportivas', name: 'DEPORTIVAS' },
  { id: 'todoterreno', name: 'TODO TERRENO' },
  { id: 'especiales', name: 'ESPECIALES' },
  { id: 'motocross', name: 'MOTOCROSS Y ENDURO' }
];

const SecondaryNav = ({ mobileView }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className={`py-3 ${mobileView ? 'bg-gray-50' : 'bg-gray-300'} ${!mobileView && 'shadow-sm'}`}>
      {/* Versión Desktop */}
      {!mobileView && (
        <ul className="flex gap-8 justify-center">
          {categories.map(category => (
            <li key={category.id}>
              <Link
                to={`/${category.id}`}
                className="px-4 py-2 text-gray-700 hover:text-blue-600 
                          font-medium transition-all duration-300
                          relative group"
              >
                {category.name}
  
              </Link>
            </li>
          ))}
        </ul>
      )}

      {/* Versión Mobile */}
      {mobileView &&  (
            <ul className="mt-2 space-y-2">
              {categories.map(category => (
                <li key={category.id}>
                  <Link
                    to={`/${category.id}`}
                    className="flex w-full px-4 py-3 text-gray-700 
                              bg-white hover:bg-blue-50 rounded-lg
                              transition-colors duration-200 font-medium
                              shadow-sm"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
      
    </nav>
  );
};

export default SecondaryNav;