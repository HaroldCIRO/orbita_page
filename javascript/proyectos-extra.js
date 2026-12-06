/* Dibuja Procesos, Antes y después y Materiales con los datos de materiales.js y procesos.js.
   No necesitas editar este archivo para cambiar contenido. */
(() => {
    const rm = id => { const e = $('#' + id); if (e) e.remove() };
    const reveal = () => $$('.rv:not(.in)').forEach(el => ro.observe(el));
    const ok = x => x && x.activo !== false;
    const ph = ['a', 'b', 'c', 'd'];

    /* ---- Procesos ---- */
    const P = (typeof PROCESOS !== 'undefined' ? PROCESOS : []).filter(ok);
    if (!P.length) rm('procesos'); else {
        const play = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
        $('#procesos-grid').innerHTML = P.map((p, i) => `<article class="proc rv"><div class="pimg">${photo(p.imagen, ph[i % 4], p.nombre, true)}${p.video ? `<button type="button" class="play" data-v="${i}" aria-label="Ver video: ${p.nombre}">${play}</button>` : ''}</div><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${p.nombre}</h3><p>${p.descripcion}</p></article>`).join('');
        if (P.some(p => p.video)) {
            const d = document.createElement('dialog'); d.className = 'lb vid'; document.body.append(d);
            $('#procesos-grid').onclick = e => {
                const b = e.target.closest('.play'); if (!b) return;
                d.innerHTML = `<button type="button" class="x" aria-label="Cerrar">×</button><video controls autoplay playsinline src="${withBase(P[b.dataset.v].video)}"></video>`; d.showModal();
            };
            d.addEventListener('click', e => { if (e.target === d || e.target.closest('.x')) d.close() });
            d.addEventListener('close', () => d.innerHTML = '');
        }
    }

    /* ---- Antes y después ---- */
    const B = (typeof ANTES_DESPUES !== 'undefined' ? ANTES_DESPUES : []).filter(b => ok(b) && b.antes && b.despues);
    if (!B.length) rm('antes-despues'); else {
        const stage = $('#ba-stage'), pick = $('#ba-picker');
        const arrows = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg>';
        const show = i => {
            const b = B[i];
            stage.innerHTML = `<div class="ba"><img class="ph" src="${withBase(b.despues)}" alt="Después: ${b.titulo}" decoding="async"><img class="ph top" src="${withBase(b.antes)}" alt="Antes: ${b.titulo}" decoding="async"><span class="lbl l">ANTES</span><span class="lbl r">DESPUÉS</span><div class="line"></div><button type="button" class="knob" role="slider" aria-label="Comparar antes y después" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">${arrows}</button></div>${b.descripcion ? `<p class="ba-desc">${b.descripcion}</p>` : ''}`;
            const ba = $('.ba'), kn = $('.knob'); let drag = false;
            const set = v => { v = Math.max(0, Math.min(100, v)); ba.style.setProperty('--p', v + '%'); kn.setAttribute('aria-valuenow', Math.round(v)) };
            const at = e => { const r = ba.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100) };
            ba.addEventListener('pointerdown', e => { drag = true; ba.setPointerCapture(e.pointerId); at(e) });
            ba.addEventListener('pointermove', e => { if (drag) at(e) });
            ['pointerup', 'pointercancel'].forEach(t => ba.addEventListener(t, () => drag = false));
            kn.addEventListener('keydown', e => { const v = +kn.getAttribute('aria-valuenow'); if (e.key === 'ArrowLeft') { e.preventDefault(); set(v - 5) } if (e.key === 'ArrowRight') { e.preventDefault(); set(v + 5) } });
        };
        if (B.length > 1) {
            pick.innerHTML = B.map((b, i) => `<button type="button" class="chip" data-i="${i}" aria-pressed="${i === 0}">${b.titulo}</button>`).join('');
            pick.onclick = e => { const c = e.target.closest('.chip'); if (!c) return; $$('#ba-picker .chip').forEach(x => x.setAttribute('aria-pressed', x === c)); show(+c.dataset.i) };
        } else pick.remove();
        show(0);
    }

    /* ---- Materiales ---- */
    const M = (typeof MATERIALES !== 'undefined' ? MATERIALES : []).filter(ok);
    if (!M.length) rm('materiales'); else {
        const cats = [...new Set(M.map(m => m.categoria))], f = $('#mfilters'), g = $('#mgrid');
        const draw = c => {
            g.innerHTML = M.filter(m => c === 'todos' || m.categoria === c).map((m, i) => `<article class="mat rv"><div class="pimg sq">${photo(m.imagen, ph[i % 4], m.nombre, true)}</div><div class="mt"><small>${m.categoria}</small>${m.destacado ? '<span class="badge">Destacado</span>' : ''}<h3>${m.nombre}</h3><p>${m.descripcion}</p>${(m.caracteristicas || []).length ? `<ul class="feat">${m.caracteristicas.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${m.provisional ? '<em>Contenido provisional</em>' : ''}</div></article>`).join('');
            reveal();
        };
        if (cats.length > 1 && M.length >= 3) {
            f.innerHTML = ['todos', ...cats].map((c, i) => `<button type="button" class="chip" data-c="${c}" aria-pressed="${i === 0}">${c === 'todos' ? 'Todos' : c}</button>`).join('');
            f.onclick = e => { const b = e.target.closest('.chip'); if (!b) return; $$('#mfilters .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(b.dataset.c) };
        } else f.remove();
        draw('todos');
    }
    reveal();
})();