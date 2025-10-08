import BannerInfo from '../components/BannerInfo';
import Carousel from '../components/Carousel';
import DestacadasCarousel from '../components/CarruselDestacado';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import Header from '../components/Header';
import WhatsAppCart from '../components/WhatsAppCart';
import { HomeByke } from '../motorbyke/HomeByke';
import motos from '../motorbyke/motos.json';

import { useNavigate } from 'react-router-dom';


const HomePage = () => {
  const navigate = useNavigate();



  // Lista de motos destacadas con datos completos del JSON

  const destacadasDes = [
    {
      id: 4,
      title: "NMAX",
      image: "/img/NMAX Connected/colors/nmax_negra-1.png",
      description: "La versión 4 no es solo un ejemplo de ingeniería de alto rendimiento, sino que es perfecta para llevar tu pasión al siguiente nivel."
    },
    {
      id: 1,
      title: "FZ 3.0",
      image: "/img/FZ15/colors/fz15v3_darkgray.png",
      description: "La versión 4 no es solo un ejemplo de ingeniería de alto rendimiento, sino que es perfecta para llevar tu pasión al siguiente nivel."
    },
    {
      id: 2,
      title: "Crypton Fi",
      image: "/img/Crypton Fi/colors/crypton_2025_negra.png",
      description: "La versión 4 no es solo un ejemplo de ingeniería de alto rendimiento, sino que es perfecta para llevar tu pasión al siguiente nivel."
    },
    {
      id: 12,
      title: "MT15",
      image: "/img/MT15/colors/mt15_azul-1.png",
      description: "La versión 4 no es solo un ejemplo de ingeniería de alto rendimiento, sino que es perfecta para llevar tu pasión al siguiente nivel.",
    }
  ]
  const destacadas = [

    {
      id: 5,
      title: "XMAX",
      image: "/img/XMAX/colors/carrusel.png",
      description: '<p>La <b style="color:#37abff;">Xmax</b> el  scooter intermedio de la familia MAX se actualizó en sus colores para seguir conquistando a los amantes de la movilidad divertida, práctica y deportiva. </p>'
    },
    {
      id: 11,
      title: "R15 V4",
      image: "/img/R15 V4/colors/R15_carrusel-1.png",
      description: '<p>La <b style="color:#37abff;">R15 La  versión 4</b> o es solo un ejemplo de ingeniería de alto rendimiento, sino que es perfecta para aquellos que buscan llevar su pasión al siguiente nivel, ya sea en pista o en carretera.</p>'
    },
    {
      id: 12,
      title: "MT15",
      image: "/img/MT15/colors/mt15_carrusel.png",
      description: '<p>Diseñada con todo el ADN de la gama MT, la <b style="color:#00BCD4;">MT-15</b> es una motocicleta de diseño avanzado, aceleración agresiva y diseño ágil.</p>'
    },
    {
      id: 27,
      title: "XMAX 2026",
      image: "/img/NMAX/colors/nmax_2025_gris_carrusel.png",
      description: '<p><b style="color:#37abff;">La nueva generación de NMAX</b> ha sido concebida para ofrecer una experiencia de conducción excepcional y un diseño exterior vanguardista.</p>'
    },
    {
      id: 7,
      title: "FZ25",
      image: "/img/FZ25/colors/fz25_carrusel.png",
      description: '<p>Conoce los nuevos graficos y colores de la  <b style="color:#37abff;">FZ25</b> modelo 2024.</p>'
    },
  ];

  // Función para guardar en localStorage
  const guardarMotoSeleccionada = (id) => {
    localStorage.setItem('motoSeleccionada', id);
    navigate('/motodetalle');
  };

  return (
    <>
      {/* Banner Superior */}
      <div className="min-h-screen flex flex-col">

        <Header />
        <main className='flex-grow'>


          {/* <div className="bg-black text-white py-4">
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-between text-center">
            <div className="mb-4 md:mb-0 md:text-left">
              <p className="text-sm md:text-base">ATENCIÓN PERSONALIZADA</p>
              <p className="text-sm md:text-base">ENCUENTRA Y COTIZA TU MOTO</p>
            </div>
            <a
              href="https://wa.me/573504699368"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-6 py-2 rounded-full inline-flex items-center hover:bg-green-600 transition-colors mb-4 md:mb-0"
            >
              <img
                src="/img/icon-wpp-white.png"
                alt="WhatsApp"
                className="w-5 h-5 mr-2"
              />
              WhatsApp
            </a>
            <div className="md:text-right">
              <p className="text-sm md:text-base">TOCA EL BOTÓN DE WHATSAPP</p>
            </div>
          </div>
        </div> */}

          {/* Carrusel */}
          <Carousel />
          <DestacadasCarousel items={destacadas}></DestacadasCarousel>
          <HomeByke moto={motos[26]}></HomeByke>

          {/* Sección Destacados */}
          <section className="pb-17 pt-8 ">
            <h2 className="text-4xl font-bold text-center text-gray-600 md:py-3 mb-8">
              DESTACADAS
            </h2>
            <div className="mx-auto container grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-1">
              {destacadasDes.map((moto, index) => (
                <div
                  key={moto.id}
                  className="text-center cursor-pointer md:opacity-50 md:hover:opacity-100"
                  onClick={() => guardarMotoSeleccionada(moto.id - 1)}
                >
                <div className='h-full w-full mt-3 md:mt-0'>

                  <img
                    src={moto.image}
                    alt={moto.title}
                    className="w-full h-full object-contain transition-transform duration-300"
                  />
                </div>
                  <h3 className="text-xl font-bold rounded">
                    {moto.title}
                  </h3>
                </div>
              ))}
            </div>
          </section>
        </main>
        <BannerInfo />
        <ContactSection />
        <Footer />
        <WhatsAppCart />
      </div>
    </>
  );
};

export default HomePage;