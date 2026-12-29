# Sin Scroll en iPhone

Dos pasos: instalas el filtro en Safari y borras las apps originales. ¿Otro equipo? [Android](../android/README.md) · [Computador](../computador/README.md).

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
5. Toca el botón de menú, a la izquierda de la dirección → **Userscripts**. Si no lo ves, baja en ese menú.
   Safari pide permiso para `raw.githubusercontent.com`, la página del código: elige **Allow for One Day**.
   Luego **Tap to install** → **Install**. Debe decir *Userscript Installed*.
6. Abre `instagram.com` → el mismo menú → **Userscripts** → permitir siempre **en este sitio web**.
   Repite con `m.youtube.com`. No hace falta darle permiso para todos los sitios.
7. Recarga. Debe salir la pausa "¿A qué vienes?".

<details>
<summary>¿No sale "Tap to install"? Hazlo con la app Archivos</summary>

Descarga [`sin-scroll.user.js`](../sin-scroll.user.js) (botón *Download raw file*) y muévelo a
**En mi iPhone → Userscripts**, sin cambiarle el nombre. Sigue en el paso 6.

</details>

**Actualizar:** repite los pasos 4 y 5; el botón suele decir *Tap to re-install*. El filtro nunca se actualiza solo.

### Los íconos

Deja **uno solo por sitio**, creado desde Safari:

1. Abre `instagram.com` → **Share → View More → Add to Home Screen**.
2. **Apaga "Open as Web App"**. Encendido, el filtro no corre y vuelven los Reels y los Shorts.
3. Ponle un nombre que reconozcas, como "IG limpio". Repite con `m.youtube.com`.
4. Borra los accesos anteriores: el ícono es idéntico y es fácil abrir el que no es.

**¿Cuál es el bueno?** Ábrelo. El bueno muestra abajo la barra de dirección de Safari y la pausa
"¿A qué vienes?" (si no entraste en los últimos 15 minutos). El malo llena la pantalla, sin esa barra.
Para borrarlo, mantenlo presionado → **Delete Bookmark**, y lee el nombre antes de confirmar.

<img src="img/iconos.png" alt="El ícono bueno muestra la pausa y la barra de Safari con youtube.com; el malo llena la pantalla, con videos y la pestaña de Shorts" width="520">

Los dos ajustes que más se olvidan, y cómo deben quedar:

<img src="img/ajustes.png" alt="Preload Top Hit apagado en los ajustes de Safari, y Open as Web App apagado al crear el ícono" width="520">

## 2. Borrar las apps originales

Usa el filtro unos días. Cuando confirmes que te sirve, borra las apps de Instagram y YouTube, y las de otras
redes que no necesites. Tus cuentas no se borran. Con las apps se van sus notificaciones, también las de mensajes.

El filtro solo corre en Safari: si tienes otro navegador, ahí todo sigue igual.

Con esto ya queda completo.

### Así queda

<img src="../docs/inicio.png" alt="Inicio de Instagram con solo las historias, e inicio de YouTube vacío y sin pestaña de Shorts" width="520">

El inicio vacío es a propósito: busca lo que necesitas o abre tus mensajes.

### Opcional: un candado

Solo si terminas reinstalando las apps. Es un código que no tienes tú, así que piénsalo bien antes de ponerlo:

1. **Bloquea la instalación de apps.** En **Settings → Screen Time → Content & Privacy Restrictions**,
   enciende el interruptor de arriba. Luego *iTunes & App Store Purchases → Installing Apps → Don't Allow*.
2. **Que otra persona escriba el código, sin decírtelo.** En **Settings → Screen Time**, baja hasta
   *Passcode & Management → Lock Screen Time Settings* ([pasos de Apple para iOS 27](https://support.apple.com/126533)).
   Para instalar una app vas a necesitar a esa persona: elige a alguien que veas seguido.
3. **Cuidado con la cuenta de recuperación.** Al final te pide una cuenta de Apple. **No pongas la tuya:** con ella
   puedes cambiar el código tú mismo. Que esa persona ponga la suya, o sáltenlo. Si lo saltan y se olvida el código,
   Apple dice que no podrás quitarlo ni cambiarlo: guárdenlo bien.
4. **Compruébalo.** El ícono de la App Store debe desaparecer. Prueba también *Change Screen Time Passcode*:
   si te deja cambiarlo solo con Face ID, el candado no te está frenando.

No le pongas "límite de app" a Instagram ni a YouTube: puede bloquear también su página web.

## Si algo no funciona

| Qué ves | Qué revisar |
|---|---|
| No sale la pausa y hay Reels o Shorts | Entra por Safari, con *Preload Top Hit* apagado y el permiso del paso 6 dado |
| Falla solo desde el ícono | Se creó con *Open as Web App* encendido: bórralo y [créalo otra vez](#los-íconos) |
| No encuentro los íconos | Un modo de concentración, como Sueño, puede ocultar pantallas de inicio. Búscalos por nombre |
| Un enlace, *Open* o *Use the app* abre la app original | Sigue instalada. [Bórrala](#2-borrar-las-apps-originales) |
| La pausa no sale siempre | Es así: vuelve cada 15 minutos, no en cada visita |
| Quiero quitarlo todo | Borra `sin-scroll.user.js` en Archivos → Userscripts, o desinstala la extensión |

¿Sigue igual? [Cuéntalo aquí](https://github.com/IngeNelsonG/sin-scroll/issues/new/choose), **sin datos personales**.

## Límites en iPhone

- Es una barrera, no una pared: la extensión se puede apagar en los ajustes de Safari.
- Solo corre en Safari, y no en navegación privada, salvo que lo permitas en los ajustes de la extensión.

Los demás límites, los estudios y la privacidad están en la [página principal](../README.md).

Probado en un iPhone con iOS 27, con sesión iniciada, en diciembre de 2026. El candado no se ha probado: sus pasos
salen de la guía de Apple. En las capturas se taparon fotos, nombres y videos.
