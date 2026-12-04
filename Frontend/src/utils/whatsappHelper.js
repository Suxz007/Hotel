/**
 * Módulo de construcción de enlaces universales hacia la API de WhatsApp.
 * Centraliza la configuración de contacto del Hotel Karimagua (Florencia, Caquetá).
 */

// Número oficial en formato internacional E.164 (sin espacios, guiones ni símbolo '+')
export const HOTEL_PHONE = "573203402587";
const WA_BASE_URL = "https://wa.me/";

/**
 * Diccionario de plantillas base según el tipo de interacción
 */
const MESSAGE_TEMPLATES = {
  GENERAL:
    "Hola Hotel Karimagua, me comunico desde su página web y deseo consultar disponibilidad general y tarifas de alojamiento.",
  SERVICES:
    "Hola Hotel Karimagua, me gustaría recibir más información sobre el servicio de parqueadero privado e instalaciones.",
  LOCATION:
    "Hola Hotel Karimagua, requiero indicaciones de llegada a sus instalaciones en el centro de Florencia.",
};

/**
 * Construye una URL de WhatsApp con mensaje personalizado y caracteres
 * codificados de forma segura.
 *
 * @param {Object|string} options - Parámetros de personalización o texto libre.
 * @param {'general' | 'room' | 'service' | 'location'} [options.type='general'] - Contexto de la consulta.
 * @param {string} [options.roomTitle] - Nombre de la habitación consultada.
 * @param {string} [options.roomCapacity] - Capacidad autorizada de la habitación.
 * @param {string} [options.customText] - Mensaje libre opcional que sobrescribe las plantillas.
 * @returns {string} URL universal lista para abrir mediante window.open o etiquetas <a>.
 */
export function buildWhatsAppLink(options = {}) {
  const normalizedOptions =
    typeof options === 'string' ? { customText: options } : options;

  const {
    type = 'general',
    roomTitle = '',
    roomCapacity = '',
    customText = '',
  } = normalizedOptions;

  let messageBody = '';

  if (customText && customText.trim().length > 0) {
    messageBody = customText.trim();
  } else if (type === 'room' && roomTitle) {
    messageBody = `Hola Hotel Karimagua, vi su catálogo web y deseo consultar disponibilidad para la *${roomTitle.trim()}* (${roomCapacity ? roomCapacity : 'estadía individual/familiar'}). ¿Podrían indicarme la tarifa para próximas fechas?`;
  } else if (type === 'service') {
    messageBody = MESSAGE_TEMPLATES.SERVICES;
  } else if (type === 'location') {
    messageBody = MESSAGE_TEMPLATES.LOCATION;
  } else {
    messageBody = MESSAGE_TEMPLATES.GENERAL;
  }

  // Codificación estricta de espacios, tildes, saltos de línea y símbolos
  const encodedMessage = encodeURIComponent(messageBody);

  return `${WA_BASE_URL}${HOTEL_PHONE}?text=${encodedMessage}`;
}

/**
 * Función auxiliar para verificar si un enlace generado cumple con la sintaxis HTTP segura.
 * @param {string} url - URL generada a verificar.
 * @returns {boolean} Retorna true si es una URL válida de wa.me.
 */
export function isValidWhatsAppUrl(url) {
  const pattern = new RegExp(`^https:\\/\\/wa\\.me\\/${HOTEL_PHONE}\\?text=.+$`);
  return pattern.test(url);
}
