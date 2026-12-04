import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MessageCircle, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/whatsappHelper';

export default function RoomModal({ room, initialImageIndex = 0, onClose }) {
  const [activeIdx, setActiveIdx] = useState(initialImageIndex);
  const total = room.images.length;

  // Cierre accesible mediante tecla 'Escape', navegación con flechas y bloqueo de scroll de fondo
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setActiveIdx((prev) => (prev + 1) % total);
      if (e.key === 'ArrowLeft') setActiveIdx((prev) => (prev - 1 + total) % total);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [total, onClose]);

  const bookingUrl = buildWhatsAppLink({
    type: 'room',
    roomTitle: room.title,
    roomCapacity: room.capacity,
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Visor Multimedia Extendido */}
        <div className="relative md:w-3/5 bg-black flex items-center justify-center min-h-[280px] sm:min-h-[380px]">
          <img
            src={room.images[activeIdx]}
            alt={`${room.title} - Vista ${activeIdx + 1}`}
            className="w-full h-full max-h-[500px] object-contain select-none"
          />

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveIdx((prev) => (prev - 1 + total) % total)}
                className="absolute left-3 bg-black/60 hover:bg-black/90 text-white p-2 rounded-full transition"
                aria-label="Anterior"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((prev) => (prev + 1) % total)}
                className="absolute right-3 bg-black/60 hover:bg-black/90 text-white p-2 rounded-full transition"
                aria-label="Siguiente"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <div className="absolute bottom-3 left-4 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
            Foto {activeIdx + 1} de {total}
          </div>
        </div>

        {/* Panel Lateral de Información y Reserva */}
        <div className="p-6 md:w-2/5 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex justify-between items-start mb-3">
              <span className="bg-secondary/20 text-secondary border border-secondary text-xs font-bold px-3 py-1 rounded-full">
                {room.badge}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="text-gray-400 hover:text-dark p-1 rounded-lg transition"
                aria-label="Cerrar ventana"
              >
                <X size={24} />
              </button>
            </div>

            <h3 className="font-heading text-2xl font-bold text-primary mb-2">
              {room.title}
            </h3>
            <p className="text-xs text-secondary font-bold mb-3">
              Capacidad: {room.capacity} • {room.bedConfiguration}
            </p>
            <p className="text-xs text-gray-600 mb-4 leading-relaxed">
              {room.description}
            </p>

            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              Servicios incluidos:
            </h4>
            <ul className="space-y-1.5 mb-6">
              {room.features.map((item, i) => (
                <li key={i} className="text-xs text-dark flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-secondary flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-whatsapp hover:bg-green-600 text-white font-heading font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg transition"
          >
            <MessageCircle size={20} />
            <span>Consultar por WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
