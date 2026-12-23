/* Menú: desplegable de clanes (escritorio) y botón Menú (móvil) */
(function () {
  var head = document.getElementById('head');
  var menuBtn = document.getElementById('menuBtn');
  var clanItem = document.getElementById('clanItem');
  var clanBtn = document.getElementById('clanBtn');

  function canHover() { return window.matchMedia('(min-width:821px) and (hover:hover)').matches; }
  function closeClan() {
    clanItem.classList.remove('open');
    clanBtn.setAttribute('aria-expanded', 'false');
  }

  menuBtn.addEventListener('click', function () {
    var open = head.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  clanBtn.addEventListener('click', function () {
    var visible = clanItem.classList.contains('open') ||
      (canHover() && clanItem.matches(':hover') && !clanItem.classList.contains('lock'));
    if (visible) {
      closeClan();
      clanItem.classList.add('lock');
    } else {
      clanItem.classList.remove('lock');
      clanItem.classList.add('open');
      clanBtn.setAttribute('aria-expanded', 'true');
    }
  });

  clanItem.addEventListener('mouseleave', function () { clanItem.classList.remove('lock'); });
  document.addEventListener('click', function (e) { if (!clanItem.contains(e.target)) closeClan(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeClan();
      clanItem.classList.add('lock');
      head.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });
})();
