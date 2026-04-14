# 📚 Documentación de Desarrollo - NBA Stats

## 🎯 Visión General

NBA Stats es una plataforma web profesional para seguimiento de estadísticas, jugadores y curiosidades de la NBA. Inicialmente está desarrollada como un frontend puro (HTML/CSS/JS), con planes para agregar un backend escalable en futuras fases.

## 🏗️ Arquitectura del Proyecto

### Fase 1: Frontend (Actual)
- **Framework**: JavaScript Vanilla (ES6+)
- **Styling**: CSS3 con variables y Flexbox/Grid
- **Datos**: JSON embebido en config.js
- **SIN dependencias externas**

### Fase 2: Backend (Planeado)
- **API**: Node.js/Express o Python/Flask
- **Base de Datos**: PostgreSQL o MongoDB
- **Autenticación**: JWT
- **Documentación**: Swagger/OpenAPI

---

## 📐 Estructura de Datos

### Modelo de Jugador
```javascript
{
  id: number,
  nombre: string,
  equipo: string,
  posicion: "Base" | "Escolta" | "Alero" | "Ala-Pívot" | "Pívot",
  numero: number,
  altura: string (ej: "2.06m"),
  peso: string,
  pais: string,
  imagen: string (emoji o URL)
}
```

### Modelo de Estadísticas
```javascript
{
  jugadorId: number,
  temporada: string (ej: "2023-24"),
  equipo: string,
  ppg: number (Puntos Por Juego),
  apg: number (Asistencias Por Juego),
  rpg: number (Rebotes Por Juego),
  fga: number (Intentos de Campo),
  fgm: number (Tiros de Campo Anotados),
  tpa: number (Intentos de Triples),
  tpm: number (Triples Anotados)
}
```

### Modelo de Curiosidad
```javascript
{
  id: number,
  titulo: string,
  descripcion: string,
  fecha: string (ej: "1961-62"),
  icono: string (emoji)
}
```

### Modelo de Récord
```javascript
{
  posicion: number,
  jugador: string,
  equipo: string,
  valor: number,
  periodo: string (ej: "1969-1989")
}
```

---

## 🔌 API REST (Planeada - Fase 2)

### Endpoints Propuestos

#### Jugadores
```
GET    /api/v1/players              # Obtener todos
GET    /api/v1/players/:id          # Obtener uno
GET    /api/v1/players?team=Lakers  # Filtrar por equipo
GET    /api/v1/players?position=PG  # Filtrar por posición
POST   /api/v1/players              # Crear (Admin)
PUT    /api/v1/players/:id          # Actualizar (Admin)
DELETE /api/v1/players/:id          # Eliminar (Admin)
```

#### Estadísticas
```
GET    /api/v1/stats/:playerId/:season   # Por jugador y temporada
GET    /api/v1/stats/season/:season      # Por temporada completa
GET    /api/v1/stats/top/:type           # Top 5 (ppg, apg, rpg)
```

#### Curiosidades
```
GET    /api/v1/trivia              # Obtener todas
GET    /api/v1/trivia/:id          # Obtener una
GET    /api/v1/trivia?search=query # Buscar
```

#### Récords
```
GET    /api/v1/records/:type       # puntos, asistencias, rebotes, campeonatos
```

#### Búsqueda
```
GET    /api/v1/search?q=query      # Búsqueda global
```

---

## 🛠️ Guía de Desarrollo

### Cómo Agregar un Nuevo Jugador

1. Abre `js/config.js`
2. Busca el array `jugadores`
3. Agrega un nuevo objeto:
```javascript
{
    id: 9,
    nombre: "Nuevo Jugador",
    equipo: "Toronto Raptors",
    posicion: "Base",
    numero: 7,
    altura: "1.90m",
    peso: "95kg",
    pais: "Canadá",
    imagen: "🏀"
}
```
4. Guarda y actualiza el navegador

### Cómo Agregar Estadísticas

En `js/config.js`, agrega a `estadisticas`:
```javascript
{
    jugadorId: 9,
    temporada: "2023-24",
    equipo: "Raptors",
    ppg: 20.5,
    apg: 7.2,
    rpg: 4.3,
    fga: 14.1,
    fgm: 8.5,
    tpa: 5.2,
    tpm: 1.8
}
```

### Cómo Cambiar Colores

Edita `css/variables.css`:
```css
:root {
    --primary-color: #1f41bf;      /* Azul */
    --secondary-color: #ce1141;    /* Rojo */
    --accent-color: #fdb827;       /* Dorado */
    --dark-bg: #0a0e27;            /* Negro */
}
```

---

## 🚀 Próximas Características

### Corto Plazo (Frontend)
- [ ] Gráficos de estadísticas (Chart.js)
- [ ] Comparador de jugadores
- [ ] Línea temporal de curiosidades
- [ ] Más datos de jugadores
- [ ] Imágenes de jugadores (vs emojis)
- [ ] Integración con API pública NBA

### Mediano Plazo (Backend)
- [ ] Backend API REST
- [ ] Base de datos
- [ ] Sistema de usuarios
- [ ] Autenticación JWT
- [ ] Favoritos por usuario
- [ ] Historial de búsquedas

### Largo Plazo
- [ ] Notificaciones en tiempo real
- [ ] Predicciones con ML
- [ ] Comunidad y comentarios
- [ ] App móvil (React Native)
- [ ] PWA (Progressive Web App)

---

## 📊 Módulos Principales

### config.js
- Contiene todos los datos iniciales
- Exporta `nbaData` global
- Fácil de expandir

### data-manager.js
- Clase `DataManager` para gestionar datos
- Métodos de filtrado y búsqueda
- Cálculos estadísticos
- Exporta instancia global `dataManager`

### ui-components-new.js
- Clase `UIComponents` con métodos estáticos
- Genera HTML para componentes
- Funciones de utilidad (limpiar, mostrar, etc)

### search.js
- Modalidad de búsqueda global
- Atajos de teclado
- Resultados en tiempo real
- Integración con DataManager

### app.js
- Inicialización de la app
- Event listeners
- Renderizado inicial
- Gestión de filtros y modales
- Actualización dinámica de DOM

---

## ✅ Checklist de Calidad

- [x] Código limpio y modular
- [x] Sin dependencias externas
- [x] Responsivo (mobile-first)
- [x] Accesible (WCAG básico)
- [x] Búsqueda funcional
- [x] Filtros dinámicos
- [x] Modal de detalles
- [x] Documentación completa
- [ ] Tests unitarios (futuro)
- [ ] CI/CD (futuro)

---

## 🤝 Contribuir

Para agregar nuevas características:
1. Crea una rama desde `main`
2. Haz cambios pequeños y focalizados
3. Prueba en navegadores múltiples
4. Abre un Pull Request con descripción clara

---

## 📞 Soporte

Para reportar bugs o sugerencias, crea un issue con:
- Descripción clara del problema
- Pasos para reproducir
- Navegador y sistema operativo
- Screenshots si aplica

---

**Última actualización:** 2026-04-14

