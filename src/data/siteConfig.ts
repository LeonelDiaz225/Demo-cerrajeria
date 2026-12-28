export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  urgentAvailable: boolean;
}

export interface SiteConfig {
  businessName: string;
  tagline: string;
  phone: string;
  phoneDisplay: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  schedule: string;
  coverageArea: string[];
  features: {
    title: string;
    description: string;
    icon: string;
  }[];
  services: ServiceItem[];
}

export const siteConfig: SiteConfig = {
  businessName: "Cerrajería 24hs Gordo Paloma",
  tagline:
    "Servicio de cerrajería de urgencia y trabajos programados. Llegamos en 20 minutos.",
  phone: "+5493425199999",
  phoneDisplay: "3425199999",
  whatsappNumber: "5493425199999",
  whatsappDefaultMessage:
    "Hola, necesito asistencia de urgencia con una cerrajería.",
  schedule:
    "Atención Urgencias 24 hs / Trabajos programados Lunes a Sábados de 8 a 20hs",
  coverageArea: [
    "Santa Fe Capital",
    "La Guardia",
    "Colastine",
    "San Jose del Rincon",
    "Arroyo Leyes",
    "Santa Rosa de Calchines",
  ],
  features: [
    {
      title: "Llegada en 20 minutos",
      description:
        "Móviles propios distribuidos estratégicamente para asistirte sin demoras.",
      icon: "Clock",
    },
    {
      title: "Presupuesto sin cargo",
      description:
        "Te informamos el costo exacto antes de realizar cualquier trabajo.",
      icon: "ShieldCheck",
    },
    {
      title: "Garantía Escrita",
      description:
        "Trabajamos con primeras marcas y garantizamos todas nuestras instalaciones.",
      icon: "Award",
    },
  ],
  services: [
    {
      id: "urgencias",
      title: "Aperturas de Urgencia",
      description:
        "Apertura de puertas de hogar o comercio sin romper la cerradura en la gran mayoría de los casos.",
      iconName: "KeyRound",
      urgentAvailable: true,
    },
    {
      id: "autos",
      title: "Cerrajería del Automotor",
      description:
        "Apertura de vehículos nacionales e importados. Llaves codificadas y reparación de tambores.",
      iconName: "Car",
      urgentAvailable: true,
    },
    {
      id: "cambios",
      title: "Cambio de Cerraduras",
      description:
        "Instalación y reemplazo de cerraduras de seguridad, bulones y sistemas multipunto.",
      iconName: "Lock",
      urgentAvailable: true,
    },
    {
      id: "copias",
      title: "Duplicado de Llaves",
      description:
        "Copias de alta precisión para viviendas, portones automáticos y llaves computarizadas.",
      iconName: "FileKey",
      urgentAvailable: false,
    },
    {
      id: "comercios",
      title: "Cajas Fuertes y Cortinas",
      description:
        "Apertura, reparación y mantenimiento de cajas fuertes y motores de cortinas metálicas.",
      iconName: "Shield",
      urgentAvailable: true,
    },
  ],
};
