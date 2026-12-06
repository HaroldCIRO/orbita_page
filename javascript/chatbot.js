/* =====================================================================
   CHATBOT SIN IA — respuestas predeterminadas
   PARA AGREGAR UNA RESPUESTA: copia un bloque dentro de "respuestas" y cambia:
     etiqueta  → texto del botón de sugerencia (opcional; sin etiqueta no aparece como botón)
     palabras  → palabras clave que escribe el cliente (sin tildes, en minúscula)
     texto     → la respuesta. Puedes usar {ciudad} {whatsapp} {email}
     enlace    → { texto, url } opcional (abre una página)
     wa        → opcional: mensaje para un botón de WhatsApp
   "sugerencias" son los ids que salen como botones al abrir el chat.
   ===================================================================== */
const CHATBOT = {
    nombre: "Asistente de ÓRBITA",
    saludo: "Hola, soy el asistente de ÓRBITA. Puedo contarte sobre nuestras líneas, el proceso y cómo cotizar. ¿Qué te gustaría saber?",
    fallback: "No tengo una respuesta para eso. Puedes elegir una de las opciones o escribirnos por WhatsApp y te atendemos directamente.",
    sugerencias: ["servicios", "cotizar", "proceso", "materiales", "contacto"],
    respuestas: [
        { id: "saludo", palabras: ["hola", "buenas", "buenos dias", "buenas tardes", "hey"], texto: "¡Hola! ¿En qué te puedo ayudar?" },
        { id: "servicios", etiqueta: "Qué hacen", palabras: ["servicio", "que hacen", "lineas", "productos", "ofrecen"], texto: "Diseñamos mobiliario personalizado en tres líneas: exhibidores de gorras y tenis, closets y vestidores, y muebles a medida." },
        { id: "exhibidores", palabras: ["exhibidor", "gorra", "tenis", "zapatilla", "coleccion"], texto: "Creamos exhibidores a medida para organizar y mostrar tu colección de gorras y tenis, con iluminación y acabados en madera.", enlace: { texto: "Ver exhibidores", url: "html/exhibidores.html" } },
        { id: "closets", palabras: ["closet", "vestidor", "armario", "ropa", "guardarropa"], texto: "Diseñamos closets y vestidores que aprovechan cada centímetro: módulos, cajoneras, barras e iluminación integrada.", enlace: { texto: "Ver closets y vestidores", url: "html/closets.html" } },
        { id: "muebles", palabras: ["mueble", "consola", "sala", "entretenimiento", "tv", "almacenamiento"], texto: "Fabricamos muebles a medida para tu espacio: consolas, muebles de sala, centros de entretenimiento y almacenamiento integrado.", enlace: { texto: "Ver muebles a medida", url: "html/muebles.html" } },
        { id: "cotizar", etiqueta: "Cómo cotizar", palabras: ["cotiz", "precio", "costo", "cuanto cuesta", "valor", "presupuesto"], texto: "Cada proyecto se hace a la medida, por eso el valor depende de tu espacio, los materiales y el diseño. Cuéntanos tu idea por WhatsApp y te preparamos una propuesta.", wa: "Hola, quiero cotizar un proyecto de mobiliario personalizado." },
        { id: "tiempos", palabras: ["tiempo", "demora", "tarda", "entrega", "cuando"], texto: "Los tiempos dependen del tipo de proyecto. Escríbenos por WhatsApp con tu idea y te damos una estimación.", wa: "Hola, quiero saber los tiempos de entrega de un proyecto." },
        { id: "proceso", etiqueta: "Cómo trabajan", palabras: ["proceso", "como trabajan", "como funciona", "pasos", "fabricacion"], texto: "Primero nos cuentas tu idea, luego definimos la propuesta con tus medidas y referencias, y después damos forma al proyecto. Puedes ver las etapas de fabricación en Proyectos.", enlace: { texto: "Ver procesos", url: "html/proyectos.html#procesos" } },
        { id: "materiales", etiqueta: "Materiales", palabras: ["material", "madera", "nogal", "acabado", "color", "textura"], texto: "Puedes explorar materiales y acabados en nuestra página de Proyectos.", enlace: { texto: "Ver materiales", url: "html/proyectos.html#materiales" } },
        { id: "proyectos", palabras: ["proyecto", "trabajos", "antes y despues", "fotos", "galeria"], texto: "En Proyectos encuentras ejemplos de nuestro trabajo, procesos y comparaciones.", enlace: { texto: "Ver proyectos", url: "html/proyectos.html" } },
        { id: "catalogo", palabras: ["catalogo", "referencias", "disenos", "modelos"], texto: "En el catálogo puedes ver diseños de referencia y cotizar el que te guste.", enlace: { texto: "Ver catálogo", url: "html/catalogo.html" } },
        { id: "ubicacion", palabras: ["donde", "ubicacion", "ciudad", "medellin", "direccion", "taller"], texto: "Estamos en {ciudad}." },
        { id: "contacto", etiqueta: "Contacto", palabras: ["contacto", "whatsapp", "telefono", "celular", "correo", "email", "escribir", "hablar"], texto: "Puedes escribirnos por WhatsApp al +{whatsapp} o al correo {email}.", wa: "Hola, quiero solicitar información." },
        { id: "gracias", palabras: ["gracias", "chao", "adios", "listo"], texto: "¡Con gusto! Si necesitas algo más, aquí estaré." }
    ]
};

