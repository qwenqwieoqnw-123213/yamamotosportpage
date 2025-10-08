import PropTypes from 'prop-types';
import { useState } from 'react';

export function Carrusel({ data }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % data.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + data.length) % data.length);
    };

    return (
        <div className="relative mx-auto w-full md:max-w-3xl lg:max-w-5xl rounded-lg md:rounded-xl overflow-hidden shadow-lg">
            {/* Contenedor del carrusel */}
            <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {data.map((item, index) => (
                    <ElementCarrusel 
                        key={item.title} 
                        item={item} 
                        isActive={index === currentIndex}
                    />
                ))}
            </div>
            
            {/* Controles */}
            <button 
                onClick={prevSlide}
                className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-black/50 text-white rounded-full 
                         p-2 md:p-3 hover:bg-black/70 transition-colors border border-gray-400"
                aria-label="Slide anterior"
            >
                &#10094;
            </button>
            <button 
                onClick={nextSlide}
                className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-black/50 text-white rounded-full 
                         p-2 md:p-3 hover:bg-black/70 transition-colors border border-gray-400"
                aria-label="Siguiente slide"
            >
                &#10095;
            </button>
        </div>
    );
}

Carrusel.propTypes = {
    data: PropTypes.arrayOf(
        PropTypes.shape({
            image: PropTypes.string.isRequired,
            title: PropTypes.string.isRequired,
            description: PropTypes.string.isRequired,
        })
    ).isRequired,
};

function ElementCarrusel({ item }) {
    return (
        <div className="min-w-full bg-gray-50 p-4 md:p-6 text-center">
            <div className="relative h-[50vh] md:h-[60vh] rounded-xl overflow-hidden">
                <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <div className="text-white max-w-2xl px-4">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold uppercase mb-3 md:mb-4">
                            {item.title}
                        </h2>
                        <p className="text-sm md:text-base lg:text-lg leading-tight md:leading-normal">
                            {item.description}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

ElementCarrusel.propTypes = {
    item: PropTypes.shape({
        image: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        description: PropTypes.string.isRequired,
    }).isRequired,
    isActive: PropTypes.bool.isRequired,
};