### Frontend
- **Framework:** React 18 con TypeScript
- **Bundler:** Vite
- **Estilos:** TailwindCSS
- **Routing:** React Router v6
- **Validación:** Zod + React Hook Form
- **WebSocket Client:** Laravel Echo + Pusher JS
- **HTTP Client:** Fetch API nativo

### Infraestructura
- **Contenedores:** Docker + Docker Compose
- **Servicios:** 5 contenedores independientes
  - PostgreSQL (Base de datos)
  - Backend (Laravel API)
  - Reverb (Servidor WebSocket)
  - Queue (Worker de trabajos)
  - Frontend (Aplicación React)

