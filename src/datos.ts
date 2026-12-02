// Única fuente de contenido: el portafolio y la hoja de vida se generan a partir de este archivo.

export interface Enlace { texto: string; url: string }
export interface Imagen { archivo: string; alt: string }
export interface Proyecto {
  nombre: string;
  tipo: string;
  resumen: string;
  puntos: string[];
  tecnologias: string[];
  enlaces: Enlace[];
  imagenes: Imagen[];
  formato: "escritorio" | "movil";
  nota?: string;
}

const GITHUB = "https://github.com/CamiloCT3105";

export const persona = {
  nombre: "Juan Camilo Cañas Toro",
  cargo: "Desarrollador de software",
  ciudad: "Medellín, Colombia",
  correo: "canastorocamilo14@gmail.com",
  telefono: "302 223 3460",
  whatsapp: "https://wa.me/573022233460",
  github: GITHUB,
  perfil:
    "Desarrollador de software con dos años y medio de experiencia en empresa, incluidas las prácticas, en la construcción de sistemas empresariales de extremo a extremo: levantamiento de requisitos con las áreas de negocio, diseño de base de datos, backend, frontend y soporte después de la puesta en marcha. Trabajo principalmente con JavaScript, TypeScript, React y Node.js. Busco una posición donde pueda aportar autonomía técnica, capacidad de aprendizaje y compromiso con soluciones que generen valor real.",
};

export const proyectos: Proyecto[] = [
  {
    nombre: "NexusMarket",
    tipo: "Marketplace web · API y frontend",
    resumen:
      "Conecta compradores y vendedores, y cubre la compra completa: catálogo, inventario, carrito, pedido, pago simulado, factura, envío, devolución y reembolso.",
    puntos: [
      "Cinco roles con permisos propios: comprador, vendedor, operador logístico, supervisor y administrador.",
      "PostgreSQL para lo transaccional y MongoDB para catálogo, carritos y bitácora de inventario.",
      "Más de 400 comprobaciones de punta a punta, con casos de sobreventa y concurrencia, en cada pull request.",
    ],
    tecnologias: ["TypeScript", "React", "Express", "PostgreSQL", "Prisma", "MongoDB", "Docker", "GitHub Actions"],
    enlaces: [
      { texto: "Ver demo", url: "https://nexusmarket-frontend.vercel.app" },
      { texto: "Código de la API", url: `${GITHUB}/nexusmarket-backend` },
      { texto: "Código del frontend", url: `${GITHUB}/nexusmarket-frontend` },
    ],
    imagenes: [
      { archivo: "nx-catalogo.jpg", alt: "Catálogo de NexusMarket con productos, filtros y precios" },
      { archivo: "nx-ventas.jpg", alt: "Reporte de ventas de NexusMarket con ingresos y productos más vendidos" },
    ],
    formato: "escritorio",
    nota: "Desarrollado con asistencia de IA. El método, las decisiones y los problemas resueltos están documentados en la carpeta SDD del repositorio. La API usa un plan gratuito: la primera carga puede tardar un minuto.",
  },
  {
    nombre: "Finanzas App",
    tipo: "App móvil y web · Proyecto en equipo de dos",
    resumen:
      "Finanzas personales para registrar ingresos y gastos, conocer la capacidad de ahorro del mes y avanzar en metas, retos y rachas.",
    puntos: [
      "34 historias de usuario entregadas en dos sprints, incluido un panel de administración.",
      "Una sola base de código en React Native para Android, iOS y web.",
      "API con JWT y bcrypt, desplegada en Render con PostgreSQL en Neon.",
    ],
    tecnologias: ["TypeScript", "React Native", "Expo", "Express", "PostgreSQL"],
    enlaces: [
      { texto: "Ver demo", url: "https://finanzas-app-web.onrender.com" },
      { texto: "Código", url: `${GITHUB}/finanzas-app` },
    ],
    imagenes: [
      { archivo: "fi-inicio.jpg", alt: "Inicio de Finanzas App con el dinero disponible del mes" },
      { archivo: "fi-analisis.jpg", alt: "Análisis mensual con la capacidad de ahorro" },
      { archivo: "fi-metas.jpg", alt: "Metas de ahorro con su progreso" },
    ],
    formato: "movil",
  },
];

// Resultados de la prueba de carga (optimizacion_medicitas.js): documentos revisados por consulta
export const medicitas = {
  resumen:
    "Base de datos en MongoDB para una IPS: citas, historias clínicas, recetas y remisiones. Rechaza, por ejemplo, una receta con un medicamento al que el paciente es alérgico. La prueba de carga simula unos dos años de uso, con 20.000 pacientes y 200.000 citas.",
  consultas: [
    { nombre: "Historial de un paciente", sin: "200.000", con: "13", tiempo: "193 ms → menos de 1 ms" },
    { nombre: "Agenda de un médico en un día", sin: "200.000", con: "5", tiempo: "216 ms → 5 ms" },
    { nombre: "Recetas vigentes de un paciente", sin: "72.066", con: "1", tiempo: "70 ms → 3 ms" },
  ],
};

