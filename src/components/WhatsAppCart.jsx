// components/WhatsAppCart.jsx
import { useState } from 'react';

const WhatsAppCart = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartCount] = useState(0);

  return (
    <>
      <div 
        className="fixed bottom-8 right-8 bg-green-500 w-12 h-12 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform"
        onClick={() => setIsCartOpen(!isCartOpen)}
      >
        <img src="/img/icon-wpp-white.png" alt="WhatsApp" className="" />
      </div>

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="fixed bottom-24 right-8 bg-white p-6 rounded-lg shadow-xl w-80 z-[1000] border-2 border-gray-100">
          <h2 className="text-2xl font-bold mb-4 text-center">YAMAHA MOTO SPORTS</h2>
          <div className="bg-gray-100 p-4 rounded-lg mb-4">
            <p className="text-center text-gray-600">
              ¿Necesitas ayuda?<br />
              ¡Nuestros asesores te pueden ayudar!
            </p>
          </div>
          <a 
            href="https://wa.me/573504699368"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white px-8 py-3 rounded-full block text-center mx-auto hover:bg-green-600 transition-colors"
          >
            Abrir chat
          </a>
        </div>
      )}
    </>
  );
};

export default WhatsAppCart;