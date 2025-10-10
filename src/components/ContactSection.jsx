const ContactSection = () => {
    return (
      <section className="bg-gray-100 py-12">
        <h2 className="text-4xl font-bold text-center mb-8">Contáctanos</h2>
        <div className="container mx-auto flex flex-col md:flex-row justify-center items-center gap-8">
          <div className="text-center">
            <p className="mb-4 text-gray-600">Toca el botón de WhatsApp</p>
            <a
              href="https://wa.me/573504699368"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-5 py-1 rounded-full inline-flex items-center hover:bg-green-600 transition-colors"
            >
              <img 
                src="/img/icon-wpp-white.png" 
                alt="WhatsApp" 
                className="w-10 h-10 mr-2"
              />
              WhatsApp
            </a>
          </div>
          
          <div className="text-center">
            <p className="text-gray-600">contact@yamaha-motosports.com</p>
            <p className="text-gray-600">ventas@yamaha-motosports.com</p>
          </div>
        </div>
      </section>
    );
  };
  
  export default ContactSection;