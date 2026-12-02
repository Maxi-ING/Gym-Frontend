# FitAnalytics AI · Frontend

Aplicación web en **React, TypeScript, Vite y Chart.js**. Los socios registran entrenamientos, revisan su progreso y consultan una estimación de carga para la semana siguiente. Los administradores gestionan cuentas y ejercicios.

[Aplicación en Vercel](https://gym-frontend-beta-eight.vercel.app/) · [Backend](https://github.com/Maxi-ING/GymAI-Backend) · [Swagger](https://gym-ai-backend-2ne5.onrender.com/docs)

## Acceso de prueba

Abre la [aplicación publicada](https://gym-frontend-beta-eight.vercel.app/) y elige **Iniciar sesión**.

| Usuario   | Correo                  | Rol           | Contraseña                        |
| --------- | ----------------------- | ------------- | --------------------------------- |
| Alexander | `alexander@example.com` | Socio         | PerlaNorteMonte1470343123         |
| Maximo    | `maximo@example.com`    | Administrador | Ke4uLyv3RMYaR1HNExqPrvTNv0ditQAa! |

**Para iniciar sesión como Maximo**, copia la contraseña completa del archivo privado, incluido el signo `!` al final. Evita agregar espacios al pegarla.

Alexander tiene ocho semanas de entrenamientos y metas de ejemplo. Maximo puede consultar su ficha e historial desde **Usuarios**.

Para probar en tu propia instalación, crea una cuenta de socio desde el registro y una de administrador con el comando `create-admin` del [README del backend](https://github.com/Maxi-ING/GymAI-Backend#ejecutar-localmente). Puedes usar `Socio123` y `Admin123` en esas cuentas locales. En la aplicación publicada, usa las claves del equipo.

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
