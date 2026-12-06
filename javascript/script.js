/* ===== ESTA PARTE DE ACA ES EDITABLE PARA TODOS LOS FOTERS Y EL NAV ===== */
const IN_SUBDIR = location.pathname.includes('/html/');
const BASE = IN_SUBDIR ? '../' : '';

const CONFIG = {
    brand: "ÓRBITA",
    city: "Medellín, Antioquia",
    whatsapp: "3006562539",
    email: "orbita@gmail.com",
    social: [],
    waMessage: "Hola, quiero solicitar información y una cotización para un proyecto de mobiliario personalizado.",

    images: {
        hero: "img/banner.png",
        about: "img/orbita_2.jpg",

        /* ===== PARTE: CLOSETS Y VESTIDORES ===== */

        closetBanner: "img/banner_2.png",
        closetDetalle: "img/orbita_2.jpg",

        /* ===== PARTE: EXHIBIDORES ===== */

        exhibidorBanner: "img/banner_2.png",
        exhibidorImg: "img/Exhibidor_Imagen_2.jpg",

        /* ===== PARTE: MUEBLES A MEDIDA ===== */

        mueblesBanner: "img/banner_2.png",
        mueblesImg: "img/Muebles_1.jpg",

        lines: ["img/Exhibidor_Imagen_1.jpg", "img/Closet_Vestier_1.jpg", "img/Muebles_1.jpg"],
        gallery: ["img/orbita_2.jpg", "img/orbita_2.jpg", "img/orbita_2.jpg", "img/orbita_2.jpg"]
    }
};

const NAV = [
    ["Inicio", `${BASE}index.html`],
    ["Exhibidores", `${BASE}html/exhibidores.html`],
    ["Closets y vestidores", `${BASE}html/closets.html`],
    ["Muebles a medida", `${BASE}html/muebles.html`],
    ["Catálogo", `${BASE}html/catalogo.html`],
    ["Proyectos", `${BASE}html/proyectos.html`],
    ["Nosotros", `${BASE}html/nosotros.html`],
    ["Contacto", `${BASE}html/contacto.html`]
];
const LINES = [
    { id: "exhibidores", ph: "", t: "Exhibidores de Gorras y Tenis", d: "Exhibidores personalizados que organizan, protegen y dan protagonismo a tu colección, con soluciones diseñadas para cada espacio y estilo.", l: "Descubre los exhibidores", alt: "Exhibidor de colección con estantes para tenis y soportes para gorras en nogal con LED cálido" },
    { id: "closets", ph: "b", t: "Closets y Vestidores", d: "Soluciones a medida que aprovechan cada centímetro y convierten la organización diaria en una experiencia cómoda y elegante.", l: "Explora los vestidores", alt: "Vestidor contemporáneo de piso a techo con cajoneras y barras en madera natural" },
    { id: "muebles", ph: "c", t: "Muebles a Medida", d: "Diseñamos muebles personalizados que se adaptan a tus espacios, tus necesidades y la forma en que quieres vivirlos.", l: "Conoce los muebles", alt: "Mueble personalizado de líneas limpias con vetas naturales visibles" }
];
const ATTRS = [
    ["Diseño personalizado", "Soluciones pensadas para tu espacio y tus necesidades.", "<path d='M12 20h9'/><path d='M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z'/>"],
    ["Aprovechamiento inteligente", "Cada medida y cada módulo tienen una función.", "<rect x='3' y='3' width='18' height='18' rx='2'/><path d='M3 9h18M9 21V9'/>"],
    ["Materiales y acabados", "Selección cuidadosa de texturas, tonos y detalles.", "<path d='M12 3l9 5-9 5-9-5z'/><path d='M3 13l9 5 9-5'/>"],
    ["Atención al proyecto", "Acompañamiento durante la definición de tu propuesta.", "<path d='M21 12a8 8 0 01-11.6 7.1L3 21l1.9-6.4A8 8 0 1121 12z'/>"]
];
const GALLERY = [
    ["Exhibidor de colección", "a", "Exhibidor de tenis y gorras iluminado"],
    ["Vestidor personalizado", "b", "Closet y vestidor personalizado"],
    ["Mueble de sala a medida", "c", "Consola o mueble de sala a medida"],
    ["Carpintería integrada", "d", "Carpintería integrada en un espacio contemporáneo"],
    ["Estantería flotante", "a", "Diseño en madera natural"],
    ["Vestidor minimalista", "b", "Estructura abierta con iluminación LED"],
    ["Vestidor minimalista", "c", "Estructura abierta con iluminación LED"],
    ["Vestidor minimalista", "c", "Estructura abierta con iluminación LED"]
];
const STEPS = [["01", "Cuéntanos tu idea", "Compártenos qué necesitas, dónde irá el mueble y qué estilo tienes en mente."], ["02", "Definimos la propuesta", "Revisamos tus necesidades, las medidas disponibles y las referencias que nos ayuden a orientar el diseño."], ["03", "Damos forma al proyecto", "Avanzamos con los detalles definidos en la propuesta acordada."]];

