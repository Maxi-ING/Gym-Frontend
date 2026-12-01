# FitAnalytics AI · Frontend

Aplicación web en **React, TypeScript, Vite y Chart.js**. Los socios registran entrenamientos, revisan su progreso y consultan una estimación de carga para la semana siguiente. Los administradores gestionan cuentas y ejercicios.

[Aplicación en Vercel](https://gym-frontend-beta-eight.vercel.app/) · [Backend](https://github.com/Maxi-ING/GymAI-Backend) · [Swagger](https://gym-ai-backend-2ne5.onrender.com/docs)

## Acceso de prueba

Abre la [aplicación en Vercel](https://gym-frontend-beta-eight.vercel.app/) y elige una opción en la pantalla de inicio de sesión.

| Rol             | Acceso de prueba                   | Módulos con acceso                                                                               |
| --------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| Socio / Usuario | **Explorar demo**                  | Panel de progreso, Entrenamiento, Análisis y metas, Perfil y Configuración                       |
| Administrador   | **Explorar demo de administrador** | Panel de administración, Usuarios, Gestión de entrenamientos, Ejercicios, Perfil y Configuración |

Las demos se abren sin correo ni contraseña. Usan datos de ejemplo que se reinician al recargar la página.

## Ejecutar localmente

Usa **Node.js 24**. El proyecto admite versiones desde 22.12.

```bash
git clone https://github.com/Maxi-ING/Gym-Frontend.git
cd Gym-Frontend
npm ci
```

Copia [`.env.example`](.env.example) a `.env` y configura la única variable del frontend:

| Variable       | Local                   | Producción                                 |
| -------------- | ----------------------- | ------------------------------------------ |
| `VITE_API_URL` | `http://localhost:8000` | `https://gym-ai-backend-2ne5.onrender.com` |

En **Vercel → Settings → Environment Variables** puedes consultar `VITE_API_URL`. Es la URL pública de FastAPI. Las credenciales se configuran en el [backend](https://github.com/Maxi-ING/GymAI-Backend#variables-de-entorno).

```bash
npm run dev
```

Abre [localhost:5173](http://localhost:5173). **Iniciar sesión** usa la API y guarda los datos en PostgreSQL.

## Verificación y documentación

```bash
npm run format:check
npm test
npm run build
npx playwright install chromium --only-shell
npm run test:e2e
```

Vercel publica desde `main`. React consume FastAPI en Render y FastAPI persiste los datos en Supabase.

[Contrato API](docs/api-contract.md) · [Convenciones y flujo de entrenamiento](docs/convenciones.md) · [Diseño de interfaz](docs/diseno-interfaz.md)
