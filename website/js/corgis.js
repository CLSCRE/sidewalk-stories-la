/* Georgi and Judi follow the pointer and the scroll position along the bottom of the page. */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var script = document.currentScript;
  var base = script ? script.src.replace(/js\/corgis\.js.*$/, '') : '';
  var dogs = ['georgi', 'judi'].map(function (name, i) {
    var el = document.createElement('div');
    el.className = 'corgi-walker' + (i ? ' second' : '');
    el.setAttribute('aria-hidden', 'true');
    var img = document.createElement('img');
    img.src = base + 'images/corgi-' + name + '.png';
    img.alt = '';
    el.appendChild(img);
    document.body.appendChild(el);
    return { el: el, x: -120 - i * 90, facing: 1 };
  });
  var pointerX = null, running = false;

  function goal() {
    var width = document.documentElement.clientWidth;
    if (pointerX !== null) return pointerX;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var progress = max > 0 ? window.scrollY / max : 0;
    return width * (0.12 + 0.76 * progress);
  }

  function step() {
    var width = document.documentElement.clientWidth, moving = false, target = goal();
    dogs.forEach(function (dog, i) {
      var size = dog.el.offsetWidth || 68;
      var want = Math.max(4, Math.min(width - size - 4, target - size / 2 - i * (size + 10) * dogs[0].facing));
      var delta = want - dog.x;
      var walking = Math.abs(delta) > 1.5;
      if (walking) {
        dog.x += Math.sign(delta) * Math.min(Math.abs(delta) * 0.06, 5);
        if (Math.abs(delta) > 12) dog.facing = delta > 0 ? 1 : -1;
        moving = true;
      }
      dog.el.classList.toggle('walking', walking);
      dog.el.style.transform = 'translateX(' + dog.x.toFixed(1) + 'px) scaleX(' + dog.facing + ')';
    });
    if (moving) requestAnimationFrame(step); else running = false;
  }

  function wake() { if (!running) { running = true; requestAnimationFrame(step); } }

  window.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'mouse') { pointerX = e.clientX; wake(); }
  }, { passive: true });
  window.addEventListener('scroll', function () { pointerX = null; wake(); }, { passive: true });
  window.addEventListener('resize', wake);
  wake();
})();
