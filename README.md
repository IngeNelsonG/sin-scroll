# Sin Scroll

Instagram y YouTube en el iPhone, sin Reels, sin Shorts y sin feed infinito.
Gratis, sin cuenta de desarrollador y en un solo archivo que puedes leer completo.

![La pausa al entrar, y la búsqueda de YouTube sin filtro y con filtro](docs/antes-despues.png)

| | Se va | Se queda |
|---|---|---|
| **Instagram** | Reels, feed de inicio, cuadrícula de Explorar | Mensajes, historias, perfiles, búsqueda |
| **YouTube** | Shorts, inicio, recomendados y, en computador, la reproducción automática | Búsqueda, suscripciones, videos normales |

Si alguien te manda un Reel o un Short, se abre solo ese, sin "siguiente".

## Por qué existe

Los límites de tiempo del celular se saltan con un botón. Y borrar Instagram o YouTube
también quita lo útil: los mensajes, un tutorial, una búsqueda.

El iPhone no deja que nadie modifique la app de Instagram por dentro. Pero las dos
tienen versión web, y esa sí se puede limpiar. Por eso son dos piezas:

1. **El filtro** limpia la versión web en Safari.
2. **El candado** quita las apps originales y evita que las reinstales en un mal momento.

## 1. Instalar el filtro

Necesitas un iPhone con iOS 15.4 o superior. Los nombres de los ajustes están en inglés, como en las
capturas; en tu iPhone pueden salir en español.

**Preparar Safari**

