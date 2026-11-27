/* Stella Studio · maqueta de inicio (v3). Nombres de producto, precios y compatibilidad: de ejemplo. */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mxn = (n) => '$' + new Intl.NumberFormat('es-MX').format(n);
  const WA = 'https://wa.me/524424998383';

  /* ── catálogo único: la tienda y el configurador usan las mismas piezas ──
     foto: la foto de producto (fondo salvia). El recorte transparente es img/c-<id>.webp.
     t: tamaño puesta en la oreja ('g' grande, 'c' chica). */
  const JOYAS = {
    mariposa: { n: 'MARIPOSA', s: 'top de titanio', p: 420, t: 'g', foto: 'fb-mariposa-pera', alt: 'Top en forma de mariposa con cuatro gemas rosas en corte pera' },
    estrella: { n: 'ESTRELLA', s: 'top de titanio', p: 380, t: 'c', foto: 'fb-estrella-rosa', alt: 'Top en forma de estrella con una gema rosa facetada' },
    libelula: { n: 'LIBÉLULA', s: 'top de titanio', p: 450, t: 'g', foto: 'fb-libelula-rosa', alt: 'Top en forma de libélula con alas de gemas rosas' },
    flor: { n: 'FLOR', s: 'top de titanio', p: 420, t: 'c', foto: 'fb-flor-rosa', alt: 'Top en forma de flor con cinco pétalos de gemas rosas' },
    corona: { n: 'CORONA', s: 'top de titanio', p: 520, t: 'g', foto: 'fb-corona-marquesa', alt: 'Top tipo corona con cinco gemas rosas en corte marquesa' },
    corazon: { n: 'CORAZÓN', s: 'top de titanio', p: 450, t: 'c', foto: 'fb-corazon-rosa', alt: 'Top en forma de corazón con una gema rosa facetada' },
    robot: { n: 'ROBOT', s: 'top de titanio', p: 480, t: 'c', foto: 'fb-robot', alt: 'Top en forma de robot con cuerpo de gema rosa' },
    alas: { n: 'ALAS', s: 'top de titanio', p: 390, t: 'g', foto: 'fb-alas-marquesa', alt: 'Top con tres gemas rosas en corte marquesa' },
    monarca: { n: 'MONARCA', s: 'top de titanio', p: 440, t: 'g', foto: 'fb-mariposa-marquesa', alt: 'Top en forma de mariposa con gemas rosas en corte marquesa' },
  };
  const IDS = Object.keys(JOYAS);

  /* ── trazo a mano ──
     Los botones van encerrados con pluma y las zonas se señalan con flechas, como Victoria anota sus fotos. */
  const suave = (pts, cierra) => { // curva que pasa por los puntos medios: sin picos
    const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], f = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
    let d = `M${f(cierra ? m(pts[pts.length - 1], pts[0]) : pts[0])}`;
    for (let i = cierra ? 0 : 1; i < pts.length - (cierra ? 0 : 1); i++) d += `Q${f(pts[i])} ${f(m(pts[i], pts[(i + 1) % pts.length]))}`;
    return d + (cierra ? 'Z' : `L${f(pts[pts.length - 1])}`);
  };
  // Punto sobre el contorno de una píldora de w×h, a distancia d de su perímetro, desplazado «fuera» px hacia afuera.
  const enPildora = (w, h, d, fuera) => {
    const r = h / 2, L = Math.max(0, w - h), P = 2 * L + 2 * Math.PI * r;
    d = ((d % P) + P) % P;
    let x, y, nx, ny;
    if (d < L) { x = r + d; y = 0; nx = 0; ny = -1; }
    else if (d < L + Math.PI * r) { const a = -Math.PI / 2 + (d - L) / r; nx = Math.cos(a); ny = Math.sin(a); x = w - r + r * nx; y = r + r * ny; }
    else if (d < 2 * L + Math.PI * r) { x = w - r - (d - L - Math.PI * r); y = h; nx = 0; ny = 1; }
    else { const a = Math.PI / 2 + (d - 2 * L - Math.PI * r) / r; nx = Math.cos(a); ny = Math.sin(a); x = r + r * nx; y = r + r * ny; }
    return [x + nx * fuera, y + ny * fuera + (x - w / 2) * 0.012];
  };
  const NS = 'http://www.w3.org/2000/svg';
  const encierra = (el, k) => {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'aro'); svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = '<path class="aro-f"/><path class="aro-l" pathLength="1"/>';
    el.appendChild(svg);
    const f1 = k * 1.7, f2 = k * 2.9 + 1; // cada botón tiembla distinto
    const traza = () => {
      const w = el.offsetWidth, h = el.offsetHeight; if (!w || !h) return;
      const P = 2 * Math.max(0, w - h) + Math.PI * h, ini = P - h * (0.5 + (k % 3) * 0.18), N = 96;
      const tiembla = (u) => 1.3 * Math.sin(2 * Math.PI * u + f1) + 0.7 * Math.sin(2 * Math.PI * 2.3 * u + f2);
      const relleno = [], linea = [];
      for (let i = 0; i < N; i++) relleno.push(enPildora(w, h, ini + (P * i) / N, 1.5 + tiembla(i / N)));
      const vueltas = 1.075; // la pluma se pasa un poco y no cierra exacto
      for (let i = 0; i <= N; i++) { const u = (i / N) * vueltas; linea.push(enPildora(w, h, ini + P * u, 1.5 + tiembla(u) + 3.4 * (u - 0.5))); }
      svg.firstChild.setAttribute('d', suave(relleno, true));
      svg.lastChild.setAttribute('d', suave(linea, false));
    };
    traza();
    if ('ResizeObserver' in window) new ResizeObserver(traza).observe(el);
  };
  $$('.chip').forEach(encierra);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => dispatchEvent(new Event('resize')));

  /* ── preloader (solo la primera visita de la sesión) ── */
  const pre = $('#preloader');
  let visto = false;
  try { visto = sessionStorage.getItem('stella-pre') === '1'; sessionStorage.setItem('stella-pre', '1'); } catch (e) { /* sin storage */ }
  if (reduce || visto) { pre.style.transition = 'none'; pre.classList.add('is-out'); } else { setTimeout(() => pre.classList.add('is-out'), 1100); }

  /* ── revelados ── */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  const observa = () => $$('[data-reveal]:not(.in)').forEach((el) => io.observe(el));

  /* ── color de marca ── */
  $$('.sw').forEach((b) => b.addEventListener('click', () => {
    $$('.sw').forEach((o) => { o.classList.toggle('is-on', o === b); o.setAttribute('aria-pressed', o === b); });
    document.documentElement.dataset.marca = b.dataset.marca;
  }));

  /* ── capas modales: menú y carrito ── */
  let foco = null;
  const atrapa = (el) => el.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = $$('button:not([disabled]), a[href]', el); if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  const menu = $('#menu');
  const abreMenu = () => { foco = document.activeElement; menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-on')); $('#menuCerrar').focus(); document.body.style.overflow = 'hidden'; };
  const cierraMenu = () => { menu.classList.remove('is-on'); document.body.style.overflow = ''; setTimeout(() => { menu.hidden = true; }, 400); if (foco) foco.focus(); };
  $('#menuBtn').addEventListener('click', abreMenu);
  $('#menuCerrar').addEventListener('click', cierraMenu);
  $$('nav a', menu).forEach((a) => a.addEventListener('click', cierraMenu));
  atrapa(menu);

  /* ── carrito ── */
  const cart = [];
  const cartEl = $('#cart'), velo = $('#velo'), count = $('#cartCount');
  const pintaCart = () => {
    const n = cart.reduce((s, i) => s + i.q, 0);
    count.textContent = n;
    $('#cartVacio').hidden = n > 0;
    $('#cartLista').innerHTML = cart.map((i, k) => { const j = JOYAS[i.id]; return `
      <li style="--i:${k}">
        <img src="img/${j.foto}.webp" alt="">
        <span>${j.n}<i>${j.s}</i></span>
        <span class="q">${i.q} × ${mxn(j.p)}<button type="button" data-quita="${k}">quitar</button></span>
      </li>`; }).join('');
    $('#cartTotal').textContent = mxn(cart.reduce((s, i) => s + i.q * JOYAS[i.id].p, 0));
  };
  const alCarrito = (id) => {
    const ya = cart.find((i) => i.id === id);
    if (ya) ya.q += 1; else cart.push({ id, q: 1 });
    pintaCart();
    count.classList.remove('late'); void count.offsetWidth; count.classList.add('late');
  };
  const abreCart = () => { foco = document.activeElement; cartEl.hidden = velo.hidden = false; requestAnimationFrame(() => { cartEl.classList.add('is-on'); velo.classList.add('is-on'); }); $('#cartCerrar').focus(); document.body.style.overflow = 'hidden'; };
  const cierraCart = () => { cartEl.classList.remove('is-on'); velo.classList.remove('is-on'); document.body.style.overflow = ''; setTimeout(() => { cartEl.hidden = velo.hidden = true; }, 600); if (foco) foco.focus(); };
  $('#cartBtn').addEventListener('click', abreCart);
  $('#cartCerrar').addEventListener('click', cierraCart);
  velo.addEventListener('click', cierraCart);
  $('#cartLista').addEventListener('click', (e) => { const b = e.target.closest('[data-quita]'); if (b) { cart.splice(+b.dataset.quita, 1); pintaCart(); } });
  atrapa(cartEl);
  pintaCart();

  /* ── pasos: scroll horizontal anclado en escritorio, apilado en móvil ── */
  const pasos = $('#pasos'), pin = $('.pasos__pin'), track = $('#pasosTrack');
  const frases = $$('#pasosFrase span'), puntos = $$('.pasos__puntos li');
  const ancla = matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)');
  let viaje = 0;
  const mide = () => {
    track.style.transform = '';
    if (!ancla.matches) { pasos.style.height = ''; viaje = 0; return; }
    viaje = innerWidth * 2;
    pasos.style.height = innerHeight + viaje * 0.75 + 'px'; // 0.75: el scroll vertical rinde un poco más que el horizontal
    mueve();
  };
  const mueve = () => {
    if (!viaje) return;
    const largo = pasos.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, -pasos.getBoundingClientRect().top / largo));
    track.style.transform = `translate3d(${-p * viaje}px,0,0)`;
    const act = Math.round(p * 2);
    if (pin.dataset.activo !== String(act)) {
      pin.dataset.activo = act;
      frases.forEach((f, i) => f.classList.toggle('on', i === act));
      puntos.forEach((f, i) => f.classList.toggle('on', i === act));
    }
  };
  addEventListener('scroll', mueve, { passive: true });
  addEventListener('resize', mide);
  mide();

  /* ── tienda ── */
  $('#prods').innerHTML = IDS.slice(0, 8).map((id) => { const p = JOYAS[id]; return `
    <article class="prod" data-reveal>
      <a class="prod__media" href="#tienda" aria-label="${p.n}, ${p.s}"><img src="img/${p.foto}.webp" alt="${p.alt}" loading="lazy" width="900" height="849"></a>
      <div class="prod__pie"><span class="prod__nom">${p.n}<i>${p.s}</i></span><span>${mxn(p.p)}</span></div>
      <button class="prod__add" type="button" data-add="${id}" aria-label="Añadir ${p.n} al carrito">añadir al carrito</button>
    </article>`; }).join('');
  $('#prods').addEventListener('click', (e) => { const b = e.target.closest('[data-add]'); if (b) alCarrito(b.dataset.add); });

  /* ── portafolio ── */
  const FOTOS = [
    ['oreja-helix-tragus-upper-lobe', 'Hélix, tragus y upper lobe'], ['oreja-conch-daith', 'Conch y daith'], ['oreja-flat-hoja', 'Flat y lóbulo'],
    ['oreja-helix-estrella-oro', 'Hélix con estrella dorada'], ['oreja-mid-helix-triple', 'Triple mid hélix'], ['oreja-helix-spikes', 'Hélix con spikes'],
    ['oreja-tragus-cruz', 'Tragus con cruz dorada'], ['oreja-stacked', 'Stacked en lóbulo'], ['oreja-helix-flor', 'Hélix con flor y segundo lóbulo'],
    ['oreja-flat-mid-helix', 'Flat y mid hélix'], ['oreja-helix-clave-sol', 'Hélix con clave de sol'], ['oreja-helix-libelula', 'Hélix con libélula dorada'],
    ['oreja-daith', 'Daith con aro dorado'], ['oreja-lobulo-corazones', 'Lóbulo con dos corazones'], ['oreja-helix-sol', 'Hélix con sol'],
  ];
  $('#mosaico').innerHTML = FOTOS.map(([f, alt]) => `<figure data-reveal><img src="img/${f}.webp" alt="${alt}" loading="lazy" width="624" height="686"></figure>`).join('');

  /* ══ arma tu oreja (nivel A, 2D): piezas reales recortadas sobre la oreja ══ */
  // Coordenadas en el viewBox del SVG (10 24 520 548). x,y: ancla de la perforación. ly: altura de la etiqueta.
  // lado: de qué lado va la etiqueta con la oreja izquierda. f: factor de tamaño. rot: giro de la pieza.
  // c: piezas que le van. Compatibilidad de ejemplo: la define la piercer.
  const CHICAS = ['estrella', 'corazon', 'flor', 'robot'];
  const ZONAS = [
    { id: 'flat', n: 'FLAT', x: 304, y: 128, lado: 'd', ly: 88, f: 1, rot: -12, c: IDS },
    { id: 'helix', n: 'HÉLIX', x: 358, y: 158, lado: 'd', ly: 160, f: .95, rot: -18, c: IDS },
    { id: 'midhelix', n: 'MID HÉLIX', x: 338, y: 282, lado: 'd', ly: 282, f: .9, rot: 14, c: [...CHICAS, 'alas'] },
    { id: 'upper', n: 'UPPER LOBE', x: 292, y: 392, lado: 'd', ly: 384, f: .85, rot: 20, c: CHICAS },
    { id: 'lobulo2', n: '2.º LÓBULO', x: 266, y: 436, lado: 'd', ly: 448, f: .9, rot: 10, c: CHICAS },
    { id: 'tragus', n: 'TRAGUS', x: 190, y: 306, lado: 'i', ly: 286, f: .8, rot: 0, c: ['estrella', 'corazon', 'flor'] },
    { id: 'conch', n: 'CONCH', x: 260, y: 308, lado: 'i', ly: 362, f: 1, rot: -8, c: [...CHICAS, 'mariposa', 'monarca', 'libelula'] },
    { id: 'lobulo', n: 'LÓBULO', x: 226, y: 462, lado: 'i', ly: 474, f: 1.05, rot: 0, c: IDS },
  ];
  const ZONA = Object.fromEntries(ZONAS.map((z) => [z.id, z]));
  const TAM = { g: 68, c: 48 };
  const pct = (x) => ((x - 10) / 520) * 100, pcty = (y) => ((y - 24) / 548) * 100;

  const spots = $('#spots'), placedG = $('#earPlaced'), guias = $('#earGuias'), charola = $('#charola');
  const puestas = {};           // zona → id de joya
  let zonaAct = null, joyaAct = null, lado = 'izq';
  const espejo = () => lado === 'der';
  const X = (x) => (espejo() ? 540 - x : x);
  const ladoEt = (z) => (espejo() ? (z.lado === 'd' ? 'i' : 'd') : z.lado);

  // Puntos, etiquetas y líneas guía. Se reconstruye al cambiar de lado.
  const construye = () => {
    $('#earFlip').setAttribute('transform', espejo() ? 'translate(540 0) scale(-1 1)' : '');
    spots.innerHTML = ZONAS.map((z) => {
      const d = ladoEt(z) === 'd';
      const pos = d ? `left:${pct(430)}%` : `right:${100 - pct(110)}%`;
      return `<span class="dot" data-zona="${z.id}" style="left:${pct(X(z.x))}%;top:${pcty(z.y)}%"></span>
        <button type="button" class="zona zona--${d ? 'd' : 'i'}" data-zona="${z.id}" aria-pressed="false" style="${pos};top:${pcty(z.ly)}%"></button>`;
    }).join('');
    pintaGuias(); pintaEstado();
  };

  // Flecha a mano de la etiqueta a la perforación: curva, a veces con lazo en la cola, punta abierta.
  const flecha = (z, k) => {
    const s = [ladoEt(z) === 'd' ? 424 : 116, z.ly], e0 = [X(z.x), z.y];
    const dist = Math.hypot(e0[0] - s[0], e0[1] - s[1]), ux = (e0[0] - s[0]) / dist, uy = (e0[1] - s[1]) / dist;
    const hueco = puestas[z.id] ? TAM[JOYAS[puestas[z.id]].t] * z.f * 0.5 + 3 : 13;
    const e = [e0[0] - ux * hueco, e0[1] - uy * hueco];
    const sg = k % 2 ? 1 : -1, nx = -uy * sg, ny = ux * sg;
    const c = [(s[0] + e[0]) / 2 + nx * dist * 0.2, (s[1] + e[1]) / 2 + ny * dist * 0.2];
    const lazo = k % 3 !== 1 && dist > 70, R = 6.5, pts = [];
    for (let i = 0; i <= 56; i++) {
      const t = i / 56, a = 1 - t;
      let x = a * a * s[0] + 2 * a * t * c[0] + t * t * e[0], y = a * a * s[1] + 2 * a * t * c[1] + t * t * e[1];
      if (lazo && t > 0.1 && t < 0.36) { const g = 2 * Math.PI * (t - 0.1) / 0.26; x += R * (-Math.sin(g) * ux + (1 - Math.cos(g)) * nx); y += R * (-Math.sin(g) * uy + (1 - Math.cos(g)) * ny); }
      pts.push([x, y]);
    }
    const p = pts[pts.length - 1], q = pts[pts.length - 4], ang = Math.atan2(p[1] - q[1], p[0] - q[0]);
    const ala = (g) => `${(p[0] - 9 * Math.cos(ang + g)).toFixed(1)} ${(p[1] - 9 * Math.sin(ang + g)).toFixed(1)}`;
    return `<g data-zona="${z.id}"><path d="${suave(pts, false)}"/><path d="M${ala(0.5)}L${p[0].toFixed(1)} ${p[1].toFixed(1)}L${ala(-0.5)}"/></g>`;
  };
  const pintaGuias = () => { guias.innerHTML = ZONAS.map(flecha).join(''); };

  // Piezas sobre la oreja. Solo toca las que cambiaron, para no repetir la animación de las demás.
  const pintaPuestas = () => {
    $$('image', placedG).forEach((im) => { if (puestas[im.dataset.zona] !== im.dataset.joya) im.remove(); });
    ZONAS.forEach((z) => {
      const id = puestas[z.id];
      if (!id || $(`image[data-zona="${z.id}"]`, placedG)) return;
      const w = TAM[JOYAS[id].t] * z.f;
      const im = document.createElementNS(NS, 'image');
      im.setAttribute('href', `img/c-${id}.webp`);
      im.setAttribute('width', w); im.setAttribute('height', w);
      im.setAttribute('x', -w / 2); im.setAttribute('y', -w / 2);
      im.setAttribute('transform', `translate(${z.x} ${z.y}) rotate(${z.rot})`);
      im.dataset.zona = z.id; im.dataset.joya = id;
      placedG.appendChild(im);
    });
  };

  const pintaEstado = () => {
    const z = ZONA[zonaAct], j = JOYAS[joyaAct];
    ZONAS.forEach((o) => {
      const on = o.id === zonaAct, compat = !!j && o.c.includes(joyaAct), no = !!j && !compat;
      const dot = $(`.dot[data-zona="${o.id}"]`, spots), et = $(`.zona[data-zona="${o.id}"]`, spots), li = $(`g[data-zona="${o.id}"]`, guias);
      dot.className = `dot${on ? ' is-on' : ''}${compat ? ' is-compat' : ''}${no ? ' is-no' : ''}${puestas[o.id] ? ' is-full' : ''}`;
      et.classList.toggle('is-on', on || compat); et.classList.toggle('is-no', no);
      et.setAttribute('aria-pressed', on);
      et.innerHTML = o.n + (puestas[o.id] ? `<i>${JOYAS[puestas[o.id]].n.toLowerCase()}</i>` : '');
      et.setAttribute('aria-label', o.n.toLowerCase() + (puestas[o.id] ? `, con ${JOYAS[puestas[o.id]].n.toLowerCase()}` : ''));
      li.setAttribute('class', `${on || compat ? 'is-on' : ''}${no ? ' is-no' : ''}`);
    });
    $$('.joya', charola).forEach((b) => {
      const id = b.dataset.joya, no = !!z && !z.c.includes(id);
      b.classList.toggle('is-no', no);
      b.setAttribute('aria-disabled', no);
      b.setAttribute('aria-pressed', z ? puestas[z.id] === id : joyaAct === id);
    });
    const t = $('#panelTitulo'), s = $('#panelSub');
    if (z) {
      t.textContent = z.n;
      s.textContent = puestas[z.id] ? `Llevas ${JOYAS[puestas[z.id]].n.toLowerCase()}. Toca otra para cambiarla, o la misma para quitarla.` : 'Elige la joya para esta zona.';
    } else if (j) {
      t.textContent = j.n;
      s.textContent = '¿Dónde te la pones? Toca una de las zonas marcadas.';
    } else {
      t.innerHTML = '<i>¿ya sabes qué</i> PERFORACIONES <i>quieres?</i>';
      s.textContent = 'Toca una zona y luego la joya. O al revés.';
    }
  };

  const pintaResumen = () => {
    const zs = ZONAS.filter((z) => puestas[z.id]);
    $('#resumenN').textContent = zs.length === 1 ? '1 pieza' : `${zs.length} piezas`;
    $('#resumenLista').innerHTML = zs.map((z) => { const j = JOYAS[puestas[z.id]]; return `<li><img src="img/c-${puestas[z.id]}.webp" alt=""><span>${j.n}<i>en ${z.n.toLowerCase()}</i></span><button type="button" data-fuera="${z.id}" aria-label="Quitar ${j.n.toLowerCase()} de ${z.n.toLowerCase()}">×</button></li>`; }).join('');
    $('#resumenTotal').textContent = mxn(zs.reduce((s, z) => s + JOYAS[puestas[z.id]].p, 0));
    $('#resumenAdd').disabled = !zs.length;
    const txt = zs.length
      ? `Hola Stella Studio, quiero agendar este diseño (oreja ${espejo() ? 'derecha' : 'izquierda'}): ` + zs.map((z) => `${z.n.toLowerCase()}: ${JOYAS[puestas[z.id]].n.toLowerCase()}`).join('; ')
      : 'Hola Stella Studio, quiero agendar una cita';
    $('#resumenCita').href = `${WA}?text=${encodeURIComponent(txt)}`;
  };
  const todo = () => { pintaPuestas(); pintaGuias(); pintaEstado(); pintaResumen(); };

  // Dos caminos: zona y luego joya, o joya y luego zona.
  const tocaZona = (id) => {
    if (joyaAct && ZONA[id].c.includes(joyaAct)) { puestas[id] = joyaAct; joyaAct = null; zonaAct = null; }
    else { zonaAct = zonaAct === id ? null : id; joyaAct = null; }
    todo();
    // En teléfono: al elegir zona, sube la oreja hasta arriba para que la charola quede a la vista.
    if (zonaAct && matchMedia('(max-width: 899px)').matches) {
      const y = $('#lienzo').parentElement.getBoundingClientRect().top + scrollY;
      if (scrollY < y - 4) scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  const tocaJoya = (id) => {
    if (zonaAct) {
      if (!ZONA[zonaAct].c.includes(id)) return;
      if (puestas[zonaAct] === id) delete puestas[zonaAct]; else puestas[zonaAct] = id;
    } else { joyaAct = joyaAct === id ? null : id; }
    todo();
  };

  charola.innerHTML = IDS.map((id) => { const j = JOYAS[id]; return `<li><button type="button" class="joya" data-joya="${id}" aria-pressed="false">
    <svg class="joya__aro" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M16 30C30 3 76 -1 91 30C104 60 80 99 45 96C10 93 -6 54 18 24C28 12 44 7 58 8"/></svg>
    <img src="img/c-${id}.webp" alt="${j.alt}" loading="lazy"><span class="joya__n">${j.n}</span><span class="joya__p">${mxn(j.p)}</span></button></li>`; }).join('');

  spots.addEventListener('click', (e) => { const b = e.target.closest('[data-zona]'); if (b) tocaZona(b.dataset.zona); });
  placedG.addEventListener('click', (e) => { const im = e.target.closest('image'); if (im) { e.stopPropagation(); tocaZona(im.dataset.zona); } });
  charola.addEventListener('click', (e) => { const b = e.target.closest('[data-joya]'); if (b) tocaJoya(b.dataset.joya); });
  $('#lienzo').addEventListener('click', (e) => { if (!e.target.closest('[data-zona], .config__lado') && (zonaAct || joyaAct)) { zonaAct = joyaAct = null; pintaEstado(); } });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!menu.hidden) cierraMenu(); else if (!cartEl.hidden) cierraCart(); else if (zonaAct || joyaAct) { zonaAct = joyaAct = null; pintaEstado(); }
  });
  $('#resumenLista').addEventListener('click', (e) => { const b = e.target.closest('[data-fuera]'); if (!b) return; delete puestas[b.dataset.fuera]; todo(); });
  $('#resumenAdd').addEventListener('click', () => { ZONAS.forEach((z) => { if (puestas[z.id]) alCarrito(puestas[z.id]); }); abreCart(); });
  $$('[data-lado]').forEach((b) => b.addEventListener('click', () => {
    lado = b.dataset.lado;
    $$('[data-lado]').forEach((o) => { o.classList.toggle('is-on', o === b); o.setAttribute('aria-pressed', o === b); });
    zonaAct = joyaAct = null;
    construye(); pintaResumen();
  }));

  // Arranca con un diseño ya puesto, para que la sección no se vea vacía. Se quita con un toque.
  Object.assign(puestas, { helix: 'mariposa', conch: 'estrella', lobulo: 'corazon' });
  construye(); pintaPuestas(); pintaResumen();

  observa();
  addEventListener('load', mide);
})();
