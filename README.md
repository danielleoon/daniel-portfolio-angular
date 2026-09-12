# Portafolio de Daniel León — Angular

Reescritura en Angular 19 del portafolio que antes estaba hecho en Flutter Web
(`cv_daniel`). Conserva el mismo diseño, las mismas animaciones, los mismos
textos en español/inglés y los mismos assets.

## Arranque

```bash
npm install
npm start            # http://localhost:4200
npm run build        # genera dist/portfolio_daniel_leon/browser
```

## Arquitectura

El código sigue una arquitectura limpia en tres capas, con las dependencias
apuntando siempre hacia dentro: `presentation → domain ← data`.

```
src/app/
├── domain/                  Núcleo, sin dependencias de Angular ni de la UI
│   ├── entities/            Project, NavItem, Experience, LocalizedText…
│   ├── repositories/        Puertos abstractos (contratos)
│   └── usecases/            Una acción de negocio por clase
│
├── data/                    Implementaciones de los puertos
│   ├── datasources/local/   Catálogo de proyectos, textos i18n, rutas de assets
│   ├── datasources/remote/  API del formulario de contacto
│   └── repositories/        *.repository.impl.ts
│
├── core/                    Infraestructura transversal
│   ├── di/                  Enlaza cada puerto con su implementación
│   ├── layout/              ViewportService: port de `adaptive.dart`
│   └── utils/               Curvas y tiempos de Flutter → CSS, enlaces, scroll
│
└── presentation/            Todo lo visual
    ├── theme/               Tokens de color, tipografías y breakpoints (SCSS)
    ├── state/               Signals de idioma y de transición entre páginas
    ├── shared/              Componentes y directivas reutilizables
    ├── layout/              Navbar, drawer, footers, armazón de página
    └── pages/               Una carpeta por página
```

El dominio no conoce a Angular más allá de `@Injectable`, y `core/di` es el
único sitio donde se decide qué implementación resuelve cada contrato: cambiar
los proyectos de un archivo local a una API es tocar un solo archivo.

### Cómo se conservaron las animaciones

Flutter anima con `AnimationController` + `Interval(begin, end, curve)`. Aquí eso
se traduce a CSS conservando los tiempos exactos:

- `core/utils/animation.ts` mapea cada curva de Flutter a su `cubic-bezier`
  equivalente y convierte un `Interval` sobre un controller de *D* ms en
  `delay = begin × D` y `duration = (end − begin) × D`.
- `ViewportService` replica `adaptive.dart`: el diseño original define tamaños
  como fracciones del viewport, no con media queries, así que se calculan en
  TypeScript para mantener las proporciones exactas.
- `RevealOnScrollDirective` sustituye a `VisibilityDetector` con
  `IntersectionObserver`.
- Todas las animaciones respetan `prefers-reduced-motion`.

## Páginas

| Ruta | Contenido |
| --- | --- |
| `/home` | Hero, proyectos destacados y pie con llamada a la acción |
| `/about` | Presentación, historia, stack y contacto |
| `/works` | Catálogo completo de proyectos |
| `/experience` | Trayectoria profesional |
| `/contact` | Formulario que abre el cliente de correo |
| `/project-detail/:id` | Ficha del proyecto, álbum y siguiente proyecto |
| `/privacy-policy` | Política de privacidad |
| `/certifications` | Certificaciones (no enlazada desde el menú) |

## Pendientes heredados del proyecto anterior

Dos cosas vienen así del portafolio en Flutter y conviene resolverlas:

- **Certificaciones**: las imágenes (`cmu_cert.png`, `associate_android_dev.png`,
  `cloud_developer_cert.png`, `data_science_cert.png`, `android_basics_cert.png`)
  no existen en el repositorio, así que las tarjetas salen vacías. La página
  sigue fuera del menú, igual que antes.
- **Política de privacidad**: el texto está en inglés, menciona apps ajenas
  (Drop, FoodyBite, Roam…) y un correo que no es el de Daniel. Es contenido
  heredado de la plantilla original y habría que reescribirlo.

## Despliegue

El mismo commit en `main` publica en dos sitios a la vez. Ambos compilan el
mismo código, pero con parámetros distintos porque se sirven desde rutas
distintas.

### Vercel (raíz del dominio)

`vercel.json` define el build y cómo se sirve el resultado:

- `buildCommand` apunta a `npm run build:vercel`, que compila en producción y
  después ejecuta `scripts/resolve-site-url.mjs`.
- `rewrites` manda cualquier ruta que no sea un archivo a `index.html`, para que
  el router de Angular resuelva `/about`, `/works`, etc. al entrar directamente
  o al recargar.
- `headers` marca como inmutables los bundles y las fuentes (`/media`), que
  llevan hash en el nombre. El resto queda con el revalidado por defecto de
  Vercel, así que reemplazar una imagen de `assets/` se ve al instante.

`resolve-site-url.mjs` sustituye `__SITE_URL__` en `index.html` por el dominio
de producción que Vercel expone en `VERCEL_PROJECT_PRODUCTION_URL`. Se usa el
dominio de producción incluso en las previews para que la tarjeta de Open Graph
apunte siempre a la URL canónica. Para reproducirlo en local:

```bash
SITE_URL=https://tu-dominio/ npm run build:vercel
```

### GitHub Pages (subruta `/<repo>/`)

`.github/workflows/deploy-gh-pages.yml` compila y publica en la rama `gh-pages`
en cada push a `main`. El `--base-href` se toma del nombre del repositorio, y se
copia `index.html` como `404.html` para que las rutas de la SPA funcionen al
entrar directamente por una URL.

Para que el sitio quede publicado hay que activar GitHub Pages en
**Settings → Pages → Source: Deploy from a branch → `gh-pages` / root**.
