import React, { useState } from 'react';
import {
  Users,
  BedDouble,
  CheckCircle2,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Maximize2
} from 'lucide-react';
import { buildWhatsAppLink } from '../utils/whatsappHelper';
import RoomModal from './RoomModal';

export default function RoomCard({ room }) {
  const [currentImg, setCurrentImg] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const totalImages = room.images.length;

  // Lógica modular para navegación de fotos
  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentImg((prev) => (prev + 1) % totalImages);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentImg((prev) => (prev - 1 + totalImages) % totalImages);
  };

  const handleDotClick = (index, e) => {
    e.stopPropagation();
    setCurrentImg(index);
  };

  const whatsappBookingUrl = buildWhatsAppLink({
    type: 'room',
    roomTitle: room.title,
    roomCapacity: room.capacity,
  });

  return (
    <>
      <article className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col justify-between group">
        <div>
          {/* Contenedor del Carrusel Multimedia */}
          <div className="relative h-64 w-full overflow-hidden bg-gray-900 select-none">
            <img
              src={room.images[currentImg]}
              alt={`${room.title} - Vista ${currentImg + 1}`}
              loading="lazy"
              className="w-full h-full object-cover transition-opacity duration-300 group-hover:scale-105 transform"
            />

            {/* Capa de degradado superior */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none"></div>

            {/* Badge de Categoría */}
            <span className="absolute top-3 left-3 bg-secondary text-primary font-heading text-xs font-bold px-3 py-1 rounded-full shadow-md z-10">
              {room.badge}
            </span>

            {/* Botón de Zoom / Modal Pantalla Completa */}
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              title="Ver galería completa"
              aria-label="Ver galería completa"
              className="absolute top-3 right-3 bg-primary/70 hover:bg-primary text-white p-2 rounded-full shadow transition z-10 backdrop-blur-sm"
            >
              <Maximize2 size={16} />
            </button>

            {/* Botones de Navegación Lateral */}
            {totalImages > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Foto anterior"
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full transition shadow-lg z-10"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Foto siguiente"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full transition shadow-lg z-10"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}

            {/* Indicadores de Posición (Dots) */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
              {room.images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => handleDotClick(idx, e)}
                  aria-label={`Ver foto ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentImg
                      ? 'w-6 bg-secondary'
                      : 'w-2 bg-white/70 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Información y Dotación de la Habitación */}
          <div className="p-6">
            <h3 className="font-heading text-xl font-bold text-primary mb-2">
              {room.title}
            </h3>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-600 mb-3 pb-3 border-b border-gray-100">
              <span className="inline-flex items-center gap-1.5 text-primary">
                <Users size={15} className="text-secondary" />
                {room.capacity}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BedDouble size={15} className="text-secondary" />
                {room.bedConfiguration}
              </span>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              {room.description}
            </p>

            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">
              Dotación y Servicios:
            </h4>
            <ul className="space-y-2 mb-6">
              {room.features.map((feature, idx) => (
                <li key={idx} className="text-sm text-dark flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-secondary flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Botón de Llamado a la Acción (Conversión a WhatsApp) */}
        <div className="px-6 pb-6 pt-2">
          <a
            href={whatsappBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-whatsapp hover:bg-green-600 text-white font-heading font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-transform active:scale-95"
          >
            <MessageCircle size={20} />
            <span>Consultar Disponibilidad</span>
          </a>
        </div>
      </article>

      {/* Renderizado Condicional del Modal de Detalle */}
      {isModalOpen && (
        <RoomModal
          room={room}
          initialImageIndex={currentImg}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
}
