# Koltin Technical Test
Aplicación de mensajería en tiempo real para equipos con canales, mensajes directos y notificaciones.


## 🛠️ Tecnologías Utilizadas

### Backend
- **Framework:** Laravel 12 (PHP 8.2)
- **Base de Datos:** PostgreSQL 16
- **Autenticación:** Laravel Sanctum (Bearer Token)
- **WebSockets:** Laravel Reverb
- **Jobs/Queue:** Database Queue Driver
- **API:** RESTful JSON API

### Frontend
- **Framework:** React 18 con TypeScript
- **Build tool y desarrollo:** Vite
- **Estilos:** TailwindCSS
- **Routing:** React Router v6
- **Validación:** Zod + React Hook Form
- **WebSocket Client:** Laravel Echo + Pusher JS
- **HTTP Client:** Fetch API nativo

### Infraestructura
- **Docker Compose** - Orquestación de 5 servicios


## 🚀 Inicio Rápido

### 1. Requisitos Previos
```
✓ Docker Desktop instalado y corriendo
✓ Puertos libres: 5173, 8000, 8080, 5432
✓ Clonar el proyecto: https://github.com/NetoGalvan/koltin-egalvan.git
```

### 2. Levantar el Proyecto, Desde consola

# Navegar a la carpeta del proyecto
cd koltin
# Iniciar todos los servicios
docker-compose up -d
# Cuando se cree el contenedor con los servicio y las migraciones se hallan ejecutado llenar las tablas de (Usuarios y Canales)
docker-compose exec backend php artisan db:seed
# Esperar ~1 o 2 minutos para inicialización completa

### 3. Acceder a la Aplicación
```
Abrir navegador: http://localhost:5173
```

### 4. Credenciales de Prueba
```
Email: egalvan@koltin.com
Email: bob@koltin.com
Email: carlos@koltin.com
Email: diana@koltin.com
Email: erik@koltin.com
Email: fatima@koltin.com
Email: george@koltin.com
Email: hannah@koltin.com
Email: ivan@koltin.com
Email: julia@koltin.com

Todas tienen el mismo
Password: password
```

**¡Listo!** Ya puedes usar la aplicación.


## 🏗️ Arquitectura

┌──────────────┐
│   Frontend   │ ←── React + TypeScript (localhost:5173)
│  (React/TS)  │
└──────┬───────┘
       │ HTTP REST + WebSocket
       ↓
┌──────────────┐     ┌──────────────┐
│   Backend    │ ←──→│  PostgreSQL  │
│  (Laravel)   │     │   Database   │
└──────┬───────┘     └──────────────┘
       │
       ├──→ Reverb (WebSocket Server)
       └──→ Queue Worker (Jobs)


## 📡 Servicios Docker

| Servicio | Puerto | Descripción |
|----------|--------|-------------|
| frontend | 5173 | Aplicación React |
| backend | 8000 | API Laravel |
| reverb | 8080 | WebSocket Server |
| queue | - | Procesador de trabajos |
| db | 5432 | PostgreSQL |

Nota> Si quieres conectarte con un manejador de BD local usa el puerto 5435


## 🔧 Comandos Útiles

### Ver Logs
```bash
docker-compose logs -f           # Todos los servicios
docker-compose logs -f backend   # Solo uno
```

### Reiniciar
```bash
docker-compose restart           # Todo
docker-compose restart frontend  # Solo uno
```

### Detener
```bash
docker-compose down              # Detener servicios
docker-compose down -v           # Detener y borrar datos
```

### Estado
```bash
docker-compose ps                # Ver servicios corriendo
curl http://localhost:8000/api/health  # Verificar backend
```


## 📊 Base de Datos

### Estructura Principal
- **users** - Usuarios del sistema
- **channels** - Canales de equipo (#general, etc)
- **messages** - Mensajes (canales + Mensajes Directos)
- **direct_conversations** - Conversaciones 1-a-1
- **message_mentions** - Menciones @usuario
- **notifications** - Notificaciones de usuarios


## 📁 Estructura del Código

```
koltin/
├── backend/                # Laravel 12
│   ├── app/
│   │   ├── Http/Controllers/
│   │   ├── Models/
│   │   ├── Events/
│   │   └── Jobs/
│   ├── database/
│   │   ├── migrations/    # 11 tablas
│   │   └── seeders/       # Datos de prueba
│   └── routes/api.php     # 17 endpoints
│
├── frontend/              # React 18 + TypeScript
│   └── src/
│       ├── components/    # Componentes UI
│       ├── pages/         # Login, Dashboard
│       ├── routes/        # Private and Public
│       ├── hooks/         # WebSocket hooks
│       └── services/      # Configuración API
│       └── types/         # Interfaces
│       └── utils/         # Helpers
│
└── docker-compose.yml     # 5 servicios
```
