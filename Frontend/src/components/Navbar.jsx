import React, { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';

const WHATSAPP_URL =
  "https://wa.me/573203402587?text=Hola%20Hotel%20Karimagua,%20deseo%20consultar%20disponibilidad%20de%20alojamiento.";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Habitaciones', href: '#habitaciones' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav className="bg-primary text-white sticky top-0 z-50 shadow-lg border-b border-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logotipo e Identificador */}
          <a href="#inicio" className="flex items-center gap-3">
            <img
              src="/images/LogoHotel.png"
              alt="Logo Hotel Karimagua"
              className="h-14 sm:h-16 w-auto object-contain bg-white rounded-xl p-1.5 shadow-md"
            />
            <div className="flex flex-col">
              <span className="font-heading font-bold text-lg md:text-xl tracking-wider text-secondary leading-tight">
                HOTEL KARIMAGUA
              </span>
              <span className="text-[11px] text-gray-300 tracking-widest uppercase">
                Florencia • Caquetá
              </span>
            </div>
          </a>

          {/* Navegación Escritorio */}
          <div className="hidden md:flex items-center space-x-7 font-medium text-sm">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-secondary transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-whatsapp hover:bg-green-600 text-white font-bold px-4 py-2 rounded-full flex items-center gap-2 shadow-md transition-transform active:scale-95"
            >
              <MessageCircle size={18} />
              <span>Reservar</span>
            </a>
          </div>

          {/* Botón Menú Móvil */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-secondary p-2 rounded-lg hover:bg-white/10 transition"
              aria-label="Abrir menú de navegación"
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Desplegable Móvil */}
      {menuOpen && (
        <div className="md:hidden bg-primary border-t border-white/10 px-4 pt-3 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2 px-3 rounded-lg text-base font-medium hover:bg-white/10 hover:text-secondary transition"
            >
              {link.name}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full mt-2 bg-whatsapp hover:bg-green-600 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md"
          >
            <MessageCircle size={20} />
            <span>Reservar por WhatsApp</span>
          </a>
        </div>
      )}
    </nav>
  );
}
