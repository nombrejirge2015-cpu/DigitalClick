// ============================================
// CONFIGURACIÓN DEL NEGOCIO — Digital Click
// Edita este archivo con los datos reales
// ============================================

export const negocio = {
  nombre: "Digital Click",
  slogan: "Tu voz, convertida en texto. Rápido, preciso y profesional.",
  descripcion:
    "Ciber internet especializado en transcripciones online de audio y video. Servicio rápido, preciso y confidencial.",

  // Contacto
  whatsapp: "+591XXXXXXXXX", // ← Tu número real
  whatsappMensaje: "Hola, quiero información sobre transcripciones",
  email: "contacto@digitalclick.bo",
  direccion: "La Paz, Bolivia",
  horario: "Lun – Sáb: 8:00am – 8:00pm",

  // Redes sociales
  facebook: "https://facebook.com/digitalclick",
  instagram: "https://instagram.com/digitalclick",
  tiktok: "",

  // SEO
  siteUrl: "https://digitalclick.bo",
  ogImage: "/images/og-image.webp",
};

export const servicios = [
  {
    id: 1,
    nombre: "Transcripción Básica",
    precio: "Bs. 25 / hora de audio",
    descripcion:
      "Ideal para entrevistas, reuniones o clases. Entrega en 24–48 horas.",
    incluidos: [
      "Audio hasta 60 min",
      "Formato Word o PDF",
      "1 revisión incluida",
      "Entrega por WhatsApp o email",
    ],
    popular: false,
    botonTexto: "Pedir ahora",
  },
  {
    id: 2,
    nombre: "Transcripción Estándar",
    precio: "Bs. 40 / hora de audio",
    descripcion:
      "Para contenido profesional con identificación de hablantes y tiempos.",
    incluidos: [
      "Audio hasta 120 min",
      "Identificación de hablantes",
      "Marcas de tiempo",
      "Formato Word, PDF o SRT",
      "2 revisiones incluidas",
      "Entrega en 24 horas",
    ],
    popular: true,
    botonTexto: "El más elegido",
  },
  {
    id: 3,
    nombre: "Transcripción Urgente",
    precio: "Bs. 65 / hora de audio",
    descripcion:
      "Entrega exprés en menos de 6 horas. Para cuando el tiempo es crítico.",
    incluidos: [
      "Audio hasta 60 min",
      "Entrega en menos de 6 horas",
      "Revisión exhaustiva",
      "Todos los formatos",
      "Soporte prioritario",
    ],
    popular: false,
    botonTexto: "Necesito urgente",
  },
];

export const beneficios = [
  {
    icono: "🎯",
    titulo: "Alta precisión",
    texto: "Más del 98% de exactitud en cada transcripción.",
  },
  {
    icono: "🔒",
    titulo: "100% confidencial",
    texto: "Tus archivos son tratados con total privacidad y eliminados tras la entrega.",
  },
  {
    icono: "⚡",
    titulo: "Entrega rápida",
    texto: "Desde 6 horas según tu necesidad. Sin demoras innecesarias.",
  },
];

export const testimonios = [
  {
    nombre: "María L.",
    inicial: "M",
    texto:
      "Excelente servicio. Transcribieron mi tesis en tiempo récord y con muy buena calidad.",
    estrellas: 5,
    cargo: "Estudiante universitaria",
  },
  {
    nombre: "Carlos R.",
    inicial: "C",
    texto:
      "Usé el servicio urgente para una reunión de negocios. Perfectos, puntuales y precisos.",
    estrellas: 5,
    cargo: "Empresario",
  },
  {
    nombre: "Sofía M.",
    inicial: "S",
    texto:
      "Muy buena atención y precio justo. Ya los recomendé a mis colegas periodistas.",
    estrellas: 5,
    cargo: "Periodista",
  },
];
