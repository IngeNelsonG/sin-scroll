// ==UserScript==
// @name         sin-scroll
// @description  Instagram y YouTube sin Reels, Shorts ni feed infinito
// @version      1.2.2
// @match        *://www.instagram.com/*
// @match        *://www.youtube.com/*
// @match        *://m.youtube.com/*
// @run-at       document-start
// @inject-into  content
// @noframes
// ==/UserScript==

// A dónde mandar una URL bloqueada; null = se puede ver.
function destino(href) {
  const { hostname, pathname } = new URL(href);
  const [parte = '', resto = ''] = pathname.split('/').filter(Boolean);
  const seccion = parte.toLowerCase(); // Instagram también responde en /Reels/
  const [id] = resto.match(/^[\w-]+/) ?? [];
  if (/(^|\.)instagram\.com$/.test(hostname) && seccion === 'reels') {
    // Un reel suelto que te mandaron se ve como publicación, sin "siguiente".
    return id ? `/p/${id}/` : '/direct/inbox/';
  }
  if (/(^|\.)youtube\.com$/.test(hostname) && seccion === 'shorts') {
    // El short se abre en el reproductor normal, sin deslizar al siguiente.
    return id ? `/watch?v=${id}` : '/';
  }
  return null;
}

// Si la redirección anterior fue a este mismo sitio hace menos de 15 s, el servidor la devolvió
// (YouTube lo hace con algunos visitantes): insistir sería recargar sin fin, mejor a un lugar seguro.
const REBOTE_MS = 15_000;
const sinRebote = (a, previo, ahora) =>
  previo?.a === a && ahora - previo.t < REBOTE_MS ? (a.startsWith('/p/') ? '/direct/inbox/' : '/') : a;

// La pausa vuelve si pasaron 15 min desde la última entrada (y si el reloj se movió hacia atrás).
const PASE_MS = 15 * 60_000;
const ESPERA_S = 10;
const tocaPausa = (entrada, ahora) => !(ahora >= entrada && ahora - entrada < PASE_MS);

const CSS = `
/* Instagram: botón de Reels, feed de inicio y cuadrícula de Explorar (la búsqueda queda).
   El login también es un <article>: solo se esconden los que traen foto, video o fecha
   (los anuncios no traen fecha ni enlace, pero sí foto). */
a:is([href="/reels/"], [href^="/reels/?"]),
html[data-ruta="/"] main article:has(img, video, time):not(:has([type="password"])),
html[data-ruta="/explore/"] main a:is([href*="/p/"], [href*="/reel/"]) { display: none !important; }
html[data-ruta="/"] main:has(article:has(img, video, time):not(:has([type="password"])))::after {
  content: "Sin feed. ¿A qué venías?";
  display: block; padding: 25vh 24px; text-align: center; font: 600 20px system-ui; opacity: .7;
}

/* YouTube: cualquier enlace a un Short, sin importar el diseño que toque ese día */
a[href^="/shorts/"],

/* YouTube móvil: Shorts, inicio y recomendados */
ytm-pivot-bar-item-renderer:has(.pivot-shorts),
grid-shelf-view-model:has(ytm-shorts-lockup-view-model),
ytm-reel-shelf-renderer,
ytm-shorts-lockup-view-model,
html[data-ruta="/"] ytm-rich-grid-renderer,
ytm-item-section-renderer[section-identifier="related-items"],

/* YouTube computador */
ytd-reel-shelf-renderer,
ytd-rich-shelf-renderer[is-shorts],
ytd-guide-entry-renderer:has(a[href^="/shorts"], a[title="Shorts"]),
ytd-mini-guide-entry-renderer:has(a[href^="/shorts"]),
ytd-browse[page-subtype="home"],
ytd-watch-flexy #related,
.ytp-fullscreen-grid,
.ytp-endscreen-content { display: none !important; }

html[data-ruta="bloqueada"] body { display: none !important; }

/* Pausa al entrar */
#sin-scroll-pausa {
  position: fixed; inset: 0; z-index: 2147483647; background: #111; color: #fff;
  display: flex; flex-direction: column; justify-content: center; gap: 16px;
  padding: 24px; font: 17px/1.4 system-ui; text-align: center;
}
#sin-scroll-pausa p { margin: 0 0 16px; font-size: 26px; font-weight: 700; color: #fff; }
#sin-scroll-pausa button {
  width: 100%; max-width: 480px; align-self: center;
  min-height: 52px; border: 0; border-radius: 14px; font: 600 17px system-ui;
  background: #fff; color: #111; cursor: pointer;
}
#sin-scroll-pausa button + button { background: #333; color: #fff; }
#sin-scroll-pausa button:disabled { color: #aaa; cursor: default; }
`;

