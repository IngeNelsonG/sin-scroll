# Sin Scroll

Instagram y YouTube sin Reels, sin Shorts y sin feed infinito, en el celular y en el computador.
Gratis, y el filtro es un solo archivo que puedes leer completo.

![La pausa al entrar, y la búsqueda de YouTube sin filtro y con filtro](docs/antes-despues.png)

**Instagram**

- ❌ Se va: Reels, feed de inicio y cuadrícula de Explorar.
- ✅ Se queda: mensajes, historias, perfiles y búsqueda.

**YouTube**

- ❌ Se va: Shorts, inicio, recomendados y, en computador, la reproducción automática.
- ✅ Se queda: búsqueda, suscripciones y videos normales.

Si alguien te manda un Reel o un Short, se abre solo ese, sin "siguiente".

## Elige dónde lo quieres

| Dónde | Navegador | Se actualiza |
|---|---|---|
| **[iPhone →](iphone/README.md)** | Safari | A mano |
| **[Android →](android/README.md)** | Firefox | Solo |
| **[Computador →](computador/README.md)** | Chrome, Edge, Brave o Firefox | A mano; en Firefox, solo |

Todos usan el mismo filtro, [`sin-scroll.user.js`](sin-scroll.user.js).

**¿Y en Chrome, Brave o Samsung Internet del celular Android?** No se puede: ahí esos navegadores no dejan instalar una
extensión como esta. Tampoco funciona dentro de las apps de Instagram y YouTube.

Así queda por dentro, después de tocar **Entrar**:

<img src="docs/inicio.png" alt="Inicio de Instagram con solo las historias y sin pestaña de Reels, e inicio de YouTube vacío y sin pestaña de Shorts" width="520">

## Por qué existe

Los límites de tiempo del celular se saltan con un botón. Y borrar Instagram o YouTube
también quita lo útil: los mensajes, un tutorial, una búsqueda.

Las dos tienen versión web, y esa sí se puede limpiar. Son dos pasos:

1. **Instalas el filtro** en el navegador. En el celular entras desde dos íconos.
2. **Quitas las apps originales** del celular, para que esos íconos sean la única entrada.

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

¿Algo falla? Mira la tabla de tu guía o [cuéntalo aquí](https://github.com/IngeNelsonG/sin-scroll/issues/new/choose),
**sin datos personales**.

## Cambiarlo a tu gusto

Todo está en [`sin-scroll.user.js`](sin-scroll.user.js):

- `ESPERA_S`: segundos antes de poder entrar (10).
- `PASE_MS`: cada cuánto vuelve la pausa (15 minutos).
- `CSS`: qué se esconde. ¿Quieres conservar el inicio de YouTube? Borra la línea `ytm-rich-grid-renderer`.

Ojo: actualizar borra tus cambios, y con Violentmonkey se actualiza solo. La prueba de las reglas corre con Node, sin instalar nada más:

```bash
node test.js
```

## Licencia

[MIT](LICENSE)