/* ===== UTILIDADES ===== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const withBase = p => (!p || /^(https?:|data:|mailto:|#)/.test(p)) ? p : BASE + p.replace(/^\/+/, '');
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 17L17 7M8 7h9v9"/></svg>';
const waIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.5z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z" stroke-width="1"/></svg>';
const waOK = /^\d{8,15}$/.test(CONFIG.whatsapp);
const waURL = (msg) => waOK ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg || CONFIG.waMessage)}` : `${BASE}html/contacto.html`;
const photo = (src, cls, alt, lazy) => src ? `<img class="ph" src="${withBase(src)}" alt="${alt}" ${lazy ? 'loading="lazy"' : ''} decoding="async">` : `<div class="ph ${cls || ''}" role="img" aria-label="${alt}"></div>`;
const page = (location.pathname.split("/").pop() || "index.html");
const isHome = !!$('.hero');

/* ===== ENCABEZADO Y PIE (compartidos) ===== */
$('#hdr').outerHTML = `<header id="top" class="${isHome ? '' : 'solid'}"><div class="bar">
 <a class="logo" href="${BASE}index.html">${CONFIG.brand}<small>DISEÑO Y MOBILIARIO A MEDIDA</small></a>
 <nav id="nav" aria-label="Principal"><ul>${NAV.map(n => `<li><a href="${n[1]}" ${n[1].endsWith("/" + page) || (n[1] === page) ? 'class="on" aria-current="page"' : ''}>${n[0]}</a></li>`).join("")}</ul><a class="btn solid mw" data-wa href="#"></a></nav>
 <a class="btn ghost hbtn" data-wa href="#"></a>
 <button class="burger" id="burger" aria-expanded="false" aria-controls="nav" aria-label="Abrir menú"><span></span><span></span></button></div></header>`;
const contact = [];
if (CONFIG.city) contact.push(`<li>${CONFIG.city}</li>`);
if (waOK) contact.push(`<li><a href="${waURL()}" target="_blank" rel="noopener">WhatsApp: +${CONFIG.whatsapp}</a></li>`);
if (CONFIG.email) contact.push(`<li><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></li>`);
CONFIG.social.forEach(s => contact.push(`<li><a href="${s.url}" target="_blank" rel="noopener">${s.name}</a></li>`));
if (!contact.length) contact.push('<li>Escríbenos para conocer los canales de contacto.</li>');
$('#ftr').innerHTML = `<div class="wrap"><div class="fg">
 <div><a class="logo" href="${BASE}index.html">${CONFIG.brand}</a><p style="max-width:300px">Diseño y mobiliario personalizado para espacios con identidad.</p></div>
 <div><h4>Navegación</h4><ul>${NAV.map(n => `<li><a href="${n[1]}">${n[0]}</a></li>`).join("")}</ul></div>
 <div><h4>Contacto</h4><ul>${contact.join("")}</ul></div></div>
 <p class="copy">© ${new Date().getFullYear()} ${CONFIG.brand}. Todos los derechos reservados.</p></div>`;
