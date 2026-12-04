/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A365D', // Azul Marino / Azul Profundo (Encabezados y Footer)
        secondary: '#C5A059', // Dorado Arena / Ocre Suave (Acentos, bordes e iconos)
        whatsapp: '#25D366', // Verde WhatsApp Oficial (Botones CTA de reserva)
        light: '#F8F9FA', // Blanco Humo (Fondo principal de secciones)
        dark: '#2D3748', // Gris Grafito Oscuro (Texto principal y descripciones)
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Open Sans', 'sans-serif']
      }
    },
  },
  plugins: [],
}
