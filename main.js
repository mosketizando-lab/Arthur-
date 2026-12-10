/* Dr. Arthur Ravel — interações e movimento
   Regras: só transform/opacity/filter, curvas ease-out fortes, tudo interrompível,
   prefers-reduced-motion desliga o movimento. */
(() => {
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  /* ---------- WhatsApp: um lugar só para o número e a mensagem ---------- */
  const WA = 'https://wa.me/558281782613?text=' + encodeURIComponent('Olá, Dr. Arthur! Vim pelo site e quero agendar uma avaliação.');
  $$('[data-wa]').forEach(a => { a.href = WA; a.target = '_blank'; a.rel = 'noopener'; });

  /* ---------- Split em palavras ---------- */
  function splitWords(el) {
    const out = [];
    const walk = (node, parent) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { parent.appendChild(document.createTextNode(' ')); return; }
            const s = document.createElement('span'); s.className = 'w'; s.textContent = part;
            parent.appendChild(s); out.push(s);
          });
        } else if (n.nodeType === 1) {
          const clone = n.cloneNode(false); parent.appendChild(clone); walk(n, clone);
          // mantém palavras dentro de <em> como unidade
        }
      });
    };
    const frag = document.createDocumentFragment();
    const tmp = el.cloneNode(true);
    walk(tmp, frag);
    el.textContent = ''; el.appendChild(frag);
    return out;
  }

  /* ---------- Sem GSAP ou movimento reduzido: mostra tudo e liga o básico ---------- */
  clearTimeout(window.__animFailsafe);
  const showAll = () => root.classList.remove('js-anim');

  setupCompare();
  setupSpotlight();
  setupNavAndFloat();

  if (!hasGsap || reduce) {
    showAll();
    // Método funciona mesmo sem GSAP
    setupMethodFallback();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const EASE = 'expo.out';

  /* ---------- Rolagem suave (Lenis) ---------- */
  let lenis = null;
  if (typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, easing: t => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const t = $(id); if (!t) return;
      e.preventDefault(); lenis.scrollTo(t, { offset: id === '#topo' ? 0 : -70, duration: 1.4 });
    }));
  }

  /* ---------- HERO: entrada coreografada ---------- */
  const title = $('.hero__title');
  const words = splitWords(title);
  const items = $$('[data-hero-item]');
  const heroImg = $('.hero__img');
  const boxes = $$('.scan__box');
  const scanLine = $('.scan__line');

  gsap.set(title, { opacity: 1 });
  gsap.set(words, { opacity: 0, yPercent: 40, filter: 'blur(10px)' });
  gsap.set(items, { opacity: 0, y: 16 });
  gsap.set(heroImg, { scale: 1.08, transformOrigin: '20% 40%' });
  gsap.set(boxes, { opacity: 0, scale: 1.25 });
  showAll();

  const intro = gsap.timeline({ defaults: { ease: EASE } });
  intro
    .to(heroImg, { scale: 1, duration: 2.2, ease: 'power3.out' }, 0)
    .to(words, { opacity: 1, yPercent: 0, filter: 'blur(0px)', duration: 1.1, stagger: { each: 0.07, ease: 'power2.in' } }, 0.1)
    // trust pill, sub, ações: intervalos que diminuem (não uniformes)
    .to(items[0], { opacity: 1, y: 0, duration: 0.9 }, 0.05)
    .to(items[1], { opacity: 1, y: 0, duration: 0.9 }, 0.34)
    .to(items[2], { opacity: 1, y: 0, duration: 0.9 }, 0.46)
    .to(items.slice(3), { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.6)
    // análise do rosto: linha de scan desce, caixas "travam" no lugar
    .fromTo(scanLine, { top: '8%', opacity: 0 }, { top: '70%', opacity: 1, duration: 1.3, ease: 'power2.inOut' }, 0.7)
    .to(scanLine, { opacity: 0, duration: 0.4 }, 1.9)
    .to(boxes[0], { opacity: 1, scale: 1, duration: 0.7 }, 0.95)
    .to(boxes[1], { opacity: 1, scale: 1, duration: 0.7 }, 1.13)
    .to(boxes[2], { opacity: 1, scale: 1, duration: 0.7 }, 1.4);

  // contadores
  $$('[data-count]').forEach(el => {
    const end = parseFloat(el.dataset.count); const dec = parseInt(el.dataset.decimals || '0', 10);
    const o = { v: 0 };
    intro.to(o, {
      v: end, duration: 1.6, ease: 'power3.out',
      onUpdate: () => { el.textContent = o.v.toFixed(dec).replace('.', ','); }
    }, 0.7);
  });

  // linha de scan volta de tempos em tempos (loop de atenção discreto)
  gsap.timeline({ repeat: -1, repeatDelay: 4.5, delay: 4 })
    .fromTo(scanLine, { top: '8%', opacity: 0 }, { top: '70%', opacity: 0.9, duration: 1.6, ease: 'power2.inOut' })
    .to(scanLine, { opacity: 0, duration: 0.4 });

  // parallax de saída do hero
  gsap.to('.hero__media', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__copy', { y: -80, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__stats', { y: -60, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* ---------- Mouse: camadas do retrato com inércia ---------- */
  if (finePointer) {
    const layers = $$('[data-depth]');
    const setters = layers.map(l => ({
      d: parseFloat(l.dataset.depth),
      x: gsap.quickTo(l, 'x', { duration: 1.1, ease: 'power3.out' }),
      y: gsap.quickTo(l, 'y', { duration: 1.1, ease: 'power3.out' })
    }));
    const hero = $('.hero');
    hero.addEventListener('pointermove', e => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      setters.forEach(s => { s.x(nx * 22 * s.d); s.y(ny * 16 * s.d); });
    });
    hero.addEventListener('pointerleave', () => setters.forEach(s => { s.x(0); s.y(0); }));
  }

  /* ---------- Marquee com velocidade do scroll ---------- */
  const mq = $('[data-marquee]');
  if (mq) {
    const loop = gsap.to(mq, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
    const ts = { v: 1 };
    ScrollTrigger.create({
      onUpdate: self => {
        ts.v = 1 + Math.min(6, Math.abs(self.getVelocity()) / 250);
        loop.timeScale(ts.v);
        gsap.to(ts, { v: 1, duration: 1.2, ease: 'power2.out', overwrite: true, onUpdate: () => loop.timeScale(ts.v) });
      }
    });
  }

  /* ---------- Método: imagem fixa, passos ativam com o scroll ---------- */
  const steps = $$('[data-step]');
  const imgs = $$('[data-step-img]');
  const setStep = i => {
    steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
    imgs.forEach((m, k) => m.classList.toggle('is-active', k === i));
  };
  setStep(0);
  steps.forEach((s, i) => {
    ScrollTrigger.create({
      trigger: s, start: 'top 60%', end: 'bottom 60%',
      onEnter: () => setStep(i), onEnterBack: () => setStep(i)
    });
  });
  gsap.to('[data-rail]', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.method__steps', start: 'top 60%', end: 'bottom 60%', scrub: true } });
  $$('.method__img .tag').forEach(t => {
    gsap.from(t, { opacity: 0, x: -10, duration: 0.6, ease: EASE, scrollTrigger: { trigger: t.closest('.method'), start: 'top 70%' } });
  });

  /* ---------- Manifesto: palavras acendem ---------- */
  const mWords = splitWords($('[data-words]'));
  gsap.to(mWords, {
    opacity: 1, ease: 'none', stagger: 0.1,
    scrollTrigger: { trigger: '.manifesto', start: 'top 75%', end: 'bottom 55%', scrub: 0.6 }
  });
  $$('[data-float]').forEach(c => {
    const f = parseFloat(c.dataset.float);
    gsap.fromTo(c, { y: 90 * f, opacity: 0 }, { y: -90 * f, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.manifesto', start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---------- Títulos de seção: entrada ---------- */
  $$('.section-head, .results__head, .about__copy, .method__panel > .h2, .method__panel > .eyebrow, .reviews__score, .contact__copy').forEach(el => {
    gsap.fromTo(el, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1, ease: EASE, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });

  // entradas em grupo: estado inicial explícito + to() com once (evita ficar preso em opacity 0)
  const reveal = (sel, { y = 30, scale = 1, d = 0.9, each = 0.09 } = {}) => {
    if (!$(sel)) return;
    gsap.set(sel, { opacity: 0, y, scale });
    ScrollTrigger.batch(sel, {
      start: 'top 92%', once: true,
      onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, scale: 1, duration: d, ease: EASE, stagger: { each, ease: 'power1.in' } })
    });
  };
  reveal('.card', { y: 40, scale: 0.98, d: 1 });
  reveal('.review', { y: 30, each: 0.1 });
  reveal('.faq details', { y: 16, d: 0.7, each: 0.06 });

  /* ---------- Sobre: revelação com clip-path + parallax interno ---------- */
  const aboutMedia = $('[data-reveal-img]');
  if (aboutMedia) {
    gsap.fromTo(aboutMedia, { clipPath: 'inset(18% 12% 18% 12% round 28px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'power2.out',
      scrollTrigger: { trigger: aboutMedia, start: 'top 90%', end: 'top 35%', scrub: 0.8 }
    });
    gsap.fromTo('[data-parallax-img]', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: aboutMedia, start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  /* ---------- Contato: o cartão verde cresce ao entrar ---------- */
  gsap.from('.contact__card', { scale: 0.94, borderRadius: 60, ease: 'power2.out', scrollTrigger: { trigger: '.contact', start: 'top 95%', end: 'top 45%', scrub: 0.8 } });

  /* ---------- Resultados: galeria horizontal fixa (desktop) ---------- */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const track = $('[data-track]');
    const vp = $('[data-viewport]');
    const dist = () => Math.max(0, track.scrollWidth - vp.clientWidth);
    const tween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '[data-results]', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 }
    });
    // cada card entra com leve rotação de perspectiva enquanto passa
    $$('.case', track).forEach(c => {
      gsap.fromTo(c, { y: 40 }, { y: -10, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
    });
    return () => gsap.set(track, { clearProps: 'transform' });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());

  /* ---------- Cursor ---------- */
  if (finePointer) {
    const cur = $(".cursor");
    const cx = gsap.quickTo(cur, 'x', { duration: 0.45, ease: 'power3.out' });
    const cy = gsap.quickTo(cur, 'y', { duration: 0.45, ease: 'power3.out' });
    window.addEventListener('pointermove', e => { cx(e.clientX); cy(e.clientY); cur.classList.add('is-on'); }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.remove('is-on'));
    $$('a, button, summary, [role="slider"]').forEach(el => {
      el.addEventListener('pointerenter', () => cur.classList.add('is-link'));
      el.addEventListener('pointerleave', () => cur.classList.remove('is-link'));
    });
    $$('[data-compare]').forEach(el => {
      // sobre o antes/depois o próprio divisor segue o mouse: o anel some para não cobrir o rosto
      el.addEventListener('pointerenter', () => cur.classList.add('is-off'));
      el.addEventListener('pointerleave', () => cur.classList.toggle('is-off', false));
    });
  }

  /* =================== Funções que não dependem do GSAP =================== */

  function setupCompare() {
    $$('[data-compare]').forEach(el => {
      const handle = $('.compare__handle', el);
      let pos = 50, dragging = false, decided = false, startX = 0, startY = 0, touched = false;
      const set = p => {
        pos = Math.min(100, Math.max(0, p));
        el.style.setProperty('--pos', pos.toFixed(2) + '%');
        handle.setAttribute('aria-valuenow', Math.round(pos));
      };
      const animateTo = p => {
        el.classList.add('is-animating'); set(p);
        clearTimeout(el._t); el._t = setTimeout(() => el.classList.toggle('is-animating', false), 700);
      };
      const fromX = x => { const r = el.getBoundingClientRect(); return ((x - r.left) / r.width) * 100; };
      const stopAnim = () => { el.classList.toggle('is-animating', false); clearTimeout(el._t); };

      // Mouse: o divisor segue o cursor só de passar por cima (sem precisar clicar)
      el.addEventListener('pointermove', e => {
        if (e.pointerType === 'mouse' && !dragging) { touched = true; stopAnim(); set(fromX(e.clientX)); }
      });

      el.addEventListener('pointerdown', e => {
        if (e.target.closest('[data-show]')) return;
        touched = true; stopAnim();
        dragging = true; startX = e.clientX; startY = e.clientY;
        decided = e.pointerType !== 'touch';
        if (decided) {
          e.preventDefault(); // evita seleção de texto e arrastar a imagem
          try { el.setPointerCapture(e.pointerId); } catch (_) {}
          el.classList.add('is-dragging'); set(fromX(e.clientX));
        }
      });
      el.addEventListener('pointermove', e => {
        if (!dragging) return;
        if (!decided) { // toque: só arrasta se o gesto for horizontal; vertical rola a página
          const dx = Math.abs(e.clientX - startX), dy = Math.abs(e.clientY - startY);
          if (dx < 4 && dy < 4) return;
          if (dy > dx * 1.2) { dragging = false; return; }
          decided = true;
          try { el.setPointerCapture(e.pointerId); } catch (_) {}
          el.classList.add('is-dragging');
        }
        set(fromX(e.clientX));
      });
      const end = e => {
        // toque rápido sem arrastar: leva o divisor até onde tocou
        if (dragging && !decided && e && e.type === 'pointerup') animateTo(fromX(e.clientX));
        dragging = false; el.classList.toggle('is-dragging', false);
      };
      el.addEventListener('pointerup', end);
      el.addEventListener('pointercancel', end);
      el.addEventListener('lostpointercapture', () => { dragging = false; el.classList.toggle('is-dragging', false); });
      el.addEventListener('dragstart', e => e.preventDefault());

      // Rótulos: "Antes" mostra a foto de antes inteira, "Depois" a de depois
      $$('[data-show]', el).forEach(btn => btn.addEventListener('click', e => {
        e.stopPropagation(); touched = true; animateTo(parseFloat(btn.dataset.show));
      }));
      // Saiu com o mouse: volta ao meio, suave
      el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !dragging) animateTo(50); });

      handle.addEventListener('keydown', e => {
        const k = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 }[e.key];
        if (k === undefined) return;
        e.preventDefault(); stopAnim(); set(pos + k);
      });

      // Dica: quando aparece pela primeira vez, o divisor vai até o "antes" e volta
      if (!reduce && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver(([en]) => {
          if (!en.isIntersecting) return; io.disconnect();
          setTimeout(() => { if (!touched) animateTo(78); }, 250);
          setTimeout(() => { if (!touched) animateTo(50); }, 1100);
        }, { threshold: 0.6 });
        io.observe(el);
      }
    });
  }

  function setupSpotlight() {
    if (!finePointer) return;
    $$('[data-spot]').forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect();
        c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        c.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  function setupNavAndFloat() {
    const nav = $('[data-nav]'); const wa = $('.wa-float');
    const sentinel = $('[data-nav-sentinel]'); const hero = $('.hero');
    // Fundo do menu: não depende de qual elemento rola (IntersectionObserver)
    if ('IntersectionObserver' in window && sentinel) {
      new IntersectionObserver(([e]) => nav.classList.toggle('is-scrolled', !e.isIntersecting)).observe(sentinel);
      new IntersectionObserver(([e]) => wa.classList.toggle('is-on', !e.isIntersecting), { threshold: 0.3 }).observe(hero);
    } else { nav.classList.add('is-scrolled'); wa.classList.add('is-on'); }
    // Esconde ao descer, mostra ao subir
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      if (Math.abs(y - last) < 6) return;
      nav.classList.toggle('is-hidden', y > last && y > 400);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('scroll', onScroll, { passive: true, capture: true });
    // menu aparece ao chegar o mouse no topo
    if (finePointer) window.addEventListener('pointermove', e => { if (e.clientY < 80) nav.classList.remove('is-hidden'); }, { passive: true });
  }

  function setupMethodFallback() {
    const steps = $$('[data-step]'); const imgs = $$('[data-step-img]');
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(ens => ens.forEach(en => {
      if (!en.isIntersecting) return;
      const i = +en.target.dataset.step;
      steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
      imgs.forEach((m, k) => m.classList.toggle('is-active', k === i));
    }), { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(s => io.observe(s));
    const r = $('[data-rail]'); if (r) r.style.transform = 'scaleY(1)';
  }
})();
