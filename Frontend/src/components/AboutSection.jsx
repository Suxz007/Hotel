import React from 'react';
import { Award, Target, Eye } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="nosotros" className="scroll-mt-24 py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Columna de Textos Institucionales */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 text-secondary font-semibold text-sm uppercase tracking-wider mb-2">
            <Award size={18} />
            <span>Más de tres décadas de servicio</span>
          </div>

          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-3">
            Quiénes Somos
          </h2>
          <div className="w-20 h-1 bg-secondary mb-6"></div>

          <p className="text-gray-700 leading-relaxed mb-6 text-justify">
            Fundado en <strong>1994</strong>, el <strong>Hotel Karimagua</strong> nació con el propósito de brindar un espacio de descanso acogedor y seguro para los viajeros, comerciantes y turistas que llegan a Florencia. A lo largo de más de tres décadas de servicio continuo, hemos evolucionado junto a la ciudad, adaptando nuestras instalaciones para mantenernos como un referente de la hospitalidad local en la puerta de oro de la Amazonía colombiana, conservando intacta la calidez y el trato humano que nos ha caracterizado desde el primer día.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Tarjeta Misión */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border-t-4 border-secondary">
              <div className="flex items-center gap-2 text-primary font-heading font-bold text-lg mb-2">
                <Target size={20} className="text-secondary" />
                <h3>Nuestra Misión</h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                Brindar a los huéspedes una experiencia de alojamiento cómoda, tranquila y segura, apoyada en un equipo humano destacado por su atención cálida y personalizada para quienes visitan la región por turismo o negocios.
              </p>
            </div>

            {/* Tarjeta Visión */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border-t-4 border-primary">
              <div className="flex items-center gap-2 text-primary font-heading font-bold text-lg mb-2">
                <Eye size={20} className="text-primary" />
                <h3>Nuestra Visión</h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                Consolidarnos para el año 2028 como uno de los hoteles preferidos y más reconocidos en el Caquetá, destacándonos por la modernización continua de nuestros canales digitales y nuestra arraigada tradición de hospitalidad.
              </p>
            </div>
          </div>
        </div>

        {/* Columna de Composición Fotográfica */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="col-span-2 rounded-2xl overflow-hidden shadow-lg border border-gray-200">
            <img
              src="/images/galeria-arte.png"
              alt="Galería cultural Hotel Karimagua"
              loading="lazy"
              className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200">
            <img
              src="/images/galeria-lobby.jpeg"
              alt="Recepción y Lobby Hotel Karimagua"
              loading="lazy"
              className="w-full h-40 object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200">
            <img
              src="/images/galeria-descanso.jpeg"
              alt="Zona de descanso Hotel Karimagua"
              loading="lazy"
              className="w-full h-40 object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
