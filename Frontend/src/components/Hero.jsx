import React from 'react';
import { MessageCircle, ChevronDown } from 'lucide-react';

const WHATSAPP_HERO_URL =
  "https://wa.me/573203402587?text=Hola%20Hotel%20Karimagua,%20quisiera%20solicitar%20informaci%C3%B3n%20sobre%20disponibilidad%20de%20habitaciones.";

export default function Hero() {
  return (
    <header
      id="inicio"
      className="relative min-h-[540px] md:h-[600px] bg-cover bg-center flex items-center justify-center text-center px-4"
      style={{ backgroundImage: "url('/images/estilo del hotel.png')" }}
    >
      {/* Capa de superposición oscura para garantizar legibilidad del texto */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/75 to-primary/90"></div>

      <div className="relative z-10 max-w-3xl mx-auto text-white py-12">
        <span className="inline-block bg-secondary/20 border border-secondary text-secondary px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold tracking-wide mb-5">
          Tradición y Hospitalidad desde 1994
        </span>

        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold mb-5 leading-tight">
          Descanso, Confort y Calidez en el Corazón del Caquetá
        </h1>

        <p className="text-base md:text-lg text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Bienvenido a tu lugar de descanso ideal en la puerta de oro de la Amazonía colombiana. Conoce nuestras habitaciones y consulta disponibilidad de forma directa.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#habitaciones"
            className="w-full sm:w-auto bg-secondary hover:bg-yellow-500 text-primary font-heading font-bold py-3.5 px-8 rounded-full text-base shadow-lg transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <span>Ver Habitaciones</span>
            <ChevronDown size={20} />
          </a>

          <a
            href={WHATSAPP_HERO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-whatsapp hover:bg-green-600 text-white font-heading font-bold py-3.5 px-8 rounded-full text-base shadow-lg transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <MessageCircle size={20} />
            <span>Atención por WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