export const otros = [
  { nombre: "Franquicias API", texto: "API REST por capas para franquicias, sucursales y productos, con Docker Compose.", tecnologias: "Java 17, Spring Boot, MySQL", url: `${GITHUB}/franquicias-api` },
  { nombre: "Leads API", texto: "Prueba técnica: API de leads con filtros, estadísticas y un resumen simulado, preparada para conectar un modelo de IA.", tecnologias: "Node.js, Express, MongoDB, Swagger", url: `${GITHUB}/leads-api` },
  { nombre: "Gestión de asistentes IA", texto: "Prueba técnica: creación y entrenamiento de asistentes simulados, con chat.", tecnologias: "Next.js, TypeScript, Zustand, React Query", url: `${GITHUB}/ai-assistants` },
  { nombre: "Registro de hospitales", texto: "Aplicación de escritorio para pacientes, médicos, salas y camas. Trabajo en equipo.", tecnologias: "C#, Windows Forms, SQL Server", url: `${GITHUB}/RegistroDeHospitales` },
];

export const clinica = {
  nombre: "Sistema administrativo para clínica odontológica",
  texto:
    "Plataforma web que centraliza la operación diaria de la clínica. Fui el desarrollador principal, a cargo de la base de datos, el servidor y la definición de requisitos con los responsables.",
  modulos: ["Pacientes e historial clínico", "Agenda médica y citas", "Facturación electrónica", "Reportes de producción e ingresos", "Doctores, recepción y call center"],
  tecnologias: "React, Redux, Node.js, Express, Firebird SQL y procedimientos almacenados",
  // Textos de la ficha del portafolio
  detalle: [
    { nombre: "Pacientes", texto: "Registro de pacientes e historial clínico." },
    { nombre: "Agenda", texto: "Administración de la agenda médica y las citas." },
    { nombre: "Facturación", texto: "Módulo de facturación electrónica." },
    { nombre: "Reportes", texto: "Producción e ingresos de la clínica." },
    { nombre: "Equipo", texto: "Gestión de doctores, recepción y call center." },
  ],
  capas: [
    { nombre: "Interfaz", texto: "React y Redux" },
    { nombre: "API REST", texto: "Node.js y Express" },
    { nombre: "Base de datos", texto: "Firebird SQL con procedimientos almacenados" },
  ],
  resultado: "Procesos administrativos centralizados, mejor control de la producción clínica y una gestión más ágil de la información financiera y operativa.",
  nota: "Es un sistema privado de la empresa y ya no tengo acceso a él, por eso no hay código, demo ni capturas. Puedo explicar en una entrevista cómo lo construí.",
};

export const experiencia = [
  {
    cargo: "Desarrollador de Software Junior",
    empresa: "Logistic Negotium S.A.S. / Clasis Salus S.A.S.",
    fechas: "Septiembre 2023 – junio 2025",
    logros: [
      "Responsable integral de un sistema administrativo empresarial: requisitos con gerencia, base de datos, backend, frontend y despliegue en producción.",
      "Desarrollo y mantenimiento de aplicaciones web para las áreas administrativa, de facturación y de atención al cliente.",
      "Resolución de incidencias críticas en sistemas productivos.",
      "Capacitación a usuarios finales y equipos de soporte, con menos errores operativos y tickets recurrentes.",
      "Automatización de tareas manuales y soporte de software, servidores y redes.",
    ],
  },
  {
    cargo: "Auxiliar en Desarrollo de Software (prácticas)",
    empresa: "Logistic Negotium S.A.S. / Clasis Salus S.A.S.",
    fechas: "Enero 2023 – agosto 2023",
    logros: ["Soporte y corrección de errores en aplicaciones internas.", "Integración de nuevas tecnologías y mantenimiento de sistemas empresariales."],
  },
];

export const habilidades = [
  { grupo: "Lenguajes", lista: "JavaScript, TypeScript, C# (.NET), HTML5, CSS3" },
  { grupo: "Frontend", lista: "React, React Native con Expo, Redux" },
  { grupo: "Backend", lista: "Node.js, Express, APIs REST, Spring Boot (básico)" },
  { grupo: "Bases de datos", lista: "Firebird, MySQL, PostgreSQL, MongoDB (básico), SQL Server (básico)" },
  { grupo: "Herramientas", lista: "Git, GitHub, Postman, Docker (básico), AWS (fundamentos)" },
  { grupo: "Forma de trabajo", lista: "Arquitectura por capas, principios SOLID, Scrum" },
];

export const formacion = [
  { titulo: "Tecnología en Desarrollo de Software", lugar: "Institución Universitaria Pascual Bravo", fecha: "2024 – actualidad", enPortafolio: true },
  { titulo: "Técnico Laboral en Programación de Software", lugar: "SENA, Centro de Servicios y Gestión Empresarial", fecha: "2023", enPortafolio: true },
  { titulo: "Inglés", lugar: "Academia de Idiomas SMART", fecha: "En curso", enPortafolio: true },
  { titulo: "Técnico Laboral como Asistente en Organización de Eventos", lugar: "I. U. Colegio Mayor de Antioquia", fecha: "2021", enPortafolio: false },
  { titulo: "Bachiller Académico", lugar: "I. E. Monseñor Francisco Cristóbal Toro", fecha: "2021", enPortafolio: false },
];
