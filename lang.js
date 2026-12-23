// Przelacznik jezyka strony (PL / EN), zapamietywany w przegladarce.
(function () {
  var saved = 'pl';
  try { saved = localStorage.getItem('rk-site-lang') || ((navigator.language || '').toLowerCase().indexOf('pl') === 0 ? 'pl' : 'en'); } catch (e) {}
  function set(l) {
    document.body.className = l;
    document.documentElement.lang = l;
    var bs = document.querySelectorAll('.lang button');
    for (var i = 0; i < bs.length; i++) bs[i].className = bs[i].getAttribute('data-set') === l ? 'on' : '';
    try { localStorage.setItem('rk-site-lang', l); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-set]');
    if (b) set(b.getAttribute('data-set'));
  });
  set(saved);
})();