1. Instala [Userscripts](https://apps.apple.com/app/userscripts/id1463298887) (gratis y de
   [código abierto](https://github.com/quoid/userscripts)) y ábrela una vez.
2. **Settings → Apps → Safari → Extensions → Userscripts**: actívala.
3. **Settings → Apps → Safari → Preload Top Hit**: apágalo. Encendido, Safari carga la página por
   adelantado y [se salta el filtro](https://github.com/quoid/userscripts/issues/977).

**Poner el filtro**

4. Abre **[este enlace](https://raw.githubusercontent.com/IngeNelsonG/sin-scroll/main/sin-scroll.user.js)**
   en Safari. Vas a ver el código: es normal.
5. Toca el botón de menú, a la izquierda de la dirección → **Userscripts** → **Tap to install**.
   Si no ves *Userscripts*, baja en ese menú.
6. Abre `instagram.com` → el mismo menú → **Userscripts** → permitir siempre **en este sitio web**.
   Repite con `m.youtube.com`. No hace falta darle permiso para todos los sitios.
7. Recarga. Debe salir la pausa "¿A qué vienes?".

<details>
<summary>¿No sale "Tap to install"? Hazlo con la app Archivos</summary>

Descarga [`sin-scroll.user.js`](sin-scroll.user.js) (botón *Download raw file*) y muévelo a
**En mi iPhone → Userscripts**, sin cambiarle el nombre. Sigue en el paso 6.

</details>

**Actualizar:** repite los pasos 4 y 5; dirá *Tap to re-install*. El filtro nunca se actualiza solo.

### Los íconos

Deja **uno solo por sitio**, creado desde Safari:

1. Abre `instagram.com` → **Share → View More → Add to Home Screen**.
2. **Apaga "Open as Web App"**. Encendido, el filtro no corre y vuelven los Reels y los Shorts.
3. Ponle un nombre que reconozcas, como "IG limpio". Repite con `m.youtube.com`.
4. Borra los accesos anteriores: el ícono es idéntico y es fácil abrir el que no es.

**¿Cuál es el bueno?** Ábrelo. El bueno muestra abajo la barra de dirección de Safari y la pausa
"¿A qué vienes?" (si no entraste en los últimos 15 minutos). El malo llena la pantalla, sin esa barra.
Para borrarlo, mantenlo presionado → **Delete Bookmark**, y lee el nombre antes de confirmar.

<img src="docs/ajustes.png" alt="Preload Top Hit apagado en los ajustes de Safari, y Open as Web App apagado al crear el ícono" width="520">

## 2. Poner el candado

Usa el filtro unos días. Cuando confirmes que te sirve:

1. **Borra las apps** de Instagram, YouTube y TikTok, y los navegadores que no sean Safari.
   Tus cuentas no se borran. Con las apps se van sus notificaciones, también las de mensajes.
2. **Bloquea la instalación de apps.** En **Settings → Screen Time → Content & Privacy Restrictions**,
   enciende el interruptor de arriba. Luego *iTunes & App Store Purchases → Installing Apps → Don't Allow*.
3. **Ponle código, y que lo escriba otra persona sin decírtelo.** En **Settings → Screen Time**, baja hasta
   *Passcode & Management → Lock Screen Time Settings* ([pasos de Apple para iOS 27](https://support.apple.com/126533)).
4. **Cuidado con la cuenta de recuperación.** Al final te pide una cuenta de Apple. **No pongas la tuya:** con ella
   puedes cambiar el código tú mismo. Que esa persona ponga la suya, o sáltenlo. Si lo saltan y se olvida el código,
   Apple dice que no podrás quitarlo ni cambiarlo: guárdenlo bien.
5. **Compruébalo.** El ícono de la App Store debe desaparecer. Prueba también *Change Screen Time Passcode*:
   si te deja cambiarlo solo con Face ID, el candado no te está frenando.

El paso 3 es el que importa: un límite que tú mismo puedes quitar no es un límite. Para instalar
una app vas a necesitar a esa persona, así que elige a alguien que veas seguido.

No le pongas "límite de app" a Instagram ni a YouTube: puede bloquear también su página web.

## Qué dicen los estudios

| Lo que hace Sin Scroll | De dónde sale |
|---|---|
| Una pausa con el botón **Salir** primero | Con la app *one sec*, 280 personas abrieron un 57 % menos las apps que eligieron, tras 6 semanas. En un experimento aparte, lo que más sirvió fue ofrecer la salida; la espera también ayudó; el mensaje solo, no. La prueba de 6 semanas no tuvo grupo de control. [Grüning y otros, 2023](https://doi.org/10.1073/pnas.2213114120) |
| Quitar el feed, y un código que no tienes tú | El 31 % del uso de redes se atribuye a problemas de autocontrol. Y reducirlo por un tiempo sigue teniendo efecto después. [Allcott y otros, 2022](https://doi.org/10.1257/aer.20210867) |
| Quitar notificaciones y sumar cambios pequeños | Una combinación de hasta diez cambios bajó el tiempo de pantalla y mejoró el sueño frente a un grupo de control (70 personas). [Olson y otros, 2022](https://doi.org/10.1007/s11469-022-00826-w) |

**Ten listo un reemplazo.** En un ensayo de dos semanas sin internet en el celular mejoraron el ánimo y la
atención, y parte de la mejora de ánimo vino de usar ese tiempo en gente, ejercicio y aire libre. Eso sí: solo 1 de cada
4 cumplió. [Castelo y otros, 2025](https://doi.org/10.1093/pnasnexus/pgaf017)

**Lo que no prometen.** Dejar las redes por completo no mejoró el ánimo en
[un metaanálisis de 10 estudios](https://doi.org/10.1038/s41598-025-90984-3);
[otro de 20](https://doi.org/10.3390/bs15030290) encontró una mejora pequeña. Ninguno probó Sin Scroll.
Esto es una herramienta, no un tratamiento: si sientes que se te sale de las manos, habla con un profesional.

## Privacidad y seguridad

- **No envía nada a ningún lado.** No hace peticiones de red, no usa servidores ni estadísticas.
- **No toca tu contraseña ni tus mensajes.** Solo mira la dirección de la página, esconde partes y pausa videos.
- **Guarda dos datos, en tu propio navegador:** la hora de tu última entrada y la última redirección.
- **Solo corre en tres sitios:** `www.instagram.com`, `www.youtube.com` y `m.youtube.com`.
- La extensión Userscripts sí puede leer los sitios que le permitas. Por eso conviene darle solo esos.

No está afiliado a Instagram, Meta, YouTube ni Google.

## Si algo no funciona

| Qué ves | Qué revisar |
|---|---|
| No sale la pausa y hay Reels o Shorts | Entra por Safari, con *Preload Top Hit* apagado y el permiso del paso 6 dado |
| Falla solo desde el ícono | Se creó con *Open as Web App* encendido: bórralo y [créalo otra vez](#los-íconos) |
| No encuentro los íconos | Un modo de concentración, como Sueño, puede ocultar pantallas de inicio. Búscalos por nombre |
| Un enlace, *Open* o *Use the app* abre la app original | Sigue instalada. Bórrala (paso 1 del candado) |
| La pausa no sale siempre | Es así: vuelve cada 15 minutos, no en cada visita |
| Quiero quitarlo todo | Borra `sin-scroll.user.js` en Archivos → Userscripts, o desinstala la extensión |

¿Sigue igual? [Cuéntalo aquí](https://github.com/IngeNelsonG/sin-scroll/issues/new/choose), **sin datos personales**.

## Límites conocidos

- Es una barrera, no una pared: la extensión se puede apagar en los ajustes de Safari.
- No corre en navegación privada, salvo que lo permitas en los ajustes de la extensión.
- En el inicio de Instagram a veces quedan "Sugerencias para ti" o una silueta de carga.
- Las historias, las suscripciones y las búsquedas se quedan, y también se puede perder tiempo ahí.
- A veces YouTube devuelve un Short a su versión vertical. En ese caso te lleva al inicio, vacío.
- Instagram y YouTube cambian su página cada tanto, y alguna regla puede dejar de servir.

Probado en un iPhone con iOS 27, con sesión iniciada, en diciembre de 2026. En computador se probó solo YouTube, sin
sesión y en Chromium.

## Cambiarlo a tu gusto

Todo está en [`sin-scroll.user.js`](sin-scroll.user.js):

- `ESPERA_S`: segundos antes de poder entrar (10).
- `PASE_MS`: cada cuánto vuelve la pausa (15 minutos).
- `CSS`: qué se esconde. ¿Quieres conservar el inicio de YouTube? Borra la línea `ytm-rich-grid-renderer`.

Ojo: actualizar borra tus cambios. La prueba de las reglas corre con Node, sin instalar nada más:

```bash
node test.js
```

## Licencia

[MIT](LICENSE)
