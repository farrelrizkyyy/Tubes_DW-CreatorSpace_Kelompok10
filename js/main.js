(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Animasi kemunculan saat scroll */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$('[data-reveal]').forEach(el => io.observe(el));

  /* Transisi antar halaman: tirai naik lalu pindah halaman */
  const curtain = $('#curtain');
  addEventListener('pageshow', () => { curtain.className = 'curtain out'; });
  $$('a[href]').forEach(a => a.addEventListener('click', e => {
    const h = a.getAttribute('href');
    if (rm || a.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey || !/\.html(\?|#|$)/.test(h) || /^https?:/.test(h)) return;
    e.preventDefault();
    curtain.className = 'curtain in';
    setTimeout(() => { location.href = h; }, 450);
  }));

  /* Filter portofolio (+ dukung ?f=kategori) */
  const btns = $$('[data-f]');
  const apply = f => {
    btns.forEach(b => b.classList.toggle('active', b.dataset.f === f));
    $$('#grid [data-c]').forEach(c => {
      const ok = f === 'all' || c.dataset.c.split(' ').includes(f);
      c.classList.toggle('is-hidden', !ok);
      if (ok) { c.classList.remove('show'); requestAnimationFrame(() => c.classList.add('show')); }
    });
  };
  btns.forEach(b => b.addEventListener('click', () => apply(b.dataset.f)));
  if (btns.length) { const q = new URLSearchParams(location.search).get('f'); if (q && btns.some(b => b.dataset.f === q)) apply(q); }

  /* Lightbox galeri (modal Bootstrap) */
  const im = $('#imgModal');
  if (im) im.addEventListener('show.bs.modal', e => {
    const src = e.relatedTarget && $('img', e.relatedTarget), big = $('#imgBig');
    if (!src) return;
    big.src = src.currentSrc || src.src; big.alt = src.alt; $('#imgTitle').textContent = src.alt;
  });

  /* Form: validasi + animasi verifikasi "Ink + Ring" (frontend only) */
  const form = $('#brief');
  const easeIO = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const showVerify = (nama, rect, done) => {
    const ref = 'CS-' + Date.now().toString(36).slice(-5).toUpperCase();
    const prevOverflow = document.body.style.overflow;
    const behind = $$('header, main, footer');
    const o = document.createElement('div');
    o.className = 'sv';
    o.setAttribute('role', 'dialog');
    o.setAttribute('aria-modal', 'true');
    o.setAttribute('aria-label', 'Verifikasi brief');
    o.style.setProperty('--ox', rect.left + rect.width / 2 + 'px');
    o.style.setProperty('--oy', rect.top + rect.height / 2 + 'px');
    o.innerHTML = `
      <div class="sv-box" tabindex="-1">
        <div class="sv-badge" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <circle class="sv-track" cx="60" cy="60" r="54" />
            <circle class="sv-ring" cx="60" cy="60" r="54" pathLength="1" />
            <circle class="sv-fill" cx="60" cy="60" r="44" />
            <path class="sv-check" d="M42 61l12 12 24-26" pathLength="1" />
          </svg>
          <p class="sv-load eyebrow">Memverifikasi <span class="sv-pct">0%</span></p>
        </div>
        <span class="visually-hidden" role="status">Memverifikasi brief kamu</span>
        <p class="eyebrow sv-in sv-fade" style="--d:.15s">Brief diterima</p>
        <h2 class="sv-h"></h2>
        <p class="sv-copy sv-in sv-fade" style="--d:.6s">Brief kamu sudah kami terima. Tim CreatorSpace akan membalas lewat email maksimal 1×24 jam.</p>
        <ol class="sv-tl sv-in sv-fade" style="--d:.75s">
          <li style="--k:0"><i></i><span>Terkirim</span></li>
          <li style="--k:1"><i></i><span>Diverifikasi</span></li>
          <li style="--k:2"><i></i><span>Diterima tim</span></li>
        </ol>
        <p class="sv-ref sv-in sv-fade" style="--d:1s">No. brief <b></b></p>
        <div class="sv-actions sv-in sv-fade" style="--d:1.1s">
          <a class="sv-btn" href="index.html">Kembali ke beranda <span class="arr" aria-hidden="true">→</span></a>
          <button type="button" class="sv-link" data-sv-close>Kirim brief lain</button>
        </div>
      </div>`;

    /* headline dipecah per kata untuk mask reveal */
    const h = $('.sv-h', o);
    `Terima kasih${nama ? ', ' + nama : ''}.`.split(' ').forEach((t, i) => {
      const w = document.createElement('span');
      const s = document.createElement('span');
      w.className = 'w';
      s.textContent = t;
      s.style.setProperty('--i', i);
      w.append(s);
      h.append(w);
    });
    $('.sv-ref b', o).textContent = ref;

    behind.forEach(el => { el.inert = true; });
    document.body.append(o);
    document.body.style.overflow = 'hidden';
    $('.sv-box', o).focus({ preventScroll: true });

    requestAnimationFrame(() => requestAnimationFrame(() => o.classList.add('open')));

    /* progres ring + persen, lalu masuk fase sukses */
    const ring = $('.sv-ring', o), pct = $('.sv-pct', o);
    const finish = () => {
      o.classList.add('ok');
      if (navigator.vibrate) navigator.vibrate(25);
    };
    let startId;
    if (rm) {
      ring.style.strokeDashoffset = 0;
      finish();
    } else {
      startId = setTimeout(() => {
        const dur = 1200, t0 = performance.now();
        (function f(now) {
          if (!o.isConnected) return;
          const p = Math.min((now - t0) / dur, 1), e = easeIO(p);
          ring.style.strokeDashoffset = 1 - e;
          pct.textContent = Math.round(e * 100) + '%';
          if (p < 1) requestAnimationFrame(f); else finish();
        })(t0);
      }, 650);
    }

    const esc = e => { if (e.key === 'Escape') close(); };
    function close() {
      clearTimeout(startId);
      removeEventListener('keydown', esc);
      o.classList.remove('open');
      o.classList.add('out');
      document.body.style.overflow = prevOverflow;
      behind.forEach(el => { el.inert = false; });
      setTimeout(() => { o.remove(); done(); }, rm ? 0 : 700);
    }
    addEventListener('keydown', esc);
    $('[data-sv-close]', o).addEventListener('click', close);
  };

  if (form) {
    form.addEventListener('invalid', () => form.classList.add('was-validated'), true);
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.checkValidity()) { form.classList.add('was-validated'); return; }
      const submit = $('button[type="submit"]', form);
      const rect = submit.getBoundingClientRect();
      const nama = $('#nama').value.trim();
      submit.disabled = true;
      submit.setAttribute('aria-busy', 'true');
      submit.innerHTML = 'Mengirim <span class="submit-spinner" aria-hidden="true"></span>';

      setTimeout(() => {
        showVerify(nama, rect, () => {
          form.reset();
          form.classList.remove('was-validated');
          submit.disabled = false;
          submit.removeAttribute('aria-busy');
          submit.innerHTML = 'Kirim brief <span class="arr" aria-hidden="true">→</span>';
          $('#nama').focus();
        });
      }, rm ? 0 : 450);
    });
  }

  /* Lanyard: seret untuk memutar & mengayun */
  $$('.lan').forEach((lan, i) => {
    const sw = $('.sw', lan), bd = $('.bd', lan);
    let a = 0, av = 0, s = 0, sv = 0, t = i, drag = false, lx = 0;
    lan.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; lan.setPointerCapture(e.pointerId); });
    lan.addEventListener('pointermove', e => {
      if (!drag) return;
      const d = e.clientX - lx; lx = e.clientX;
      s += d * .8; sv = d * .8; a = Math.max(-28, Math.min(28, a + d * .1)); av = 0;
    });
    ['pointerup', 'pointercancel'].forEach(ev => lan.addEventListener(ev, () => drag = false));
    lan.addEventListener('dblclick', () => sv = 22);
    (function loop() {
      if (!drag) { s += sv; sv *= .965; av += -a * .012; av *= .985; a += av; }
      if (!rm) t += .02;
      sw.style.transform = `rotate(${a + Math.sin(t) * 1.3}deg)`;
      bd.style.transform = `rotateY(${s}deg)`;
      requestAnimationFrame(loop);
    })();
  });
})();