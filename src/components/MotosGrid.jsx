import { useNavigate } from 'react-router-dom';


const MotosGrid = ({ motos }) => {
  const navigate = useNavigate();


  const guardarMotoSeleccionada = (id) => {
    localStorage.setItem('motoSeleccionada', id);
    navigate('/motodetalle');
  };
    return (
      <div className="mx-auto md:container md:mb-10 mt-2 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 md:gap-1 gap-3 px-4">
        {motos.map((moto) => (
          <div 
            key={moto.id}
            className="rounded-xl md:aspect-square duration-300 cursor-pointer md:opacity-50 hover:opacity-100"
            onClick={() => guardarMotoSeleccionada(moto.id - 1)}
          >
          <div className='md:h-full'>
              <img
                src={moto.imgmoto}
                alt={moto.nombre}
                className="w-full h-full object-contain transition-transform duration-300"
                loading="lazy"
              />
              </div>
              <h3 className="text-xl text-center font-bold m-0 text-gray-800">{moto.nombre}</h3>
              <p className="text-lg text-center font-semibold text-gray-600">
                ${new Intl.NumberFormat('es-CO').format(moto.precio)}
              </p>
          </div>
        ))}
      </div>
    );
  };
  
  export default MotosGrid;