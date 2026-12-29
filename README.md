# Sin Scroll

**Instagram y YouTube sin Reels, sin Shorts y sin feed infinito.** Para entrar a lo que ibas, y salir.

Es un filtro gratis para el navegador de tu celular o computador. No es una app: limpia las páginas de Instagram y
YouTube mientras las usas. No necesitas saber de programación.

![La pausa al entrar, y la búsqueda de YouTube sin filtro y con filtro](docs/antes-despues.png)

**[Instalar en iPhone](iphone/README.md)** · **[Instalar en Android](android/README.md)** · **[Instalar en computador](computador/README.md)**

## Cómo funciona

1. **Abres** Instagram o YouTube desde un ícono, como siempre.
2. **Sale una pausa:** "¿A qué vienes?". **Salir** está listo de una vez. **Entrar** se activa a los 10 segundos.
3. **Entras** a la página de siempre, con tu cuenta, pero sin nada que te enganche.
4. **Si te mandan un Reel o un Short,** se abre solo ese, sin "siguiente".

La pausa vuelve cada 15 minutos, no en cada visita.

<img src="docs/como-funciona.png" alt="Cuatro capturas en Android: los íconos, la pausa, YouTube sin feed ni Shorts, y un Short abierto como video normal" width="560">

## Qué cambia

**Instagram**

- ❌ Se va: Reels, feed de inicio y cuadrícula de Explorar.
- ✅ Se queda: mensajes, historias, perfiles y búsqueda.

**YouTube**

- ❌ Se va: Shorts, inicio, recomendados y, en computador, la reproducción automática.
- ✅ Se queda: búsqueda, suscripciones y videos normales.

**El inicio queda vacío, y es a propósito.** No está dañado: busca lo que necesitas o abre tus mensajes. Así se ve en iPhone:

<img src="docs/inicio.png" alt="Inicio de Instagram en iPhone con solo las historias y sin pestaña de Reels, e inicio de YouTube vacío y sin pestaña de Shorts" width="560">

Y así en el computador:

<img src="docs/computador.png" alt="La pausa en el computador, y el inicio de YouTube vacío" width="560">

## Instálalo

| Dónde | Navegador |
|---|---|
| **[iPhone →](iphone/README.md)** | Safari |
| **[Android →](android/README.md)** | Firefox |
| **[Computador →](computador/README.md)** | Chrome, Edge, Brave o Firefox |

Cada guía va paso a paso y con capturas. En el celular son dos cosas:

1. **Instalas el filtro** en el navegador y creas dos íconos.
2. **Quitas las apps originales**, para que esos íconos sean la única entrada. Hazlo cuando hayas comprobado que te sirve.

## Preguntas frecuentes

**¿Por qué tengo que quitar las apps?**
El filtro solo limpia páginas web. Dentro de las apps de Instagram y YouTube no puede hacer nada.

**¿Pierdo mi cuenta, mis mensajes o mis suscripciones?**
No. Quitar la app no borra tu cuenta. Entras con el mismo usuario desde el navegador.

**¿Me siguen llegando notificaciones?**
Las de esas apps no, tampoco las de mensajes. Los ves cuando entras.

**¿Cuesta algo? ¿Tengo que registrarme?**
No y no.

**¿Alguien puede ver mi contraseña o lo que hago?**
El filtro no envía nada a ningún lado. El detalle está en [Privacidad y seguridad](#privacidad-y-seguridad).

**¿Sirve en Chrome, Brave o Samsung Internet del celular Android?**
No. En Android, esos navegadores no dejan instalar una extensión como esta. Usa Firefox.

**¿Quita los anuncios?**
No es un bloqueador de anuncios. Se van los que estaban en las partes escondidas; los de los videos siguen.

**¿Y si me arrepiento?**
Quitas la extensión y vuelves a instalar las apps. Todo queda como antes.

**¿Y si un día vuelve a salir algo?**
Instagram y YouTube cambian seguido. Primero actualiza el filtro (está en tu guía). Si sigue,
[cuéntalo aquí](https://github.com/IngeNelsonG/sin-scroll/issues/new/choose), **sin datos personales**.

## Por qué existe

Los límites de tiempo del celular se saltan con un botón. Y borrar Instagram o YouTube también quita lo útil: los
mensajes, un tutorial, una búsqueda. Pero las dos tienen versión web, y esa sí se puede limpiar.

## Qué dicen los estudios

| Lo que hace Sin Scroll | De dónde sale |
|---|---|
| Una pausa con el botón **Salir** primero | Con la app *one sec*, 280 personas abrieron un 57 % menos las apps que eligieron, tras 6 semanas. En un experimento aparte, lo que más sirvió fue ofrecer la salida; la espera también ayudó; el mensaje solo, no. La prueba de 6 semanas no tuvo grupo de control. [Grüning y otros, 2023](https://doi.org/10.1073/pnas.2213114120) |
| Quitar el feed (y el candado opcional del iPhone) | El 31 % del uso de redes se atribuye a problemas de autocontrol. Y reducirlo por un tiempo sigue teniendo efecto después. [Allcott y otros, 2022](https://doi.org/10.1257/aer.20210867) |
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
- La extensión que corre el filtro sí puede leer los sitios que le permitas. Por eso conviene darle solo esos.

No está afiliado a Instagram, Meta, YouTube ni Google.

## Límites conocidos

- Es una barrera, no una pared: la extensión se puede apagar.
- En el inicio de Instagram no cargan publicaciones aunque bajes, pero a veces quedan "Sugerencias para ti" o una
  silueta de carga.
- Las historias, las suscripciones y las búsquedas se quedan, y también se puede perder tiempo ahí.
- A veces YouTube devuelve un Short a su versión vertical. En ese caso te lleva al inicio, vacío.
- Instagram y YouTube cambian su página cada tanto, y alguna regla puede dejar de servir.
- En Android y en computador se probó sin iniciar sesión. Con cuenta, solo en iPhone.

## Cambiarlo a tu gusto

Para quien sabe un poco de código. Todos los navegadores usan el mismo archivo, [`sin-scroll.user.js`](sin-scroll.user.js):

- `ESPERA_S`: segundos antes de poder entrar (10).
- `PASE_MS`: cada cuánto vuelve la pausa (15 minutos).
- `CSS`: qué se esconde. ¿Quieres conservar el inicio de YouTube? Borra la línea `ytm-rich-grid-renderer` (celular) o
  `ytd-browse[page-subtype="home"]` (computador).

Ojo: actualizar borra tus cambios, y con Violentmonkey se actualiza solo. La prueba de las reglas corre con Node, sin instalar nada más:

```bash
node test.js
```

## Licencia

[MIT](LICENSE)