document.title = document.title.replace("ÓRBITA", CONFIG.brand);

/* ===== WHATSAPP + FOTOS ===== */
$$('[data-wa]').forEach(a => { a.href = waURL(a.dataset.msg); if (waOK) { a.target = "_blank"; a.rel = "noopener" } a.innerHTML = waIcon + (a.dataset.label || "Cotiza por WhatsApp") });

const IMG = {
    hero: CONFIG.images.hero,
    about: CONFIG.images.about,
    l0: CONFIG.images.lines[0],
    l1: CONFIG.images.lines[1],
    l2: CONFIG.images.lines[2],

    // Aquí conectamos los nombres nuevos con el CONFIG:
    closetBanner: CONFIG.images.closetBanner,
    closetDetalle: CONFIG.images.closetDetalle,
    exhibidorBanner: CONFIG.images.exhibidorBanner,
    exhibidorImg: CONFIG.images.exhibidorImg,
    mueblesBanner: CONFIG.images.mueblesBanner,
    mueblesImg: CONFIG.images.mueblesImg
};

CONFIG.images.gallery.forEach((g, i) => IMG['g' + i] = g);

$$('.ph[data-k]').forEach(el => {
    const s = IMG[el.dataset.k];
    if (s) el.outerHTML = photo(s, "", el.getAttribute('aria-label'), el.dataset.k !== 'hero');
});

