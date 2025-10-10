const Footer = () => {
  const footerLinks = [
    [
      { text: 'Aviso legal', url: '#' },
      { text: 'Contacto', url: '#' }
    ],
    [
      { text: 'Politica de cookies', url: '#' },
      { text: 'Politica de devoluciones', url: '#' },
      { text: 'Politica de privacidad', url: '#' }
    ],
    [
      { text: 'Terminos de venta', url: '#' },
      { text: 'Terminos del servicio', url: '#' },
      { text: 'Terminos y condiciones', url: '#' }
    ]
  ];

  return (
    <footer className="bg-[#0a0a0a] text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-10">
          <div className="md:w-1/4">
            <img
              src="/img/logo.svg"
              alt="logo"
              className="w-36 mb-4"
            />
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} YamahaMotoSports. Todos los derechos reservados. 
            </p>
            <p className="text-sm text-gray-400">
              Distribuidor autorizado Yamaha.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 md:gap-16 flex-wrap md:flex-nowrap">
            {footerLinks.map((column, index) => (
              <div key={index}>
                <ul className="space-y-2">
                  {column.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.url}
                        className="text-sm text-gray-300 hover:text-blue-400 transition-colors duration-200"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;