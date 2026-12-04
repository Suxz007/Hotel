import React from 'react';
import { Clock, Car, Wifi, Coffee } from 'lucide-react';

const servicesList = [
  {
    id: 1,
    title: "Recepción 24 Horas",
    description: "Asistencia continua en el registro de huéspedes y orientación turística sobre Florencia y el Caquetá.",
    icon: Clock,
  },
  {
    id: 2,
    title: "Parqueadero Privado",
    description: "Zona de estacionamiento interno y vigilado para mayor tranquilidad y seguridad de tu vehículo.",
    icon: Car,
  },
  {
    id: 3,
    title: "Wi-Fi de Alta Cobertura",
    description: "Conexión inalámbrica gratuita y estable tanto en todas las habitaciones como en las áreas sociales.",
    icon: Wifi,
  },
  {
    id: 4,
    title: "Zonas de Descanso",
    description: "Espacios comunes iluminados, ventilados y tranquilos ideales para el relax o lectura del viajero.",
    icon: Coffee,
  },
];

export default function ServicesGrid() {
  return (
    <section id="servicios" className="scroll-mt-24 py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Comodidades para tu estadía
          </span>
          <h2 className="font-heading text-3xl font-bold text-primary mt-1 mb-2">
            Servicios e Instalaciones
          </h2>
          <div className="w-20 h-1 bg-secondary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesList.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="p-6 bg-light rounded-2xl border border-gray-100 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 text-secondary flex items-center justify-center mx-auto mb-4">
                  <IconComponent size={28} />
                </div>
                <h3 className="font-heading font-bold text-primary text-lg mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
