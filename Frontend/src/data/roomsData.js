/**
 * Modelo de datos estático para el catálogo de habitaciones del Hotel Karimagua.
 * Cumple con la restricción de negocio de no publicar tarifas fijas en la interfaz,
 * centralizando la cotización personalizada a través de WhatsApp.
 */
export const roomsData = [
  {
    id: 1,
    slug: "habitacion-sencilla-estandar",
    title: "Habitación Sencilla Estándar",
    badge: "Ideal Viajeros y Negocios",
    capacity: "1 Persona",
    bedConfiguration: "1 Cama individual o semidoble",
    description:
      "Espacio tranquilo, fresco y funcional, diseñado especialmente para viajeros de negocios, comerciantes o visitantes individuales que buscan privacidad y descanso reparador en el centro de Florencia.",
    features: [
      "Baño privado interno con ducha",
      "Aire acondicionado o ventilador",
      "Televisor pantalla plana con cable",
      "Conexión Wi-Fi de alta velocidad",
      "Clóset y mesa auxiliar de trabajo",
      "Servicio de camarería diario"
    ],
    images: [
      "/images/sencilla-1.jpeg",
      "/images/sencilla-2.jpeg",
      "/images/sencilla-3.jpeg",
      "/images/sencilla-4.jpeg"
    ],
    customMessage:
      "Hola Hotel Karimagua, estoy interesado en consultar la disponibilidad y tarifa de una Habitación Sencilla Estándar (para 1 persona)."
  },
  {
    id: 2,
    slug: "habitacion-doble-matrimonial",
    title: "Habitación Doble / Matrimonial",
    badge: "Más Solicitada",
    capacity: "2 Personas",
    bedConfiguration: "1 Cama Queen o 2 Camas individuales",
    description:
      "Ambiente acogedor con iluminación cálida y excelente distribución, ideal para parejas de turistas o compañeros de trabajo que desean confort superior durante su estadía en el Caquetá.",
    features: [
      "Baño privado amplio y dotación de aseo",
      "Aire acondicionado silencioso",
      "Televisor pantalla plana por cable",
      "Wi-Fi gratuito de alta cobertura",
      "Mesas de noche y lámparas de lectura",
      "Acceso a parqueadero vigilado"
    ],
    images: [
      "/images/doble-1.jpeg",
      "/images/doble-2.jpeg",
      "/images/doble-3.jpeg",
      "/images/doble-4.jpeg"
    ],
    customMessage:
      "Hola Hotel Karimagua, quisiera consultar la disponibilidad y tarifa de una Habitación Doble / Matrimonial (para 2 personas)."
  },
  {
    id: 3,
    slug: "habitacion-familiar-multiple",
    title: "Habitación Familiar / Múltiple",
    badge: "Especial Familias y Grupos",
    capacity: "3 a 5 Personas",
    bedConfiguration: "Combinación de camas dobles y sencillas",
    description:
      "Nuestra opción de mayor amplitud, pensada para familias completas o delegaciones que visitan la puerta de oro de la Amazonía colombiana y requieren comodidad compartida.",
    features: [
      "Baño privado de gran capacidad",
      "Climatización con aire acondicionado",
      "Televisor con programación familiar",
      "Señal Wi-Fi estable para múltiples equipos",
      "Espacio amplio para equipaje múltiple",
      "Recepción y asistencia las 24 horas"
    ],
    images: [
      "/images/familiar-1.jpeg",
      "/images/familiar-2.jpeg",
      "/images/familiar-3.jpeg",
      "/images/familiar-4.jpeg"
    ],
    customMessage:
      "Hola Hotel Karimagua, deseo solicitar una cotización y consultar disponibilidad para una Habitación Familiar / Múltiple (de 3 a 5 personas)."
  }
];
