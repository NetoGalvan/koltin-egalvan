### Backend
- **Framework:** Laravel 12 (PHP 8.2)
- **Base de Datos:** PostgreSQL 16
- **Autenticación:** Laravel Sanctum (Bearer Token)
- **WebSockets:** Laravel Reverb
- **Jobs/Queue:** Database Queue Driver
- **API:** RESTful JSON API

### Infraestructura
- **Contenedores:** Docker + Docker Compose
- **Servicios:** 5 contenedores independientes
  - PostgreSQL (Base de datos)
  - Backend (Laravel API)
  - Reverb (Servidor WebSocket)
  - Queue (Worker de trabajos)
  - Frontend (Aplicación React)