/* ===== CONTENIDO INICIO / OTRAS PÁGINAS ===== */
if ($('#cards')) $('#cards').innerHTML = LINES.map((c, i) => `<article class="card rv">${photo(CONFIG.images.lines[i], c.ph, c.alt, true)}<div class="tx"><h3>${c.t}</h3><p>${c.d}</p><a class="lnk" href="${BASE}html/${c.id}.html">${c.l}</a></div><span class="arrow" aria-hidden="true">${arrow}</span></article>`).join("");
if ($('#attrs')) $('#attrs').innerHTML = ATTRS.map(a => `<div class="attr"><svg viewBox="0 0 24 24" aria-hidden="true">${a[2]}</svg><div><h3>${a[0]}</h3><p>${a[1]}</p></div></div>`).join("");
if ($('#track')) $('#track').innerHTML = GALLERY.map((g, i) => `<figure class="slide" style="margin:0">${photo(CONFIG.images.gallery[i], g[1], g[2], true)}<span>${g[0]}</span></figure>`).join("");
if ($('#pgrid')) $('#pgrid').innerHTML = GALLERY.map((g, i) => `<figure class="slide pg rv" style="margin:0">${photo(CONFIG.images.gallery[i], g[1], g[2], true)}<span>${g[0]}</span></figure>`).join("");
if ($('#steps')) $('#steps').innerHTML = STEPS.map(s => `<div class="step"><span class="num">${s[0]}</span><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join("");
if ($('#cinfo')) $('#cinfo').innerHTML = contact.join("");


/* ===== CATÁLOGO: AQUÍ AGREGAS/EDITAS PIEZAS (línea: exhibidores | closets | muebles) ===== */
const CATALOG = [
    { t: "Exhibidor modular de tenis y gorras", line: "exhibidores", img: "img/Exhibidor_Imagen_1.jpg", d: "Módulos de esquinas redondeadas con luz LED cálida en cada nicho." },
    { t: "Exhibidor de pared en madera", line: "exhibidores", img: "img/Exhibidor_Imagen_2.jpg", d: "Estantes y soportes que dan protagonismo a cada pieza de tu colección." },
    { t: "Vestidor de piso a techo", line: "closets", img: "img/Closet_Vestier_1.jpg", d: "Barras, repisas y cajoneras con iluminación integrada y espejo." },
    { t: "Vestidor con isla central", line: "closets", img: "img/orbita_2.jpg", d: "Isla con cajones y vitrina para accesorios, relojes y cinturones." },
    { t: "Mueble exhibidor con barra", line: "muebles", img: "img/Muebles_1.jpg", d: "Mueble en nogal con repisas, barra y luz perimetral." }
];
const LINE_NAMES = { todos: "Todos", exhibidores: "Exhibidores", closets: "Closets y vestidores", muebles: "Muebles a medida" };
if ($('#catgrid')) {
    const grid = $('#catgrid'), fl = $('#filters'), lb = $('#lb');
    fl.innerHTML = Object.entries(LINE_NAMES).map(([k, v], i) => `<button type="button" class="chip" data-f="${k}" aria-pressed="${i === 0}">${v}</button>`).join("");
    const draw = f => {
        grid.innerHTML = CATALOG.map((c, i) => ({ c, i })).filter(x => f === "todos" || x.c.line === f).map(({ c, i }) =>
            `<button type="button" class="cat-item" data-i="${i}" aria-label="Ver ${c.t}"><img src="${withBase(c.img)}" alt="${c.t}" loading="lazy" decoding="async"><span class="cap"><small>${LINE_NAMES[c.line]}</small>${c.t}</span></button>`).join("");
    };
    fl.onclick = e => {
        const b = e.target.closest('.chip'); if (!b) return;
        $$('.chip').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(b.dataset.f);
    };
    grid.onclick = e => {
        const b = e.target.closest('.cat-item'); if (!b) return;
        const c = CATALOG[b.dataset.i], msg = `Hola, me interesa este diseño del catálogo: ${c.t}. Quiero cotizar uno a mi medida.`;
        lb.innerHTML = `<button type="button" class="x" aria-label="Cerrar">×</button><img src="${withBase(c.img)}" alt="${c.t}"><div class="info"><small>${LINE_NAMES[c.line]}</small><h3>${c.t}</h3><p>${c.d}</p><a class="btn solid" href="${waURL(msg)}" ${waOK ? 'target="_blank" rel="noopener"' : ''}>${waIcon}Cotizar este diseño</a></div>`;
        lb.showModal();
    };
    lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.x')) lb.close(); });
    draw("todos");
}


/* ===== INTERACCIONES ===== */
const hd = $('#top'), burger = $('#burger'), nav = $('#nav');
const onS = () => hd.classList.toggle('solid', !isHome || scrollY > 40 || nav.classList.contains('open'));
addEventListener('scroll', onS, { passive: true }); onS();
const setMenu = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); onS() };
burger.onclick = () => setMenu(!nav.classList.contains('open'));
$$('#nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false) });
const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target) } }), { threshold: .12 });
$$('.rv').forEach(el => ro.observe(el));
const tr = $('#track');
if (tr) {
    const pv = $('#prev'), nx = $('#next');
    const step = () => {
        const slide = tr.querySelector('.slide');
        return slide ? slide.offsetWidth + 20 : 300;
    };

    pv.onclick = () => {
        if (tr.scrollLeft <= 10) {
            tr.scrollTo({ left: tr.scrollWidth, behavior: 'smooth' });
        } else {
            tr.scrollBy({ left: -step(), behavior: 'smooth' });
        }
    };

    nx.onclick = () => {
        if (tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 10) {
            tr.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
            tr.scrollBy({ left: step(), behavior: 'smooth' });
        }
    };

    tr.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); nx.click(); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); pv.click(); }
    });
}

/* ===== CHATBOT (se carga en todas las páginas) ===== */
document.head.appendChild(Object.assign(document.createElement('script'), { src: `${BASE}javascript/chatbot.js`, defer: true }));