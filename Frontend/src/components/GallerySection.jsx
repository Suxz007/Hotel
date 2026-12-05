import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const GALLERY_ITEMS = [
  {
    src: '/images/galeria-fachada.png',
    title: 'Fachada Principal',
    description: 'Entrada y fachada del Hotel Karimagua en el centro de Florencia.',
  },
  {
    src: '/images/lobby.png',
    title: 'Recepción 24 Horas',
    description: 'Atención cálida y personalizada desde tu llegada.',
  },
  {
    src: '/images/galeria-salon.jpeg',
    title: 'Salón Social',
    description: 'Espacios amplios, frescos e iluminados para descansar o compartir.',
  },
  {
    src: '/images/galeria-patio.jpeg',
    title: 'Patio y Zonas Verdes',
    description: 'Ambiente tranquilo y ventilado en el corazón del hotel.',
  },
  {
    src: '/images/pasillo-principal.jpeg',
    title: 'Pasillo Principal',
    description: 'Acceso seguro y ordenado hacia nuestras habitaciones.',
  },
  {
    src: '/images/galeria-detalles.jpeg',
    title: 'Detalles y Hospitalidad',
    description: 'Cuidamos cada espacio para tu comodidad y descanso.',
  },
];

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const total = GALLERY_ITEMS.length;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % total);
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + total) % total);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, total]);

  return (
    <section id="galeria" className="scroll-mt-24 py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Nuestras Instalaciones
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-1 mb-2">
            Galería del Hotel
          </h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Conoce nuestros espacios comunes, recepción y zonas diseñadas para brindarte tranquilidad durante tu estadía.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 text-left bg-gray-900 aspect-[4/3]"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>

              <span className="absolute top-3 right-3 bg-primary/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                <Maximize2 size={16} />
              </span>

              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <h3 className="font-heading font-bold text-lg text-secondary">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-200 mt-1 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Cerrar galería"
              className="self-end mb-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition"
            >
              <X size={24} />
            </button>

            <div className="relative w-full bg-black rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center">
              <img
                src={GALLERY_ITEMS[activeIndex].src}
                alt={GALLERY_ITEMS[activeIndex].title}
                className="w-full max-h-[75vh] object-contain select-none"
              />

              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
                aria-label="Imagen anterior"
                className="absolute left-3 bg-black/60 hover:bg-black/90 text-white p-2.5 rounded-full transition"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
                aria-label="Imagen siguiente"
                className="absolute right-3 bg-black/60 hover:bg-black/90 text-white p-2.5 rounded-full transition"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="mt-4 text-center text-white">
              <h3 className="font-heading font-bold text-lg text-secondary">
                {GALLERY_ITEMS[activeIndex].title}
              </h3>
              <p className="text-sm text-gray-300 mt-1">
                {GALLERY_ITEMS[activeIndex].description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
