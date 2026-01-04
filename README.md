# viveCR - Discovering Costa Rica

Plataforma web responsive estilo Airbnb para descubrir y reservar experiencias en Pérez Zeledón, Costa Rica.

## Características

- Sistema de autenticación local (sin backend)
- Exploración de experiencias con filtros avanzados
- Sistema de reservas con calendario
- Favoritos y gestión de viajes
- Mapa interactivo de experiencias
- Perfiles de usuario personalizables
- Responsive design (móvil/tablet/desktop)
- Datos persistidos en localStorage
- Sin dependencias de APIs externas

## Contenido Demo

La aplicación incluye 11 experiencias reales de Pérez Zeledón:
- Cataratas Namú
- Eco Chontales Waterfall
- Cloudbridge Nature Preserve
- Mirador del Valle
- Catarata Caldera
- Los Chespiritos
- KM 4 El Quetzal (avistamiento de quetzales)
- KM 3 El Jilguero (observación de aves)
- Los Cusingos Bird Sanctuary
- Feria del Agricultor de San Isidro
- Parque Nacional Chirripó

## Credenciales Demo

Para probar la aplicación sin registrarte:

```
Email: demo@vivecr.cr
Contraseña: 123456
```

## Instalación y Ejecución

### Requisitos previos
- Node.js 18+
- npm o yarn

### Pasos

1. Instalar dependencias:
```bash
npm install
```

2. Iniciar servidor de desarrollo:
```bash
npm run dev
```

3. Abrir en navegador:
```
http://localhost:5173
```

## Scripts Disponibles

- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Compila para producción
- `npm run preview` - Vista previa de build de producción
- `npm run lint` - Ejecuta linter

## Estructura del Proyecto

```
src/
├── components/      # Componentes reutilizables
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── ListingCard.tsx
│   ├── Calendar.tsx
│   ├── BookingCard.tsx
│   ├── Navbar.tsx
│   └── ErrorBoundary.tsx
├── contexts/        # Context API para estado global
│   ├── AuthContext.tsx
│   └── AppContext.tsx
├── lib/            # Utilidades y datos
│   ├── types.ts
│   ├── seedData.ts
│   ├── storage.ts
│   └── utils.ts
├── pages/          # Páginas/rutas
│   ├── Home.tsx
│   ├── Explorar.tsx
│   ├── ListingDetail.tsx
│   ├── Mapa.tsx
│   ├── Favoritos.tsx
│   ├── MisViajes.tsx
│   ├── Auth.tsx
│   ├── Perfil.tsx
│   └── AdminDemo.tsx
├── App.tsx         # Router principal
└── main.tsx        # Entry point
```

## Funcionalidades Principales

### Autenticación
- Login y registro local (sin backend)
- Sesión persistida en localStorage
- Protección de rutas privadas

### Exploración
- Grid de experiencias con cards estilo Airbnb
- Búsqueda por texto
- Filtros: categoría, precio, duración, dificultad, amenidades
- Ordenamiento: recomendados, distancia, precio, duración

### Detalles de Experiencia
- Galería de imágenes con navegación
- Información completa: descripción, qué incluye, qué llevar, reglas, seguridad
- Reseñas de usuarios
- Información del anfitrión
- Sistema de reservas integrado

### Reservas
- Calendario interactivo con fechas bloqueadas
- Selección de número de personas
- Notas para el anfitrión
- Cálculo automático de precios
- Código de confirmación
- Gestión en "Mis Viajes"

### Mapa
- Mapa interactivo real con Leaflet y OpenStreetMap
- Pines personalizados con coordenadas GPS reales
- Popups con información y preview
- Navegación fluida al hacer zoom/pan
- Botón para recentrar
- Sidebar colapsable (responsive)
- Navegación a detalle desde mapa

### Perfil
- Edición de nombre y avatar
- Selección de preferencias e intereses
- Visualización de favoritos y reservas

## Panel Admin Demo

Accede a `/admin-demo` para:
- Ver estado del localStorage
- Cargar datos seed
- Restablecer todo (reset completo)
- Simular errores (probar ErrorBoundary)
- Ver logs del sistema

## Resetear Demo

Si necesitas reiniciar la aplicación al estado inicial:

1. Ve a `/admin-demo`
2. Haz clic en "Restablecer todo"
3. O limpia manualmente localStorage en DevTools

## Tecnologías Utilizadas

- **React 18** - Framework UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool
- **React Router DOM** - Navegación
- **Tailwind CSS** - Estilos
- **Leaflet + React Leaflet** - Mapas interactivos
- **date-fns** - Manejo de fechas
- **Lucide React** - Iconos
- **localStorage** - Persistencia local

## Diseño y Estética

La aplicación combina:
- Inspiración Airbnb para UX/UI moderna
- Estética sutil de mapa antiguo/cartografía
- Paleta de colores: neutros cálidos (stone) + acentos ámbar/terracota
- Tipografía: Inter para cuerpo, handwritten para títulos destacados
- Texturas sutiles de papel vintage
- Responsive design mobile-first

## Consideraciones de Desarrollo

- **Sin "cargando infinito"**: Todos los datos se cargan síncronamente
- **Manejo de errores**: ErrorBoundary global + fallbacks
- **Validaciones**: Fechas, capacidad, disponibilidad
- **Responsive**: Probado en móvil, tablet y desktop
- **Accesibilidad**: Contraste adecuado, navegación por teclado
- **Performance**: Imágenes optimizadas de Pexels

## Futuras Mejoras (Fuera del scope demo)

- Integración con backend real
- Pagos reales con Stripe
- Chat en tiempo real
- Notificaciones
- Sistema de reviews completo
- Mapa con tiles reales (Google Maps / Mapbox)
- Expansión a todo Costa Rica
- App móvil nativa
- Panel de anfitriones

## Licencia

Proyecto demo educativo. Las imágenes son de Pexels (licencia libre).

## Créditos

- Desarrollado como demo de aplicación web completa
- Datos de lugares reales de Pérez Zeledón, Costa Rica
- Imágenes: [Pexels](https://www.pexels.com)

---

**viveCR** - Descubriendo lo mejor de Costa Rica, un lugar a la vez.