if (typeof module !== 'undefined') {
  module.exports = { destino, sinRebote, tocaPausa, PASE_MS };
} else {
  const style = document.createElement('style');
  style.textContent = CSS;
  document.documentElement.append(style);

  // Al abrir: "Salir" de primeras y "Entrar" solo tras unos segundos. Ver README, "Qué dicen los estudios".
  const CLAVE = 'sin-scroll-entrada';
  let pausa;
  let entrada = 0; // respaldo en memoria: localStorage puede estar lleno o bloqueado
  const leerEntrada = () => {
    try { return Number(localStorage.getItem(CLAVE)); } catch { return 0; }
  };
  const pausar = () => {
    const ahora = Date.now();
    if (pausa || document.hidden || !tocaPausa(entrada, ahora) || !tocaPausa(leerEntrada(), ahora)) return;
    const crear = (tag, texto) => Object.assign(document.createElement(tag), { textContent: texto });
    pausa = crear('div', '');
    pausa.id = 'sin-scroll-pausa';
    pausa.setAttribute('role', 'dialog');
    pausa.setAttribute('aria-modal', 'true');
    pausa.setAttribute('aria-label', 'Pausa antes de entrar');
    const salir = crear('button', 'Salir');
    const entrar = crear('button', `Entrar (${ESPERA_S})`);
    entrar.disabled = true;
    salir.onclick = () => location.replace('about:blank');
    entrar.onclick = () => {
      pausa.remove();
      pausa = null;
      entrada = Date.now();
      try { localStorage.setItem(CLAVE, entrada); } catch { /* queda en memoria */ }
    };
    pausa.append(crear('p', '¿A qué vienes?'), salir, entrar);
    document.documentElement.append(pausa);
    salir.focus();
    let quedan = ESPERA_S;
    const reloj = setInterval(() => {
      quedan -= 1;
      entrar.textContent = quedan ? `Entrar (${quedan})` : 'Entrar';
      if (quedan) return;
      entrar.disabled = false;
      clearInterval(reloj);
    }, 1000);
  };

  let ultima;
  let intento = 0;
  const revisar = () => {
    // Si la página se redibuja y los borra, vuelven.
    for (const el of [style, pausa]) if (el && !el.isConnected) document.documentElement.append(el);
    // Reproducción automática del siguiente video (YouTube en computador).
    document.querySelector('.ytp-autonav-toggle-button[aria-checked="true"]')?.click();
    const a = destino(location.href);
    if (pausa || a) document.querySelectorAll('video').forEach((v) => v.pause());
    if (a) {
      // La página queda tapada mientras tanto. Se reintenta porque otra navegación
      // puede pisar la redirección; no en cada vuelta, para no cancelarla con mala señal.
      document.documentElement.dataset.ruta = 'bloqueada';
      ultima = null;
      if (Date.now() - intento < 5000) return;
      intento = Date.now();
      let previo;
      try {
        previo = JSON.parse(sessionStorage.getItem('sin-scroll-rebote'));
        sessionStorage.setItem('sin-scroll-rebote', JSON.stringify({ a, t: intento }));
      } catch { previo = { a, t: intento }; } // sin memoria no se ve el rebote: directo a lo seguro
      location.replace(sinRebote(a, previo, intento));
      return;
    }
    if (location.href === ultima) return;
    ultima = location.href;
    document.documentElement.dataset.ruta = location.pathname;
    pausar(); // solo al navegar o volver: nunca corta un video a la mitad
  };
  revisar();
  // ponytail: sondeo cada 250 ms; estas páginas navegan sin recargar y desde
  // el contexto de la extensión no se puede interceptar su history.pushState.
  setInterval(revisar, 250);
  document.addEventListener('visibilitychange', pausar);
}
