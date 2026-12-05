import React from 'react';
import { MapPin, Phone, Clock, MessageCircle, Navigation } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/whatsappHelper';

const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Hotel+Karimagua+Florencia+Caqueta";

export default function LocationFooter() {
  const locationWhatsappUrl = buildWhatsAppLink({ type: 'location' });

  return (
    <footer
      id="contacto"
      className="scroll-mt-24 bg-primary text-white border-t-4 border-secondary"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Información Institucional y Contacto */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/LogoHotel.png"
                alt="Logo Hotel Karimagua"
                className="h-16 sm:h-20 w-auto object-contain bg-white rounded-xl p-1.5 shadow-md"
              />
              <div>
                <h3 className="font-heading text-2xl font-bold text-secondary">
                  HOTEL KARIMAGUA
                </h3>
                <p className="text-xs text-gray-300 uppercase tracking-widest">
                  Tradición y Descanso desde 1994
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed">
              Ubicados en el corazón de Florencia, Caquetá, con acceso rápido a zonas comerciales, entidades bancarias y corredores turísticos amazónicos.
            </p>

            <ul className="space-y-3.5 text-sm text-gray-200">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-secondary flex-shrink-0 mt-0.5" />
                <span>Zona Centro, Florencia, Caquetá - Colombia</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={20} className="text-secondary flex-shrink-0 mt-0.5" />
                <span>+57 320 340 2587 (Línea Oficial WhatsApp)</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={20} className="text-secondary flex-shrink-0 mt-0.5" />
                <span>Recepción y atención continua 24 horas</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={locationWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-whatsapp hover:bg-green-600 text-white font-heading font-bold py-2.5 px-5 rounded-xl shadow-lg transition text-sm"
              >
                <MessageCircle size={18} />
                <span>Escribir por WhatsApp</span>
              </a>
              <a
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-secondary/60 text-secondary font-heading font-bold py-2.5 px-5 rounded-xl transition text-sm"
              >
                <Navigation size={18} />
                <span>Cómo llegar</span>
              </a>
            </div>
          </div>

          {/* Mapa Embebido Responsivo */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-secondary/40 h-80 w-full bg-slate-800">
              <iframe
                title="Mapa de ubicación del Hotel Karimagua en Florencia, Caquetá"
                src="https://www.google.com/maps?q=Hotel+Karimagua+Florencia+Caqueta&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      {/* Pie Legal */}
      <div className="bg-dark/90 py-4 px-4 text-center text-xs text-gray-400 border-t border-white/10">
        <p>
          © {new Date().getFullYear()} Hotel Karimagua — Florencia, Caquetá. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
