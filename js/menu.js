// Remembers the language a visitor picks, so a phone set to Chinese stays on English if they chose it.
document.querySelectorAll('.lang').forEach(function (link) {
  link.addEventListener('click', function () {
    try { localStorage.setItem('language', link.hreflang === 'en' ? 'en' : 'zh'); } catch (e) {}
  });
});

// Opens and closes the menu on phones. Without JavaScript the links simply stay visible.
(function () {
  var button = document.querySelector('.menu-button');
  var menu = document.getElementById('menu');
  if (!button || !menu) return;
  var openLabel = button.textContent;

  function set(open) {
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? button.dataset.close : openLabel;
    menu.classList.toggle('open', open);
  }

  button.addEventListener('click', function () {
    set(button.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) set(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      set(false);
      button.focus();
    }
  });
})();
