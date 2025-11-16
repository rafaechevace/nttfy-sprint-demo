// lib/sprintsData.ts

// Define la estructura de cada característica
export interface SprintFeature {
  id: number;
  name: string;
}

// Define el objeto principal que mapea un número de sprint a su lista de características
export const sprints: Record<string, SprintFeature[]> = {
  "1": [
    { id: 1, name: "Configuracion de contenedores con Docker" },
    { id: 4, name: "Configuracion de bases de datos" },
    { id: 5, name: "Configuracion de sistema ded almacenamiento de archivos en Cloud (incluido Cold Storage)" },
    { id: 6, name: "Configuracion de sistema de gestion de identidades OAuth2" },
    { id: 8, name: "Configuracion de gestor de contenidos (CMS)" },
    { id: 13, name: "Definicion e implementacion de mecanismos de gobierno de la infraestructura" },
    { id: 14, name: "Automatizacion de despliegues con CI/CD" },
    { id: 17, name: "Configuracion de red privada virtual para seguridad" },
    { id: 18, name: "Configurar base de datos distribuida para catalogos virtuales" },
    { id: 20, name: "Diseño de user experience y user interface (UX/UI)" },
    { id: 22, name: "Portal Web de administracion" },
    { id: 29, name: "Módulo de administracion de perfiles, permisos y usuarios" },
    { id: 30, name: "Registro de usuarios y datos personales" },
    { id: 32, name: "Mecanismos de autenticacion OAuth2 (Inicio/fin de sesion y generacion/propagacion/refresco de tokens)" },
    { id: 33, name: "Mecanismos de autorizacion OAuth2 (validacion de tokens y control de acceso)" },
    { id: 34, name: "Politica de privacidad y Consentimiento GDPR" }
  ],
  "2": [
    { id: 10, name: "Procesos de indexación de contenidos en el repositorio del CMS" },
    { id: 11, name: "Carga masiva de canciones discograficas" },
    { id: 12, name: "Gestion de metadatos de canciones (album, genero, artista, ...)" },
    { id: 16, name: "Actualizacion automatica de catalogos" },
    { id: 19, name: "Integracion con proveedores de musica externos" },
    { id: 49, name: "Sistema de busqueda avanzada por filtros" },
    { id: 21, name: "Implementacion de un reproductor musical" },
    { id: 46, name: "Creacion y comparticion de playlists" },
    { id: 50, name: "Integracion con pasarelas de pago" },
    { id: 53, name: "Prueba gratuita para nuevos usuarios" }
  ],
  "3": [
    { id: 15, name: "Configuracion de balanceador de carga de aplicaciones (ALB)" },
    { id: 45, name: "Arquitectura dirigida por eventos (EDA) - Configuracion de sistema de mensajeria asincrona (e.g. Kafka, RabbitMQ)" },
    { id: 47, name: "Integracion con CDN para baja latencia" },
    { id: 51, name: "Panel de control de gastos de suscripcion" },
    { id: 52, name: "Planes de suscripcion mensual y anual" },
    { id: 55, name: "Promociones y descuentos" },
    { id: 54, name: "Gestion de anuncios para usuarios gratuitos" },
    { id: 56, name: "Soporte para multiples monedas" },
    { id: 82, name: "Registro de empresas anunciantes" },
    { id: 83, name: "Modulo de planificacion de acciones publicitarias" },
    { id: 84, name: "Seguimiento ded accione spublicitarias facturacion y cobro a anunciantes" },
    { id: 85, name: "Generacion de reportes financieros" },
    { id: 86, name: "Gestion de catalogos y artistas" },
    { id: 87, name: "Panel de control para anuncios publicitarios" }
  ],
  "4": [
    { id: 48, name: "Configuracion cloud de alta disponibilidad" },
    { id: 57, name: "Configuracion de sistema de cache distribuido multinivel" },
    { id: 58, name: "Pruebas de carga y estres del sistema" },
    { id: 62, name: "Configuracion de servidores de streaming escalables" },
    { id: 72, name: "Criterios de accesibilidad AAA" },
    { id: 23, name: "Android Native Mobile App" },
    { id: 24, name: "iOS Native  Mobile App" },
    { id: 27, name: "Soporte para contenido en multiples idiomas" },
    { id: 28, name: "Reproductor web responsivo" },
    { id: 26, name: "Espacio Podcasts" }
  ],
  "5": [
    { id: 31, name: "Renovacion/reseteo de password" },
    { id: 43, name: "Implementacion de sistema de notificaciones en tiempo real (Push)" },
    { id: 70, name: "Sistema de notificaciones personalizadas" },
    { id: 91, name: "Clasificacion automatica por generos musicales" },
    { id: 92, name: "Listas automaticas tipo 'Descubrimiento semanal'" },
    { id: 93, name: "Motor de IA para detectar patrones de escucha" },
    { id: 44, name: "Sistema de sugerencia colaborativa" },
    { id: 94, name: "Radio persoanlizada por artista" },
    { id: 95, name: "Recomendaciones basadas en historial de escucha" }
  ],
  "6": [
    { id: 25, name: "Hybrid Mobile App para Android/iOS" },
    { id: 35, name: "Integracion con soporte nativo para Notificaciones Push" },
    { id: 36, name: "Integracion con soporte nativo para Mensajeria asincrona One2One" },
    { id: 65, name: "Integracion con soporte nativo para Localización GPS e integración con mapas" },
    { id: 66, name: "Registro con email y redes sociales" },
    { id: 61, name: "Control de calidad de audio (bitrates)" },
    { id: 63, name: "Modo de reproduccion sin pausas (gapless)" },
    { id: 59, name: "Reproductor con ecualizador integrado" },
    { id: 60, name: "Reproduccion offline en moviles" },
    { id: 96, name: "Reproduccion de letras personalizadas" },
    { id: 97, name: "Continuacion de reproduccion entre dispositivos" },
    { id: 98, name: "Funcion de crossfade entre canciones" },
    { id: 64, name: "Funcionaalidades 'Me gusta' y favoritos" },
    { id: 99, name: "Cifrado de archivos descargados en local" }
  ],
  "7": [
    { id: 88, name: "Configuracion de herramienta de visualizacion de datos (e.g. PowerBI, Qlik,...)" },
    { id: 89, name: "Definicion e implementacion de politicas de mantenimiento para los sistemas" },
    { id: 67, name: "Soporte de autenticacion biometrica en movil" },
    { id: 68, name: "Personalizacion de portada segun habitos de usuario" },
    { id: 69, name: "Seccion 'Lo mas escuchado del año' personalizada" },
    { id: 71, name: "Curacion de contenido editorial" },
    { id: 90, name: "Generacion de playlists automaticas por estado de animo" },
    { id: 100, name: "Recomendaciones geolocalizadas" },
    { id: 101, name: "Encuesta satisfaccion usuario" },
    { id: 102, name: "Suscripcion de planes por parte del anunciante (numero y recurrencia de acciones publicitarias en banners, publicaciones, notificaciones...)" },
    { id: 81, name: "Visualizacion de errores y fallos del sistema" },
    { id: 74, name: "Control de suscripciones y pagos" },
    { id: 78, name: "Dashboard de metricas de uso" },
    { id: 79, name: "Gestion de contratos con discograficas" },
    { id: 103, name: "Analisis de tendencias de escucha" },
    { id: 104, name: "Deteccion de uso indebido o pirateria(tokens, IPs sospechosas)" }
    // Nota: El ID 104 del CSV era 'Control de expiracion de descargas segun licencias'. 
    // He seguido los datos del procesamiento de python, pero puede que los IDs estén desfasados. 
    // Para esta maqueta, el texto es lo más importante.
  ],
  "8": [
    { id: 37, name: "Control parental para menores" },
    { id: 38, name: "Gestion de preferencias de idioma" },
    { id: 39, name: "Gestion de perfiles multiples en una cuenta" },
    { id: 40, name: "Aviso y contador de notificaciones no leidas" },
    { id: 41, name: "Listado y visualizacion de notificaciones dirigidas al usuario" },
    { id: 42, name: "Marcado de notificaciones leidas" },
    { id: 73, name: "Comentarios en playlists publicas" },
    { id: 75, name: "Compartir canciones en redes sociales" },
    { id: 76, name: "Ranking de playlists mas populares" },
    { id: 77, name: "Sistema de insignias para usuarios activos" },
    { id: 105, name: "Colaboracion en playlists grupales" },
    { id: 106, name: "Sistema de mensajeria entre usuarios" },
    { id: 107, name: "Notificaciones de actividad de amigos" },
    { id: 108, name: "Gestion de planes familiares y grupales" }
  ]
};

/**
 * Obtiene un Set con todos los IDs de las features 
 * desde el Sprint 1 hasta el sprint (inclusive)
 * @param sprint - El número del sprint actual
 * @returns Un Set<number> con todos los IDs de las features desbloqueadas
 */
export const getFeaturesUpToSprint = (sprint: number): Set<number> => {
  const allFeatures = new Set<number>();
  for (let i = 1; i <= sprint; i++) {
    // Usamos 'i.toString()' para acceder a las claves del objeto
    const sprintKey = i.toString();
    if (sprints[sprintKey]) {
      sprints[sprintKey].forEach(feature => allFeatures.add(feature.id));
    }
  }
  return allFeatures;
};