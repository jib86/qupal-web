# Cómo contribuir

## Flujo de trabajo

1. Crear una rama desde `main` con un nombre descriptivo, por ejemplo `contenido/nueva-publicacion` o `fix/menu-movil`.
2. Hacer los cambios y revisarlos en local (`python3 -m http.server 8000`), en escritorio y en móvil, en inglés y en español.
3. Ejecutar `python3 scripts/check_site.py`.
4. Abrir un pull request hacia `main` y completar la lista de la plantilla.

`main` siempre refleja lo que está publicado: no se hacen cambios directos sobre ella.

## Mensajes de commit

En imperativo y en una línea breve que diga qué cambia, por ejemplo:

```
Agrega publicación de QCE 2025
Corrige el recorte de la foto del coordinador
```

## Añadir una publicación

Copiar un bloque existente de la sección de publicaciones en `index.html`, actualizar título, autores, venue, año y enlace (DOI o arXiv), y mantener el orden de la más reciente a la más antigua.

## Añadir o actualizar a un integrante

1. Recortar la foto en cuadrado con encuadre de busto y exportarla a 240 × 240 px en JPG.
2. Guardarla en `assets/img/team/apellido.jpg`.
3. Copiar una tarjeta existente en la sección de equipo y actualizar nombre, rol (`data-en` / `data-es`), correo (`data-email`) y el contenido de su ventana de perfil (`member-profile`).

## Contenido

Ver la sección «Convenciones de contenido» del [README](README.md). En particular, las líneas de investigación se describen en términos generales y nunca se publica información de documentos internos.
