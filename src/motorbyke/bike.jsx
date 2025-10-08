import PropTypes from 'prop-types';
import { useState } from 'react';

export function Bike({ moto }) {
    const [selectedColor, setSelectedColor] = useState(moto.colores[0]);
    const [showLegal, setShowLegal] = useState(false);

    return (
        <div className="bg-gray-50 font-sans">
            {/* Línea superior azul */}
            <div className="w-full">
                <img 
                    className="w-full object-cover md:h-[80vh]" 
                    src={moto.imgportada} 
                    alt={`Portada de ${moto.nombre}`} 
                />
            </div>
            <div className="h-2 bg-blue-600 w-full" />
            
            {/* Contenido principal */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Encabezado */}
                <div className="text-center py-8">
                    <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">{moto.modelo}</h1>
                    <p className="text-3xl md:text-4xl text-gray-500 mt-2">{moto.anio}</p>
                </div>

                {/* Grid principal */}
                <div className="grid md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-5 gap-8 pb-12">
                    {/* Especificaciones - 1 columna */}
                    <div className="md:col-span-1">
                        <div className="hidden md:grid grid-cols-2 md:grid-cols-1 gap-4">
                            {moto.especificaciones.map((espec, index) => (
                                <div key={index} className="p-5 rounded-xl flex items-center space-x-4">
                                    <img 
                                        src={espec.icono} 
                                        alt={espec.label} 
                                        className="w-14 h-14 object-contain"
                                    />
                                    <div>
                                        <p className="text-2xl font-bold">{espec.valor}</p>
                                        <small className="text-gray-500 text-sm uppercase tracking-wide">{espec.label}</small>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Imagen principal - 2 columnas */}
                    <div className="md:col-span-2">
                        <div className="relative md:h-[400px]">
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
                                            ? 'border-blue-600 scale-110' 
                                            : 'border-gray-200 hover:border-gray-300'
                                    }`}
                                    style={{ backgroundColor: color.codigo }}
                                />
                            ))}
                        </div>
                    </div>

                        <div className=" md:hidden items-center justify-around flex">
                            {moto.especificaciones.map((espec, index) => (
                                <div key={index} className="p-1 flex-col rounded-xl flex items-center">
                                    <img 
                                        src={espec.icono} 
                                        alt={espec.label} 
                                        className="w-12 h-12 object-contain"
                                    />
                                    <div className='flex flex-col items-center'>
                                        <p className="text-base  font-bold">{espec.valor}</p>
                                        <small className="text-gray-500 text-sm uppercase tracking-wide">{espec.label}</small>
                                    </div>
                                </div>
                            ))}
                        </div>

                    {/* Precio y acciones - 2 columnas */}
                    <div className="md:col-span-2">
                        {/* Precio */}
                        <div className="mb-8 text-center">
                            <p className="md:text-6xl text-4xl font-black text-gray-900">
                                ${moto.precio}
                            </p>
                            <span className="text-gray-500 text-xl">IVA INCLUIDO</span>
                        </div>

                        {/* Medios de compra */}
                        <div className="space-y-8 max-w-md mx-auto">
                            <div className="text-center">
                                <h4 className="text-lg md:text-2xl font-semibold mb-6 text-gray-700">
                                    ¿Con cuál medio deseas comprar tu {moto.modelo}?
                                </h4>
                                <div className="flex flex-col md:space-y-4 space-y-2">
                                    <a
                                        href={"https://wa.me/573504699368"}
                                        target="_blank"
                                        className="bg-blue-600 text-white py-2 md:px-8 md:py-5 rounded-full 
                                            hover:bg-blue-700 transition-colors duration-300
                                            font-medium uppercase text-xl shadow-xl"
                                    >
                                        Crédito
                                    </a>
                                    <a
                                        href={"https://wa.me/573504699368"}
                                        target="_blank"
                                        className="bg-gray-800 text-white py-2 md:px-8 md:py-5 rounded-full 
                                            hover:bg-gray-900 transition-colors duration-300
                                            font-medium uppercase text-xl shadow-xl"
                                    >
                                        Contado
                                    </a>
                                </div>
                            </div>

                            {/* Sección legal */}
                            <div className="border-t border-gray-200 pt-6">
                                <button 
                                    onClick={() => setShowLegal(!showLegal)}
                                    className="flex items-center justify-between w-full text-gray-600 hover:text-gray-800 group"
                                >
                                    <span className="font-medium text-xl">Información legal</span>
                                    <svg 
                                        className={`w-6 h-6 transform  transition-transform ${showLegal ? 'rotate-180' : ''} group-hover:text-blue-600`}
                                        fill="none" 
                                        stroke="currentColor" 
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                                    </svg>
                                </button>
                                
                                {showLegal && (
                                    <div className="mt-4 text-gray-600 space-y-3 text-base leading-relaxed">
                                        <p>1- Los precios, colores y gráficos que aquí se publican son informativos y pueden cambiar sin previo aviso, incluso, pueden variar según la zona geográfica.
<br/>2- La oferta comercial vigente será aquella que acepte el cliente a la hora de la compra.
<br/>3- Modelo sujeto a disponibilidad de cada almacén.
<br/>4- Fotografías de referencia que puede no coincidir con el modelo original.
<br/>5- Los gastos de matrícula y SOAT no están incluidos dentro del valor de la moto mencionado en la página.

                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Especificaciones técnicas */}
            <div className="bg-gray-100 w-full py-12 px-4 md:px-0">
                <div className="mx-auto max-w-6xl">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-8">
                        ESPECIFICACIONES TÉCNICAS
                    </h2>
                    
                    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                        <table className="w-full">
                            <tbody className="divide-y divide-gray-200">
                                {[
                                    ['Clíindraje', moto.cilindraje],
                                    ['Peso (con aceite y tanque de gasolina lleno)', moto.peso],
                                    ['Potencia Máxima', moto.potencia],
                                    ['Torque máximo', moto.torque],
                                    ['Tipo de motor', moto.tipoMotor],
                                ].map(([label, value]) => (
                                    <tr key={label} className="hover:bg-gray-50 transition-colors">
                                        <td className="py-4 px-2 md:px-4 font-medium text-gray-700">{label}</td>
                                        <td className="py-4 px-2 md:px-4 text-gray-600">{value}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}