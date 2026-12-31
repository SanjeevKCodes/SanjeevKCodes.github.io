(function () {
  // Menu click: lift the page so the menu and section fill the screen
  var nav = document.querySelector('.menu');
  var FLAG = 'liftToMenu';
  var GAP = 16;

  function navTop() {
    var y = 0, el = nav;
    while (el) { y += el.offsetTop; el = el.offsetParent; }
    return Math.max(0, y - GAP);
  }
  function lift() { window.scrollTo({ top: navTop(), behavior: 'smooth' }); }

  if (nav) {
    nav.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a') : null;
      if (!a) return;
      if (a.pathname === location.pathname) { e.preventDefault(); lift(); return; }
      try { sessionStorage.setItem(FLAG, '1'); } catch (err) {}
    });

    var arrived = false;
    try { arrived = sessionStorage.getItem(FLAG) === '1'; sessionStorage.removeItem(FLAG); } catch (err) {}
    if (arrived) {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      window.scrollTo({ top: 0, behavior: 'instant' });
      window.addEventListener('load', function () { setTimeout(lift, 60); });
    }
  }
})();
