/* =====================================================================
   TRANSICIÓN ENTRE PÁGINAS — ÓRBITA
   Se carga en el <head> de cada página (antes de que se pinte nada).
   Entrada: el aro dorado se dibuja y las "puertas" se abren.
   Salida:  las puertas se cierran antes de cambiar de página.
   Ajustes rápidos: edita CFG.
   ===================================================================== */

(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const CFG = {
        logo: location.pathname.includes('/html/') ? '../img/logo_orbita.png' : 'img/logo_orbita.png',
        fondo: '#171716',      // color de las puertas
        oro: '#C9A24D',        // color del aro
        introCompleta: 1500,   // ms visibles en la primera página de la visita
        introRapida: 450,      // ms visibles en las siguientes páginas
        cierre: 1100,          // ms de la salida (puertas cerrándose + giro del logo)
        maxEspera: 3500        // límite de seguridad si la página tarda en cargar
    };
    const d = document, root = d.documentElement;
    let seen = false;
    try { seen = !!sessionStorage.getItem('orbita_visto') } catch (e) { }

    const st = d.createElement('style');
    st.textContent = `
.tr{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;overflow:hidden}
.tr.done{display:none}
.tr .p{position:absolute;top:0;bottom:0;width:50.4%;background:
 repeating-linear-gradient(90deg,transparent 0 46px,rgba(255,214,160,.045) 46px 47px,rgba(0,0,0,.25) 47px 49px),
 radial-gradient(ellipse at 50% 50%,rgba(99,67,46,.22),transparent 70%),${CFG.fondo};
 transition:transform .85s cubic-bezier(.77,0,.18,1)}
.tr .pl{left:0}.tr .pr{right:0}
.tr .pl::after,.tr .pr::after{content:"";position:absolute;top:0;bottom:0;width:1px;background:linear-gradient(transparent,${CFG.oro},transparent);opacity:.55}
.tr .pl::after{right:0}.tr .pr::after{left:0}
.tr.open .pl{transform:translateX(-101%)}.tr.open .pr{transform:translateX(101%)}
.tr .mk{position:relative;z-index:2;width:min(230px,58vw);aspect-ratio:1;transition:opacity .45s ease,transform .85s cubic-bezier(.77,0,.18,1)}
.tr.open .mk{opacity:0;transform:scale(1.12)}
.tr .lg{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;filter:drop-shadow(0 0 22px rgba(201,162,77,.28))}
.tr.quick .lg{opacity:1}
.tr.spin .lg{animation:trs 1.05s cubic-bezier(.65,0,.25,1) both}
@keyframes trs{0%{opacity:0;transform:rotate(0) scale(.82)}25%{opacity:1}88%{transform:rotate(364deg) scale(1)}100%{opacity:1;transform:rotate(360deg) scale(1)}}`;
    d.head.appendChild(st);

    const o = d.createElement('div');
    o.className = 'tr' + (seen ? ' quick' : ' spin');
    o.setAttribute('aria-hidden', 'true');
    o.innerHTML = `<div class="p pl"></div><div class="p pr"></div><div class="mk"><img class="lg" src="${CFG.logo}" alt="" decoding="async"></div>`;
    root.appendChild(o);
    root.style.overflow = 'hidden';

    const mark = () => { try { sessionStorage.setItem('orbita_visto', '1') } catch (e) { } };
    let opened = false;
    const open = () => {
        if (opened) return; opened = true; mark();
        o.classList.add('open');
        setTimeout(() => { o.classList.add('done'); root.style.overflow = '' }, 950);
    };
    const t0 = performance.now(), min = seen ? CFG.introRapida : CFG.introCompleta;
    const ready = () => setTimeout(open, Math.max(0, min - (performance.now() - t0)));
    d.readyState === 'complete' ? ready() : addEventListener('load', ready, { once: true });
    setTimeout(open, CFG.maxEspera);

    /* Salida: cerrar las puertas y luego navegar */
    let leaving = false;
    const leave = href => {
        if (leaving) return; leaving = true; mark();
        root.style.overflow = 'hidden';
        o.classList.remove('done', 'spin'); void o.offsetWidth;
        o.classList.add('spin'); o.classList.remove('open');
        setTimeout(() => { location.href = href }, CFG.cierre);
    };
    d.addEventListener('click', e => {
        const a = e.target.closest && e.target.closest('a[href]');
        if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
        const u = new URL(a.href, location.href);
        if (!/^(https?|file):$/.test(u.protocol) || u.origin !== location.origin) return;
        if (u.pathname === location.pathname && u.search === location.search) return;
        e.preventDefault(); leave(u.href);
    });
    /* Volver con el botón "atrás" del navegador */
    addEventListener('pageshow', e => { if (e.persisted) { leaving = false; o.classList.add('done', 'open'); root.style.overflow = '' } });
})();