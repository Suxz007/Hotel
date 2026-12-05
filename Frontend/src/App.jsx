import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RoomsCatalog from './components/RoomsCatalog';
import ServicesGrid from './components/ServicesGrid';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import LocationFooter from './components/LocationFooter';
import WhatsAppFloating from './components/WhatsAppFloating';

export default function App() {
  return (
    <div className="min-h-screen bg-light text-dark flex flex-col">
      {/* Encabezado Fijo */}
      <Navbar />

      {/* Contenido Principal */}
      <main className="flex-grow">
        <Hero />
        <RoomsCatalog />
        <ServicesGrid />
        <AboutSection />
        <GallerySection />
      </main>

      {/* Pie de Página con Mapa Embebido */}
      <LocationFooter />

      {/* Botón Flotante de Conversión a WhatsApp */}
      <WhatsAppFloating />
    </div>
  );
}