(() => {
    const cbBase = location.pathname.includes('/html/') ? '../' : '';
    const fixUrl = u => (!u || /^(https?:|data:|mailto:|#)/.test(u)) ? u : cbBase + u.replace(/^\/+/, '');
    const norm = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    const fill = t => t.replace('{ciudad}', CONFIG.city).replace('{whatsapp}', CONFIG.whatsapp).replace('{email}', CONFIG.email);
    const find = txt => {
        const q = norm(txt); let best = null, top = 0;
        CHATBOT.respuestas.forEach(r => { const sc = r.palabras.reduce((a, w) => a + (q.includes(norm(w)) ? norm(w).length : 0), 0); if (sc > top) { top = sc; best = r } });
        return best;
    };
    document.body.insertAdjacentHTML('beforeend', `<button type="button" class="cb-btn" aria-expanded="false" aria-controls="cb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M21 12a8 8 0 01-11.6 7.1L3 21l1.9-6.4A8 8 0 1121 12z"/></svg>Chatea con nosotros</button>
<section class="cb" id="cb" role="dialog" aria-label="${CHATBOT.nombre}" style="padding:0"><div class="cb-h"><span>${CHATBOT.nombre}</span><button type="button" aria-label="Cerrar chat">×</button></div><div class="cb-m" id="cbm" aria-live="polite"></div><div class="cb-q" id="cbq"></div><form class="cb-f" id="cbf"><input id="cbi" type="text" placeholder="Escribe tu pregunta" aria-label="Tu pregunta" autocomplete="off"><button type="submit">Enviar</button></form></section>`);
    const btn = $('.cb-btn'), box = $('#cb'), msgs = $('#cbm'), qs = $('#cbq'), inp = $('#cbi');
    const say = (t, who, extra) => {
        const d = document.createElement('div'); d.className = 'cb-msg ' + who; d.textContent = t;
        if (extra) { const a = document.createElement('a'); a.href = fixUrl(extra.url); a.textContent = extra.texto; if (extra.ext) { a.target = '_blank'; a.rel = 'noopener' } d.append(document.createElement('br'), a) }
        msgs.append(d); msgs.scrollTop = msgs.scrollHeight;
    };
    const reply = r => {
        if (!r) return say(CHATBOT.fallback, 'bot', { texto: 'Escribir por WhatsApp', url: waURL(), ext: waOK });
        const link = r.enlace || (r.wa ? { texto: 'Escribir por WhatsApp', url: waURL(r.wa), ext: waOK } : null);
        say(fill(r.texto), 'bot', link);
    };
    const ask = txt => { say(txt, 'me'); setTimeout(() => reply(find(txt)), 350) };
    qs.innerHTML = CHATBOT.sugerencias.map(id => CHATBOT.respuestas.find(r => r.id === id)).filter(r => r && r.etiqueta).map(r => `<button type="button" data-id="${r.id}">${r.etiqueta}</button>`).join('');
    qs.onclick = e => { const b = e.target.closest('button'); if (!b) return; const r = CHATBOT.respuestas.find(x => x.id === b.dataset.id); say(r.etiqueta, 'me'); setTimeout(() => reply(r), 350) };
    $('#cbf').onsubmit = e => { e.preventDefault(); const v = inp.value.trim(); if (!v) return; inp.value = ''; ask(v) };
    const toggle = o => { box.classList.toggle('open', o); btn.style.display = o ? 'none' : ''; btn.setAttribute('aria-expanded', o); if (o) { if (!msgs.children.length) say(CHATBOT.saludo, 'bot'); inp.focus() } else btn.focus() };
    btn.onclick = () => toggle(true);
    $('.cb-h button').onclick = () => toggle(false);
    box.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false) });
})();