# Publicar en la tienda de Mozilla

Todo listo para copiar y pegar. Nada de esto se ha enviado todavía.

## Antes: la cuenta

1. En [addons.mozilla.org](https://addons.mozilla.org) → **Registrarse**.
2. En tu perfil de esa página pon un **nombre público** (por ejemplo, `IngeNelsonG`). Será el autor que vea la gente. No escribas tu correo en la biografía ni en la ficha.

## Subirla

1. [Enviar un complemento nuevo](https://addons.mozilla.org/developers/addon/submit/) → **En este sitio** (*On this site*).
2. Sube `sin-scroll-firefox.zip`. Se crea con `./empacar.sh`.
3. Plataformas: **Firefox** y **Firefox para Android**.
4. ¿Código fuente aparte? **No**: el paquete ya lleva el código sin comprimir ni ocultar.
5. Llena la ficha con los textos de abajo y envía.

Mozilla dice que puede tardar hasta 24 horas, o más si la revisa una persona.

## Ficha

**Nombre:** Sin Scroll

**Dirección:** `sin-scroll`

**Resumen** (máximo 250 caracteres):

> Instagram y YouTube sin Reels, sin Shorts y sin feed infinito. Quedan los mensajes, la búsqueda y los videos normales. Al entrar, una pausa corta te pregunta a qué vienes.

**Descripción:**

```markdown
Entra a Instagram y YouTube a lo que ibas, y sal.

**Se va**

- Instagram: Reels, feed de inicio y cuadrícula de Explorar.
- YouTube: Shorts, inicio y recomendados. En computador, también la reproducción automática.

**Se queda**

- Instagram: mensajes, historias, perfiles y búsqueda.
- YouTube: búsqueda, suscripciones y videos normales.

**La pausa**

Al entrar sale "¿A qué vienes?", con el botón Salir primero. Entrar se activa a los 10 segundos. Vuelve cada 15 minutos.

**Tus datos**

No recoge ni envía nada. Solo corre en Instagram y YouTube.

**Ten en cuenta**

- Funciona en las páginas web dentro de Firefox, no en las apps de Instagram y YouTube. En el celular, quita o inhabilita esas apps.
- Los sitios cambian cada tanto y alguna regla puede dejar de servir. Si pasa, cuéntalo en la página de soporte.

Código abierto y gratis. No está afiliado a Instagram, Meta, YouTube ni Google.
```

**Categorías** (Firefox y Android): *Social & Communication* y *Photos, Music & Videos*.

**Correo de soporte:** déjalo vacío; sería público.

**Sitio de soporte:** `https://github.com/IngeNelsonG/sin-scroll/issues`

**Licencia:** MIT

**Política de privacidad:** no marcar. Solo se exige si se envían datos.

**Notas para quien revisa** (en inglés, no son públicas):

```text
The add-on is one content script, with no build step, no remote code and no network requests.

How to test (no account needed):
1. Open https://www.youtube.com/ : a full-screen pause appears. "Salir" (Leave) goes to about:blank;
   "Entrar" (Enter) is enabled after 10 seconds. The home feed and Shorts are hidden.
2. Open https://www.youtube.com/shorts/aqz-KE-bpKQ : it redirects to the normal /watch player.
3. Open https://www.instagram.com/reels/ : it redirects to /direct/inbox/ (Instagram then asks to log in).
The pause shows again after 15 minutes. To see it sooner, delete "sin-scroll-entrada" from the site's localStorage.

Storage: the time of the last entry (localStorage) and the last redirect (sessionStorage), both in the page's own storage.
Nothing leaves the browser. The interface is in Spanish.
```

**Capturas** (en [`tienda/`](tienda/), en este orden):

1. `1-celular.png`: En el celular: la pausa, el inicio vacío y un Short abierto como video normal.
2. `2-pausa.png`: La pausa al entrar, en computador.
3. `3-inicio.png`: El inicio de YouTube, sin videos ni Shorts.
4. `4-short.png`: Un Short se abre como video normal, sin recomendados.

## Después de publicar

- En las guías de Android y de Firefox para computador, cambiar Violentmonkey por el enlace de la tienda.
- Avisar a quien ya usa Violentmonkey que quite de ahí `sin-scroll`. Con los dos, la pausa sale doble.
- Para una versión nueva: subir el número en `sin-scroll.user.js` y `manifest.json`, correr `./empacar.sh` y subir el
  paquete en la **misma** ficha. Firefox la actualiza solo.
