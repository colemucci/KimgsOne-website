/* Movement: scroll reveals, gentle parallax, hero entrance. Skipped for reduced-motion users. */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('motion');

  // Reveal on scroll
  var groups = [
    '.statement p', 'section h2', 'section .lead', '.more', '.steps li', '.greens li',
    '.feature > div', '.feature > img', '.feature > .sticker-wrap', '.how-grid > .sticker-wrap',
    '.stats > div', '.benefits li', '.team-posts img', '.crew-sec h2', '.feature-news > *', '.follow-box', '.lines > div', '.cta-box', '.band p', '.pills li'
  ];
  var els = document.querySelectorAll(groups.join(','));
  els.forEach(function(el){
    el.classList.add('reveal');
    var sibs = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function(c){ return c.matches(groups.join(',')); }) : [];
    var i = sibs.indexOf(el);
    if (i > 0) el.style.transitionDelay = Math.min(i, 6) * 90 + 'ms';
  });
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  els.forEach(function(el){ io.observe(el); });

  // Parallax on big photos
  var layers = [];
  document.querySelectorAll('.hero > img:not(.hero-logo), .hero > picture > img, .band > img').forEach(function(img){
    img.classList.add('parallax');
    layers.push({ img: img, box: img.closest('.hero, .band'), speed: img.closest('.band') ? 0.18 : 0.25 });
  });
  var ticking = false;
  function update(){
    ticking = false;
    var vh = window.innerHeight;
    layers.forEach(function(l){
      var r = l.box.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var max = r.height * 0.07, offset = Math.max(-max, Math.min(max, (r.top + r.height / 2 - vh / 2) * -l.speed));
      l.img.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0) scale(1.15)';
    });
  }
  function onScroll(){ if (!ticking){ ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
