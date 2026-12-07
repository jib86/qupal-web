# QuPAL — sitio web

Sitio web institucional del **Laboratorio de Programación y Arquitecturas Cuánticas (QuPAL)** de la Universidad CENFOTEC.

Es un sitio estático de una sola página, bilingüe (español e inglés) y con modo claro y oscuro, escrito en HTML, CSS y JavaScript sin frameworks ni paso de compilación.

Sitio publicado: <https://jib86.github.io/qupal-web/>

## Estructura

```
.
├── index.html                  Página completa (contenido en inglés y español)
├── assets/
│   ├── css/site.css            Estilos
│   ├── js/app.js               Punto de entrada
│   ├── js/modules/             Idioma, modo claro/oscuro, navegación, perfiles del equipo,
│   │                           animaciones de aparición y texturas
│   └── img/                    Logo, favicon, imagen para redes y fotos del equipo
├── scripts/check_site.py       Verificaciones automáticas del sitio
└── .github/                    Integración continua y plantilla de pull requests
```

## Ver el sitio en local

No requiere instalar nada. Desde la raíz del repositorio:

```sh
python3 -m http.server 8000
```

y abrir <http://localhost:8000>.

## Verificaciones

```sh
python3 scripts/check_site.py
```

Comprueba que:

- todos los archivos locales referenciados desde `index.html` existen;
- cada texto con `data-en` tiene su `data-es` (y lo mismo para `data-aria-en` / `data-aria-es`);
- toda imagen tiene texto alternativo (`alt`);
- las fotos del equipo son JPG de 240 × 240 px.

Las mismas verificaciones corren en GitHub Actions en cada push y pull request.

## Convenciones de contenido

- **Bilingüe.** Todo texto visible lleva ambos idiomas en atributos: `data-en="…" data-es="…"`. El contenido inicial del elemento va en inglés.
- **Valores por defecto.** La página abre en español y en modo claro. Si el visitante elige otro idioma o el modo oscuro, su elección se guarda en el navegador (`qupal-language`, `qupal-theme`).
- **Perfiles del equipo.** Cada tarjeta con la clase `member-card` abre una ventana con el perfil. El correo va en el atributo `data-email` de la tarjeta, y el contenido extra (perfil, publicaciones, enlaces) dentro de `<div class="member-profile" hidden>`, también con `data-en` / `data-es`. La tarjeta del coordinador muestra su descripción directamente; los miembros anteriores no tienen ventana.
- **Fotos del equipo.** Recorte cuadrado de 240 × 240 px en JPG, con encuadre de busto (cabeza y parte del pecho), guardadas en `assets/img/team/` con el apellido en minúsculas y sin tildes (por ejemplo `hernandez.jpg`).
- **Nivel de detalle.** Las líneas de investigación se describen en términos generales. No se publican detalles de documentos internos (materiales específicos, métodos, herramientas planificadas, estado de proyectos ni roles internos).
- **Rigor científico.** Cualquier figura o texto técnico (por ejemplo el circuito cuántico de la portada) debe usar notación estándar y ser correcto.

## Publicación

El sitio se publica con GitHub Pages desde la rama `main` (carpeta raíz). Cada push a `main` actualiza <https://jib86.github.io/qupal-web/> en uno o dos minutos. Al cambiar un CSS o JS, subir su número de versión (`?v=`) en `index.html` para que los navegadores no usen la copia anterior.

## Licencia

Copyright © 2026 QuPAL, Universidad CENFOTEC. Todos los derechos reservados. Ver [LICENSE](LICENSE).
