import PropTypes from "prop-types";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function HomeByke({ moto }) {
  const [selectedColor, setSelectedColor] = useState(moto.colores[0]);
  const [showLegal, setShowLegal] = useState(false);
  const navigate = useNavigate();

  const guardarMotoSeleccionada = (id) => {
    localStorage.setItem("motoSeleccionada", id);
    navigate("/motodetalle");
  };

  return (
    <div className="bg-gray-50 font-sans">
      {/* Línea superior azul */}
      <div className="h-2 bg-blue-600 w-full" />

      {/* Contenido principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="text-center py-8">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
            {moto.modelo}
          </h1>
          <p className="text-3xl md:text-4xl text-gray-500 mt-2">{moto.anio}</p>
        </div>

        {/* Grid principal */}
        <div className="grid md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-8 pb-12">
          {/* Imagen principal - 2 columnas */}
          <div className="md:col-span-2">
            <div className="relative h-[350px]">
              <img
                src={selectedColor.imagen}
                alt={moto.nombre}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Selector de colores */}
            <div className="flex justify-center gap-4 mt-2">
              {moto.colores.map((color, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedColor(color)}
                  className={`w-12 h-12 rounded-full border-4 transition-all ${
                    selectedColor.color === color.color
                      ? "border-blue-600 scale-110"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  style={{ backgroundColor: color.codigo }}
                />
              ))}
            </div>
          </div>

          {/* Precio y acciones - 2 columnas */}
          <div className="md:col-span-2">
            {/* Precio */}
            <div className="mb-8 text-center">
              <p className="md:text-6xl text-5xl font-black text-gray-900">
                ${moto.precio}
              </p>
              <span className="text-gray-500 text-xl">IVA INCLUIDO</span>
            </div>

            {/* Medios de compra */}
            <div className="space-y-8 max-w-md mx-auto">
              <div className="text-center">
                <h4 className="md:text-xl font-semibold mb-6 text-gray-700">
                  La nueva generación de NMAX ha sido concebida bajo el
                  innovador concepto de “Evolución: prestigio + tecnología
                  divertida”, ofreciendo una experiencia de conducción
                  excepcional y un diseño exterior vanguardista.
                </h4>
                <div
                  onClick={() => guardarMotoSeleccionada(26)}
                  className="flex cursor-pointer flex-col space-y-4"
                >
                  <div
                    className="bg-gray-800 text-white md:px-8 py-3 md:py-5 rounded-full 
                                            hover:bg-gray-900 transition-colors duration-300
                                            font-medium uppercase text-xl shadow-xl"
                  >
                    Ver mas
                  </div>
                </div>
              </div>

              {/* Sección legal */}
              <div className="border-t border-gray-200 pt-6">
                <button
                  onClick={() => setShowLegal(!showLegal)}
                  className="flex items-center justify-between w-full text-gray-600 hover:text-gray-800 group"
                >
                  <span className="font-medium pl-5 md:px-0 text-xl">
                    Información legal
                  </span>
                  <svg
                    className={`w-6 h-6 transform  transition-transform ${
                      showLegal ? "rotate-0" : "rotate-180"
                    } group-hover:text-blue-600`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 15l7-7 7 7"
                    />
                  </svg>
                </button>

                {showLegal && (
                  <div className="mt-4 px-5 md:px-0 text-gray-600 space-y-3 text-base leading-relaxed">
                    <p>
                      1- Los precios, colores y gráficos que aquí se publican
                      son informativos y pueden cambiar sin previo aviso,
                      incluso, pueden variar según la zona geográfica.
                      <br />
                      2- La oferta comercial vigente será aquella que acepte el
                      cliente a la hora de la compra.
                      <br />
                      3- Modelo sujeto a disponibilidad de cada almacén.
                      <br />
                      4- Fotografías de referencia que puede no coincidir con el
                      modelo original.
                      <br />
                      5- Los gastos de matrícula y SOAT no están incluidos
                      dentro del valor de la moto mencionado en la página.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 p-3 py-8 bg-gray-200 md:py-10 md:grid md:grid-cols-7 md:gap-3 md:pl-15 md:pr-30">
        <img
          src="/img/Icons-NMAX/ABSNo.svg"
          alt={moto.nombre}
          className="w-full h-full object-contain"
        ></img>
        <img
          src="/img/Icons-NMAX/AHOSi.svg"
          alt={moto.nombre}
          className="w-full h-full object-contain"
        ></img>
        <img
          src="/img/Icons-NMAX/blueCore.svg"
          alt={moto.nombre}
          className="w-full h-full object-contain"
        ></img>
        <img
          src="/img/Icons-NMAX/euro3.png"
          alt={moto.nombre}
          className="w-full h-full object-contain"
        ></img>
        <img
          src="/img/Icons-NMAX/FuelInjection.svg"
          alt={moto.nombre}
          className="w-full h-full object-contain"
        ></img>
        <img
          src="/img/Icons-NMAX/smartKey.svg"
          alt={moto.nombre}
          className="w-full h-full object-contain"
        ></img>
        <img
          src="/img/Icons-NMAX/TCS.svg"
          alt={moto.nombre}
          className="w-full h-full object-contain"
        ></img>
        <img
          src="/img/Icons-NMAX/thermoliner.svg"
          alt={moto.nombre}
          className="w-full h-full object-contain"
        ></img>
        <img
          src="/img/Icons-NMAX/vva.svg"
          alt={moto.nombre}
          className="w-full h-full object-contain"
        ></img>
      </div>
      <div className="h-2 bg-black" />
    </div>
  );
}
