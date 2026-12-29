# Sin Scroll en Android

Dos pasos: instalas el filtro en Firefox y apagas las apps originales. ¿Otro equipo? [iPhone](../iphone/README.md) · [Computador](../computador/README.md).

Tiene que ser Firefox: en Android, Chrome, Brave y Samsung Internet no dejan instalar una extensión como esta.

## 1. Instalar el filtro

**Preparar Firefox**

1. Instala [Firefox](https://play.google.com/store/apps/details?id=org.mozilla.firefox) desde Google Play y ábrelo una vez.
2. En Firefox, abre [Violentmonkey](https://addons.mozilla.org/es-ES/android/addon/violentmonkey/) (gratis y de
   [código abierto](https://github.com/violentmonkey/violentmonkey)) y toca **Agregar a Firefox → Agregar**.
3. En el menú **⋮ → Ajustes → Abrir enlaces en aplicaciones**, elige **Nunca**. Si no, Firefox te ofrece saltar a la
   app de YouTube o de Instagram.

**Poner el filtro**

4. En Firefox, abre
   **[este enlace](https://raw.githubusercontent.com/IngeNelsonG/sin-scroll/main/sin-scroll.user.js)** y toca **Instalar**.
   Debe decir *Script instalado*.
5. Abre `m.youtube.com` o `instagram.com`. Debe salir la pausa "¿A qué vienes?".

<img src="img/instalar.png" alt="Botón Agregar a Firefox en la página de Violentmonkey, la opción Nunca en Abrir enlaces en aplicaciones, y el botón Instalar del filtro" width="780">

**Actualizar:** no tienes que hacer nada. Violentmonkey busca una versión nueva cada día.

### Los íconos

1. En Firefox, abre `instagram.com` → **⋮ → Más → Agregar app a la pantalla de inicio**.
2. Repite con `m.youtube.com`. Ahí la opción se llama **Agregar a pantalla de inicio** y puedes ponerle un nombre, como
   "YT limpio".

<img src="img/crear-icono.png" alt="Menú de Firefox con Agregar a pantalla de inicio marcado, y la confirmación Agregar a pantalla principal" width="520">

**¿Cuál es el bueno?** El que tiene el zorrito de Firefox en la esquina. Instagram se abre a pantalla completa y el
filtro funciona igual.

<img src="img/iconos.png" alt="Íconos de YouTube e Instagram con el zorrito de Firefox en la esquina, y la pausa al abrir Instagram a pantalla completa" width="520">

## 2. Apagar las apps originales

Usa el filtro unos días. Cuando confirmes que te sirve, mantén presionado el ícono de la app original →
**Información de la app** → **Desinstalar**. YouTube suele venir de fábrica y no se deja desinstalar: toca **Inhabilitar**,
que se puede deshacer ahí mismo. Tus cuentas no se borran. Con las apps se van sus notificaciones, también las de mensajes.

<img src="img/apagar.png" alt="Información de la app de YouTube con el botón Inhabilitar marcado" width="260">

El filtro solo corre en Firefox: si abres Instagram o YouTube en Chrome, ahí todo sigue igual.

**Los enlaces que te mandan** se abren en tu navegador predeterminado. Para que pasen por el filtro, pon Firefox en
**Ajustes del celular → Apps → Apps predeterminadas → App de navegador**.

## Así queda

<img src="../docs/como-funciona.png" alt="Los íconos, la pausa, YouTube sin feed ni Shorts, y un Short abierto como video normal" width="520">

El inicio vacío es a propósito: busca lo que necesitas o abre tus mensajes.

## Si algo no funciona

| Qué ves | Qué revisar |
|---|---|
| No sale la pausa y hay Reels o Shorts | En Firefox, **⋮ → Extensiones**: Violentmonkey debe estar habilitado, y adentro, `sin-scroll` encendido |
| Se abre la app original | Falta el paso 3, o la app sigue activa ([apágala](#2-apagar-las-apps-originales)) |
| El enlace del filtro solo muestra texto | Instala primero Violentmonkey (paso 2) y vuelve a abrirlo |
| La pausa no sale siempre | Es así: vuelve cada 15 minutos, no en cada visita |
| Quiero quitarlo todo | En Firefox, **⋮ → Extensiones → Violentmonkey → Eliminar** |

¿Sigue igual? [Cuéntalo aquí](https://github.com/IngeNelsonG/sin-scroll/issues/new/choose), **sin datos personales**.

## Límites en Android

- Violentmonkey pide permiso para todos los sitios, porque sirve para cualquier filtro. El de Sin Scroll solo corre en
  Instagram y YouTube.
- No corre en navegación privada, salvo que lo permitas en los ajustes de la extensión.
- Si cambias el filtro a tu gusto, la actualización diaria borra tus cambios. Se apaga en
  **⋮ → Extensiones → Violentmonkey → Ajustes → Configuración → Actualizar**.

Los demás límites, los estudios y la privacidad están en la [página principal](../README.md).

Probado en diciembre de 2026 en un Android 16 simulado, con Firefox 162 y Violentmonkey 2.50, **sin iniciar sesión**.
Falta probarlo en un celular real y con cuenta: si lo usas, [cuenta cómo te fue](https://github.com/IngeNelsonG/sin-scroll/issues/new/choose).
En tu celular, algunos nombres de los ajustes pueden cambiar según la marca.
