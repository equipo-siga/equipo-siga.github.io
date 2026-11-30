# SIGA · Sitio informativo

Página informativa de **SIGA (Sistema Integral de Gestión de Alertas)**, el proyecto final del equipo para los Bomberos Voluntarios de Ezeiza (Universidad Provincial de Ezeiza).

Es un sitio estático (HTML, CSS y JavaScript, sin dependencias ni build), así que se puede publicar gratis en GitHub Pages, Netlify o cualquier hosting.

## Estructura

```
index.html            Contenido de la página
css/styles.css        Estilos (paleta de SIGA)
js/main.js            Menú móvil, sección activa, animaciones y visor de capturas
img/                  Logos de SIGA y UPE (SVG)
img/equipo/           Fotos del equipo (600×600, cuadradas)
img/capturas/         Capturas del sistema (tomadas del manual de usuario)
.nojekyll             Le indica a GitHub Pages que publique los archivos tal cual
```

## Verlo en la compu

Abrir `index.html` con doble clic alcanza. Para probarlo como en un servidor:

```bash
python -m http.server 8000
```

y entrar a http://localhost:8000

## Publicar en GitHub Pages

1. Crear un repositorio en GitHub (por ejemplo `siga-web`) y subir el contenido de esta carpeta a la raíz:
   ```bash
   git init
   git add .
   git commit -m "feat: sitio informativo de SIGA"
   git branch -M main
   git remote add origin https://github.com/USUARIO/siga-web.git
   git push -u origin main
   ```
2. En el repositorio: **Settings → Pages**.
3. En **Build and deployment**, elegir *Source: Deploy from a branch*, rama `main` y carpeta `/ (root)`. Guardar.
4. En uno o dos minutos queda publicada en `https://USUARIO.github.io/siga-web/`.

## Completar lo que falta

En `index.html`, sección **Quiénes somos**, hay comentarios `<!-- Falta ... -->` en cada tarjeta incompleta.

- **Foto** (Gonzalo y Martín): guardar la foto en `img/equipo/` (por ejemplo `gonzalo.jpg`, cuadrada, 600×600) y reemplazar
  ```html
  <span class="persona__foto persona__inicial" role="img" aria-label="Foto de Gonzalo (pendiente)">G</span>
  ```
  por
  ```html
  <img class="persona__foto" src="img/equipo/gonzalo.jpg" alt="Foto de Gonzalo" width="600" height="600" loading="lazy">
  ```
- **LinkedIn** (Diego y Gonzalo): copiar el bloque `<a class="persona__linkedin" ...>` de otra tarjeta, pegarlo debajo del `<h3>` y cambiar la dirección y el nombre del `aria-label`.
