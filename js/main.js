/* =========================================================
   MONISE ULIAN ARQUITETURA — main.js
   Lenis smooth-scroll + GSAP/ScrollTrigger parallax & reveals
   ========================================================= */
(function(){
  "use strict";

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Loader ---------- */
  const loader = document.getElementById('loader');
  let loaderStarted = false;
  function runLoader(){
    if(loaderStarted) return; loaderStarted = true;
    gsap.to('.loader-mark', { opacity:1, duration:.5, ease:'power2.out', delay:.15 });
    gsap.to('.loader-line .fill', { width:'100%', duration:1.0, ease:'power2.inOut', delay:.3 });
    gsap.to(loader, {
      opacity:0, duration:.7, delay:1.15, ease:'power2.inOut',
      onComplete(){ loader.classList.add('done'); loader.style.display='none'; playIntro(); }
    });
  }
  // Note: intentionally NOT gated on window 'load' — third-party embeds (Instagram
  // iframes) can delay that event far too long for a decorative loader to wait on.
  if(document.readyState !== 'loading'){ runLoader(); }
  else{ document.addEventListener('DOMContentLoaded', runLoader); }
  // safety fallback in case DOMContentLoaded is somehow missed
  setTimeout(()=>{ if(!loaderStarted){ runLoader(); } }, 1800);

  /* ---------- Lenis smooth scroll ---------- */
  const lenis = new Lenis({
    duration:1.15,
    easing:(t)=> 1 - Math.pow(1 - t, 3),
    smoothWheel:true,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time)=>{ lenis.raf(time*1000); });
  gsap.ticker.lagSmoothing(0);

  // anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const id = a.getAttribute('href');
      if(id.length>1 && document.querySelector(id)){
        e.preventDefault();
        lenis.scrollTo(id, { offset:-10, duration:1.3 });
        closeMobile();
      }
    });
  });

  /* ---------- custom cursor ---------- */
  const dot = document.getElementById('cursorDot');
  if(dot){
    window.addEventListener('mousemove', e=>{
      gsap.to(dot, { x:e.clientX, y:e.clientY, duration:.35, ease:'power3.out' });
    });
    document.querySelectorAll('a,button,.m-item').forEach(el=>{
      el.addEventListener('mouseenter', ()=> dot.classList.add('big'));
      el.addEventListener('mouseleave', ()=> dot.classList.remove('big'));
    });
  }

  /* ---------- nav scroll state ---------- */
  const nav = document.getElementById('nav');
  ScrollTrigger.create({
    start: 80, end: 99999,
    onUpdate(self){ nav.classList.toggle('scrolled', self.scroll() > 80); }
  });

  /* ---------- mobile menu ---------- */
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  function closeMobile(){ burger?.classList.remove('open'); mobileMenu?.classList.remove('open'); document.body.style.overflow=''; }
  burger?.addEventListener('click', ()=>{
    const open = burger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileMenu?.querySelectorAll('a').forEach(a=> a.addEventListener('click', closeMobile));

  /* ---------- hero intro ---------- */
  function playIntro(){
    const tl = gsap.timeline({ defaults:{ ease:'power4.out' } });
    tl.to('.hero-title .line-inner', { y:'0%', duration:1.1, stagger:.12 })
      .to('.hero-eyebrow', { opacity:1, y:0, duration:.8 }, .3)
      .to('.hero-sub', { opacity:1, y:0, duration:.9 }, .55)
      .to('.hero-actions', { opacity:1, y:0, duration:.9 }, .7)
      .to('.hero-frame', { opacity:1, duration:1 }, .2)
      .to('.scroll-cue, .hero-social', { opacity:.8, y:0, duration:.9 }, .9);
  }
  gsap.set('.hero-eyebrow, .hero-sub, .hero-actions', { opacity:0, y:24 });
  gsap.set('.hero-frame', { opacity:0 });
  gsap.set('.scroll-cue, .hero-social', { opacity:0, y:16 });

  /* ---------- generic reveal-up ---------- */
  gsap.utils.toArray('.reveal-up').forEach((el)=>{
    gsap.to(el, {
      opacity:1, y:0, duration:1, ease:'power3.out',
      scrollTrigger:{ trigger:el, start:'top 88%' }
    });
  });

  /* stagger children with data-stagger-group */
  document.querySelectorAll('[data-stagger]').forEach(group=>{
    const items = group.querySelectorAll('.reveal-up');
    gsap.to(items, {
      opacity:1, y:0, duration:.9, ease:'power3.out', stagger:.12,
      scrollTrigger:{ trigger:group, start:'top 85%' }
    });
  });

  /* ---------- hero parallax ---------- */
  gsap.to('.hero-bg img', {
    yPercent:16, ease:'none',
    scrollTrigger:{ trigger:'.hero', start:'top top', end:'bottom top', scrub:true }
  });
  gsap.to('.hero-content', {
    yPercent:22, opacity:.4, ease:'none',
    scrollTrigger:{ trigger:'.hero', start:'top top', end:'bottom top', scrub:true }
  });

  /* ---------- quote band parallax ---------- */
  gsap.to('.quote-bg img', {
    yPercent:18, ease:'none',
    scrollTrigger:{ trigger:'.quote-band', start:'top bottom', end:'bottom top', scrub:true }
  });
  gsap.fromTo('.quote-content', { opacity:0, y:50 }, {
    opacity:1, y:0, duration:1.2, ease:'power3.out',
    scrollTrigger:{ trigger:'.quote-band', start:'top 70%' }
  });

  /* ---------- sobre parallax frames ---------- */
  gsap.to('.sm-1', {
    yPercent:-8, ease:'none',
    scrollTrigger:{ trigger:'.sobre', start:'top bottom', end:'bottom top', scrub:true }
  });
  gsap.to('.sm-2', {
    yPercent:10, ease:'none',
    scrollTrigger:{ trigger:'.sobre', start:'top bottom', end:'bottom top', scrub:true }
  });
  gsap.to('.sobre-ring', {
    rotate:60, ease:'none',
    scrollTrigger:{ trigger:'.sobre', start:'top bottom', end:'bottom top', scrub:true }
  });

  /* ---------- generic data-speed parallax blobs ---------- */
  gsap.utils.toArray('[data-speed]').forEach(el=>{
    const speed = parseFloat(el.getAttribute('data-speed')) || 0.5;
    gsap.to(el, {
      yPercent: 30 * speed * -1, ease:'none',
      scrollTrigger:{ trigger: el.closest('section') || el, start:'top bottom', end:'bottom top', scrub:true }
    });
  });

  /* ---------- masonry image micro-parallax ---------- */
  gsap.utils.toArray('.m-item .m-img').forEach(el=>{
    gsap.to(el, {
      yPercent:8, ease:'none',
      scrollTrigger:{ trigger: el.closest('.m-item'), start:'top bottom', end:'bottom top', scrub:true }
    });
  });

  /* ---------- masonry reveal ---------- */
  gsap.utils.toArray('.m-item').forEach((el,i)=>{
    gsap.fromTo(el, { opacity:0, y:60 }, {
      opacity:1, y:0, duration:.9, ease:'power3.out', delay:(i%3)*0.06,
      scrollTrigger:{ trigger:el, start:'top 92%' }
    });
  });

  /* ---------- marquee speed link to scroll (subtle) ---------- */
  // handled by CSS animation; nothing extra needed

  /* ---------- stat counters ---------- */
  document.querySelectorAll('.stat .n[data-count]').forEach(el=>{
    const end = parseFloat(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    const decimals = el.getAttribute('data-decimals') ? parseInt(el.getAttribute('data-decimals')) : 0;
    const obj = { v:0 };
    ScrollTrigger.create({
      trigger:el, start:'top 90%', once:true,
      onEnter(){
        gsap.to(obj, {
          v:end, duration:1.8, ease:'power2.out',
          onUpdate(){ el.textContent = obj.v.toFixed(decimals) + suffix; }
        });
      }
    });
  });

  /* ---------- back to top ---------- */
  const backTop = document.getElementById('backTop');
  ScrollTrigger.create({
    start:600, end:99999,
    onUpdate(self){ backTop?.classList.toggle('show', self.scroll() > 600); }
  });
  backTop?.addEventListener('click', ()=> lenis.scrollTo(0, { duration:1.3 }));

  /* ---------- year ---------- */
  const y = document.getElementById('year'); if(y) y.textContent = new Date().getFullYear();

  /* ---------- lightbox for gallery ---------- */
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCat = document.getElementById('lightboxCat');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbLink = document.getElementById('lightboxLink');
  document.querySelectorAll('.m-item').forEach(item=>{
    item.addEventListener('click', ()=>{
      const img = item.querySelector('img');
      const cat = item.querySelector('.m-cat')?.textContent || '';
      const title = item.querySelector('.m-title')?.textContent || '';
      const link = item.getAttribute('data-link') || '#';
      if(lb){
        lbImg.src = img.src; lbImg.alt = img.alt;
        lbCat.textContent = cat; lbTitle.textContent = title; lbLink.href = link;
        lb.classList.add('open'); document.body.style.overflow='hidden';
      }
    });
  });
  document.getElementById('lightboxClose')?.addEventListener('click', closeLb);
  lb?.addEventListener('click', (e)=>{ if(e.target === lb) closeLb(); });
  function closeLb(){ lb.classList.remove('open'); document.body.style.overflow=''; }
  window.addEventListener('keydown', e=>{ if(e.key==='Escape') closeLb(); });

  /* ---------- refresh on resize ---------- */
  window.addEventListener('resize', ()=> ScrollTrigger.refresh());

})();
