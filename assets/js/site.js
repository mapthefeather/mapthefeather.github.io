// 작은 화면에서 메뉴 버튼을 누르면 메뉴를 열고 닫습니다.
(function () {
  var button = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!button || !nav) return;

  button.addEventListener('click', function () {
    var isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isOpen));
    button.textContent = button.getAttribute(isOpen ? 'data-open' : 'data-close') || (isOpen ? 'Menu' : 'Close');
    nav.classList.toggle('is-open', !isOpen);
  });
})();
