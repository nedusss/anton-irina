(() => {
  const mobile = window.matchMedia('(max-width: 639px)');
  document.addEventListener('click', (event) => {
    if (!mobile.matches || !event.target.closest('.img-border')) return;
    const source = document.querySelector('#rec1567724131 [data-elem-id="1646238931669"] .tn-atom');
    if (!source || document.querySelector('.cover-opening-image')) return;
    const background = getComputedStyle(source).backgroundImage;
    if (!background || background === 'none') return;

    const opening = document.createElement('div');
    opening.className = 'cover-opening-image';
    opening.setAttribute('aria-hidden', 'true');
    opening.style.backgroundImage = background;
    document.body.appendChild(opening);
    requestAnimationFrame(() => requestAnimationFrame(() => opening.classList.add('cover-opening-image--open')));
    window.setTimeout(() => opening.classList.add('cover-opening-image--fade'), 1450);
    window.setTimeout(() => opening.remove(), 1900);
  }, true);
})();
