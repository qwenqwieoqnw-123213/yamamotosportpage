import { useEffect } from 'react'
import Swiper from 'swiper'
import { Autoplay } from 'swiper/modules'   // <- IMPORTAR desde swiper/modules
import 'swiper/css'
import 'swiper/css/autoplay'                // opcional (si quieres estilos del módulo)
import { useNavigate } from 'react-router-dom'

const DestacadasCarousel = ({ items }) => {
  const navigate = useNavigate()

  useEffect(() => {
    const swiper = new Swiper('.custom-swiper', {
      modules: [Autoplay],                 // <-- registrar el módulo aquí
      slidesPerView: 'auto',
      centeredSlides: true,
      spaceBetween: 20,
      loop: true,
      mousewheel: true,
      grabCursor: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      breakpoints: {
        320: { slidesPerView: 1, spaceBetween: 10 },
        768: { slidesPerView: 1.2 },
        1024: { slidesPerView: 1.5 },
        1280: { slidesPerView: 1.8 }
      }
    })

    return () => swiper.destroy(true, true) // limpiar al desmontar
  }, [])

    const guardarMotoSeleccionada = (id) => {
    localStorage.setItem('motoSeleccionada', id);
    navigate('/motodetalle');
  };
  return (
    <div>
      <div className="h-2 bg-[#FFD700]" />
    <section className="relative py-12 overflow-hidden">
      <div className="custom-swiper swiper-container w-[90%] mx-auto">
        <div className="swiper-wrapper">
          {items.map((item) => (
            <div key={item.id} className="swiper-slide">
              <div className="relative group flex flex-col items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full object-fit"
                />
                <div className="prose text-xl text-center prose-lg max-w-xl mb-8 text-gray-800 leading-relaxed" dangerouslySetInnerHTML={{ __html: item.description }}>
                  {/* <p className="text-lg max-w-xl mb-6">{item.description}</p> */}
                </div>
                  <div className="bg-blue-500 text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition"
                  onClick={() => guardarMotoSeleccionada(item.id - 1)}>
                    CONOCELA AQUÍ
                  </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .swiper-slide {
          opacity: 0.5 !important;
          transition: opacity 0.4s ease !important;
          transform: scale(0.9) !important;
        }
        .swiper-slide-active {
          opacity: 1 !important;
          transform: scale(1) !important;
          z-index: 2;
        }
        .swiper-container {
          padding: 40px 0 !important;
        }
        @media (max-width: 768px) {
          .swiper-container { width: 90% !important; }
          .swiper-slide { opacity: 0.3 !important; }
          .swiper-slide-active { opacity: 1 !important; }
        }
      `}</style>
    </section>
    </div>

  )
}

export default DestacadasCarousel