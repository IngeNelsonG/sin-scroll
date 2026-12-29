# Sin Scroll en computador

El mismo filtro, en Chrome, Edge, Brave o Firefox. ¿Buscas la del celular? [iPhone](../iphone/README.md) · [Android](../android/README.md).

## Chrome, Edge y Brave

1. **[Descarga Sin Scroll](https://github.com/IngeNelsonG/sin-scroll/archive/refs/heads/main.zip)** y descomprímelo.
   Deja la carpeta `sin-scroll-main` en un sitio fijo, como Documentos: si la borras, el filtro se va.
2. Escribe `chrome://extensions` en la barra de direcciones. En Edge es `edge://extensions` y en Brave, `brave://extensions`.
3. Enciende **Modo de desarrollador**, arriba a la derecha.
4. Toca **Cargar extensión sin empaquetar** y elige la carpeta `sin-scroll-main`, la que tiene adentro `manifest.json`.
5. Abre `youtube.com`. Debe salir la pausa "¿A qué vienes?".

<img src="img/instalar.png" alt="Página de extensiones de Chrome con el modo de desarrollador encendido, el botón Cargar extensión sin empaquetar y Sin Scroll instalado" width="780">

**Actualizar:** descarga otra vez, reemplaza la carpeta y toca la flecha circular de Sin Scroll en la página de extensiones.

## Firefox

1. Instala [Violentmonkey](https://addons.mozilla.org/es-ES/firefox/addon/violentmonkey/) (gratis y de
   [código abierto](https://github.com/violentmonkey/violentmonkey)).
2. Abre **[este enlace](https://raw.githubusercontent.com/IngeNelsonG/sin-scroll/main/sin-scroll.user.js)** y toca **Instalar**.
3. Abre `youtube.com`. Debe salir la pausa.

**Actualizar:** no tienes que hacer nada. Violentmonkey busca una versión nueva cada día.

## Así queda

<img src="img/resultado.png" alt="La pausa al abrir YouTube, el inicio vacío, y un Short abierto como video normal sin recomendados" width="560">

## Si algo no funciona

| Qué ves | Qué revisar |
|---|---|
| Dice que falta el manifiesto | Elegiste la carpeta de afuera. Entra una más, hasta ver `manifest.json` |
| No sale la pausa | Recarga la página. Mira que Sin Scroll esté encendido en la página de extensiones |
| La pausa no sale siempre | Es así: vuelve cada 15 minutos, no en cada visita |
| Desapareció | Se borró o se movió la carpeta. Repite desde el paso 4 |
| Quiero quitarlo | En la página de extensiones, **Quitar** |

¿Sigue igual? [Cuéntalo aquí](https://github.com/IngeNelsonG/sin-scroll/issues/new/choose), **sin datos personales**.

## Límites en computador

- No corre en ventanas de incógnito, salvo que lo permitas en los detalles de la extensión.
- Cada navegador va aparte: si usas dos, instálalo en los dos.

Probado en diciembre de 2026 en Mac, **sin iniciar sesión**:

| Navegador | Resultado |
|---|---|
| Chrome, Edge y Brave | ✅ Todo funciona |
| Firefox | ✅ El filtro funciona. Se probó como extensión propia, no con Violentmonkey |
| Opera, Vivaldi y otros basados en Chrome | Deberían servir con los mismos pasos. Sin probar |
| Safari | Sin probar |

En cada uno se revisó la pausa, el inicio de YouTube, un Short, los recomendados y los Reels. En Chrome y Firefox, también
la búsqueda. Los demás límites están en la [página principal](../README.md).
