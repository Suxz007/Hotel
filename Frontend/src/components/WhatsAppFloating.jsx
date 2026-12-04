import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/whatsappHelper';

export default function WhatsAppFloating() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Detección de desplazamiento para activar micro-animaciones
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 320) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const floatingUrl = buildWhatsAppLink({ type: 'general' });

  return (
    <aside
      aria-label="Canal directo de WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 select-none"
    >
      {/* Tooltip Dinámico visible en Desktop o tras Scroll */}
      <div
        className={`hidden sm:flex items-center bg-white text-dark px-3.5 py-1.5 rounded-full shadow-xl border border-gray-100 text-xs font-semibold tracking-wide transition-all duration-300 transform ${
          isScrolled || showTooltip
            ? 'opacity-100 translate-x-0'
            : 'opacity-0 translate-x-4 pointer-events-none'
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-whatsapp mr-2 animate-pulse"></span>
        ¿Preguntas sobre disponibilidad?
      </div>

      {/* Botón Circular con Efecto Onda */}
      <div className="relative">
        {/* Anillo de pulso sutil */}
        <span className="absolute -inset-1 rounded-full bg-whatsapp opacity-40 animate-ping"></span>

        <a
          href={floatingUrl}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          aria-label="Abrir chat de WhatsApp con recepción del Hotel Karimagua"
          className="relative bg-whatsapp hover:bg-green-600 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
        >
          <MessageCircle size={32} className="text-white drop-shadow-sm" />
        </a>
      </div>
    </aside>
  );
}
