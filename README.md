# Cerrajería Landing Page (Plantilla Base Reutilizable)

Plantilla web moderna, modular y optimizada para conversión (CRO), diseñada específicamente para servicios de cerrajería local, urgencias 24 horas y trabajos programados.

[Ver Demo en Vivo](#) *(Opcional: [https://demo-cerrajeria.vercel.app/])*

---

## 🛠️ Stack Tecnológico

El proyecto utiliza un conjunto de herramientas modernas y ligeras enfocadas en rendimiento, velocidad de carga y experiencia de usuario:

- **Vite (v5.2.11):** Entorno de desarrollo ultrarrápido y empaquetador optimizado para producción.
- **React (v18.3.1):** Biblioteca de interfaz de usuario basada en componentes reutilizables.
- **TypeScript (v5.4.5):** Tipado estático para garantizar escalabilidad, robustez y mantenibilidad del código.
- **Tailwind CSS (v3.4.3):** Framework de utilidades CSS para diseño responsivo *mobile-first* y personalización rápida de marcas.
- **lucide-react (v1.96.0):** Iconografía limpia, ligera y moderna acorde a servicios técnicos y de seguridad.

---

## 📁 Arquitectura y Estructura de Carpetas

La estructura en `src/` está organizada de manera modular para separar la lógica de negocio, los componentes visuales y el diseño general:

```text
src/
├── assets/                  # Recursos estáticos e imágenes (si aplica)
├── components/              # Componentes de UI modulares
│   ├── layout/
│   │   ├── Navbar.tsx       # Barra de navegación fija con menú móvil y CTAs de urgencia
│   │   └── Footer.tsx       # Pie de página institucional y copyright
│   ├── sections/
│   │   ├── Hero.tsx         # Propuesta de valor principal y botones de contacto directo
│   │   ├── Services.tsx     # Grilla de servicios (urgencias, automotor, cerraduras, etc.)
│   │   ├── WhyUs.tsx        # Sección de confianza, tiempos de respuesta y garantías
│   │   └── ContactZone.tsx  # Horarios, zonas de cobertura y mapa embebido de Google Maps
│   └── ui/
│       └── WhatsAppFloat.tsx # Botón flotante persistente con animación de pulso para urgencias
├── data/
│   └── siteConfig.ts        # Archivo centralizado con toda la información del negocio
├── index.css                # Estilos globales, directivas de Tailwind y variables de tema
├── App.tsx                  # Ensamblaje principal de la landing page
└── main.tsx                 # Punto de entrada de React
```

---

## 💡 Decisiones de Diseño y Arquitectura

1. **Datos Centralizados (`src/data/siteConfig.ts`):** 
   Toda la información del negocio (nombre, eslogan, teléfonos, número de WhatsApp, horarios, zonas de cobertura y servicios) vive en un único archivo de configuración. Esto permite adaptar la plantilla a un nuevo cliente en cuestión de minutos sin tocar componentes de UI.
2. **Enfoque *Mobile-First* y Conversión (CRO):**
   Pensado para clientes que buscan ayuda urgente desde su celular. Incluye llamados a la acción persistentes y destacados hacia llamadas telefónicas (`tel:`) y chats directos de WhatsApp (`wa.me`) con mensaje preconfigurado.
3. **Estilos y Tema Personalizable:**
   Configurado mediante Tailwind CSS y variables CSS en `src/index.css` (`--color-primary` y `--color-accent`), facilitando la adaptación de la identidad visual a diferentes marcas.
4. **SEO y Open Graph (`index.html`):**
   Metadatos completos (título, descripción, etiquetas Open Graph para redes sociales y WhatsApp) y tipografía optimizada (*Plus Jakarta Sans* desde Google Fonts).
5. **Mapa Embebido:**
   Sección de cobertura con soporte integrado para incorporar iframes oficiales de Google Maps para mostrar la ubicación o base operativa del negocio.

---

## 🚀 Cómo Levantar el Proyecto en Local

### Requisitos Previos
- **Node.js** (versión 18 o superior recomendada)
- **npm** o **pnpm**

### Pasos de Instalación y Ejecución

1. Clonar el repositorio o descomprimir el proyecto.
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Iniciar el servidor de desarrollo local:
   ```bash
   npm run dev
   ```
4. Abrir [http://localhost:5173](http://localhost:5173) en el navegador.

### Comandos Útiles
- **Compilar para producción:**
  ```bash
  npm run build
  ```
- **Previsualizar la versión de producción en local:**
  ```bash
  npm run preview
  ```

---

## ✏️ Guía Rápida de Personalización

Para adaptar esta plantilla a un cliente real de cerrajería, edita los siguientes archivos:

1. **Datos del negocio, servicios y cobertura:** 
   Edita `src/data/siteConfig.ts` (Nombre, teléfono, WhatsApp, horarios, barrios de cobertura y servicios).
2. **Mapa de ubicación:** 
   Reemplaza el código del iframe en `src/components/sections/ContactZone.tsx` con el código de inserción oficial de Google Maps de tu cliente.
3. **SEO, Título y Metadatos:** 
   Modifica el `<title>`, `<meta name="description">` y las etiquetas `og:*` en `index.html`.
4. **Colores de Marca (Opcional):** 
   Ajusta las variables de color `--color-primary` y `--color-accent` en `src/index.css` o en `tailwind.config.js`.

---

## 📦 Deploy (Despliegue)

La aplicación está lista para ser desplegada de forma estática en plataformas como **Vercel**, **Netlify** o **GitHub Pages**:

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`
