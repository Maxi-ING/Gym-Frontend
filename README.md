# FitAnalytics AI · Frontend

Aplicación web en **React, TypeScript, Vite y Chart.js**. Los socios registran entrenamientos, revisan su progreso y consultan una estimación de carga para la semana siguiente. Los administradores gestionan cuentas y ejercicios.

[Aplicación en Vercel](https://gym-frontend-beta-eight.vercel.app/) · [Backend](https://github.com/Maxi-ING/GymAI-Backend) · [Swagger](https://gym-ai-backend-2ne5.onrender.com/docs)

## Acceso de prueba

Abre la [aplicación publicada](https://gym-frontend-beta-eight.vercel.app/) y selecciona **Iniciar sesión**. Estas cuentas de exposición usan la API de producción y guardan los datos en PostgreSQL.

| Usuario   | Correo electrónico                   | Rol           | Contraseña                 | Módulos con acceso                                                               |
| --------- | ------------------------------------ | ------------- | -------------------------- | -------------------------------------------------------------------------------- |
| Alexander | `expo-fit-20261201-278f@example.com` | Socio         | Contraseña: LagoSolFlora270028123
| Inicio y progreso, Entrenamiento, Análisis y metas, Perfil y Configuración       |
| Maximo    | `expo-maximo-6ad770@example.com`     | Administrador | nK6OzsSW0kprBKvYZzf98cmOe_sAa! | Resumen, Usuarios, Gestión de entrenamientos, Ejercicios, Perfil y Configuración |

Alexander tiene un perfil completo, entrenamientos de ocho semanas y metas de ejemplo. Maximo puede consultar su ficha y su historial desde **Usuarios**. Las contraseñas se entregan al equipo en privado.

**Explorar demo** y **Explorar demo de administrador** abren modos separados con datos ficticios que se reinician al recargar.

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
