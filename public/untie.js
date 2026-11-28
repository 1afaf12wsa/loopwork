// "In production" stack on the bookshelf: hover (or tap) plays a clip of its twine untying; leaving plays it backwards,
// then hides the clip so the photo underneath shows again. The clip is encoded all-intra, so seeking frame by frame is smooth.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.untie').forEach(function (box) {
    var v = box.querySelector('video');
    if (!v) return;
    // The clip ships with preload="none" (about 800 KB) and starts loading only once the
    // bookcase is about a screen away, so visitors who never reach the shelf never download it.
    var loaded = false;
    function warm() {
      if (loaded) return;
      loaded = true;
      v.preload = 'auto';
      v.load();
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) { warm(); io.disconnect(); }
      }, { rootMargin: '800px 0px' });
      io.observe(box.closest('.bookcase') || box);
    } else {
      warm();
    }
    var raf = null;
    function stopRewind() { if (raf) { cancelAnimationFrame(raf); raf = null; } }
    function forward() {
      stopRewind();
      box.classList.add('on');
      v.playbackRate = 0.85;
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    }
    function backward() {
      v.pause();
      stopRewind();
      var last = performance.now();
      function step(now) {
        var dt = (now - last) / 1000; last = now;
        var t = Math.max(0, v.currentTime - dt * 1.6);
        v.currentTime = t;
        if (t > 0) { raf = requestAnimationFrame(step); }
        else { raf = null; box.classList.remove('on'); }
      }
      raf = requestAnimationFrame(step);
    }
    box.addEventListener('mouseenter', forward);
    box.addEventListener('mouseleave', backward);
    box.addEventListener('click', function () {
      if (box.classList.contains('on') && (v.paused || v.ended) && v.currentTime > 0.2) backward(); else forward();
    });
  });
})();
