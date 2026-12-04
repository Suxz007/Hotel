import React, { useState } from 'react';
import { roomsData } from '../data/roomsData';
import RoomCard from './RoomCard';
import { Filter } from 'lucide-react';

const FILTER_OPTIONS = [
  { id: 'all', label: 'Todas las Habitaciones' },
  { id: 'habitacion-sencilla-estandar', label: 'Individual / Negocios' },
  { id: 'habitacion-doble-matrimonial', label: 'Pareja / Doble' },
  { id: 'habitacion-familiar-multiple', label: 'Familiar / Grupos' },
];

export default function RoomsCatalog() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredRooms =
    selectedCategory === 'all'
      ? roomsData
      : roomsData.filter((room) => room.slug === selectedCategory);

  return (
    <section
      id="habitaciones"
      className="scroll-mt-24 py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="text-center mb-10">
        <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
          Alojamiento en Florencia, Caquetá
        </span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-1 mb-2">
          Catálogo de Habitaciones
        </h2>
        <div className="w-20 h-1 bg-secondary mx-auto mb-4"></div>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          Filtra según tu tipo de viaje y explora nuestras instalaciones. Cotiza disponibilidad de forma inmediata con nuestra recepción vía WhatsApp.
        </p>
      </div>

      {/* Barra de Filtros Interactivos */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 mr-2">
          <Filter size={14} /> Filtrar por:
        </span>
        {FILTER_OPTIONS.map((option) => {
          const isActive = selectedCategory === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelectedCategory(option.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-heading font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-primary text-secondary shadow-md ring-2 ring-secondary/40'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-secondary hover:text-primary'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Grilla Responsiva de Resultados */}
      <div
        className={`grid grid-cols-1 gap-8 ${
          filteredRooms.length === 1
            ? 'max-w-md mx-auto'
            : 'md:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {filteredRooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </section>
  );
}
