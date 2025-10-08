const BannerInfo = () => {
    return (
      <>
        {/* Sección de 3 elementos */}
        <div className="bg-gray-900 text-white py-4">
          <div className="container mx-auto flex flex-col items-center md:flex-row justify-center gap-8">
            <div className="flex items-center">
              <img 
                src="/img/icons/icons8-mensaje-50.png" 
                alt="Atención" 
                className="w-6 h-6 mr-2 bg-gray-800 p-1 rounded-full"
              />
              <p>Atención al cliente</p>
            </div>
            <div className="flex items-center">
              <img 
                src="/img/icons/icons8-candado-50.png" 
                alt="Seguridad" 
                className="w-6 h-6 mr-2 bg-gray-800 p-1 rounded-full"
              />
              <p>Compra 100% segura</p>
            </div>
            <div className="flex items-center">
              <img 
                src="/img/icons/icons8-carrito-de-compras-64.png" 
                alt="Envíos" 
                className="w-6 h-6 mr-2 bg-gray-800 p-1 rounded-full"
              />
              <p>Envíos gratis desde $99.000</p>
            </div>
          </div>
        </div>
  
        {/* Sección de 4 iconos */}
        <div className="container mx-auto py-8 grid grid-cols-2 md:grid-cols-4 md:gap-8 text-center">
          {[
            {img: '/img/icons/camion.png', text: 'ENVÍO GRATIS'},
            {img: '/img/icons/operador.png', text: 'ASESORÍA PERSONALIZADA'},
            {img: '/img/icons/validar.png', text: 'GARANTÍA YAMAHA'},
            {img: '/img/icons/cartera.png', text: 'MÚLTIPLES MEDIOS DE PAGO'}
          ].map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              <img 
                src={item.img} 
                alt={item.text} 
                className="md:w-16 md:h-16 w-22 h-22 bg-gray-100 p-4 rounded-full mb-2"
              />
              <p className="md:text-sm font-semibold">{item.text}</p>
            </div>
          ))}
          
        </div>
      </>
    );
  };
  
  export default BannerInfo;