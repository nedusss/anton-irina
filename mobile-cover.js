(() => {
  const mobile = window.matchMedia('(max-width: 639px)');
  document.addEventListener('click', (event) => {
    if (!mobile.matches || !event.target.closest('.img-border')) return;
    const source = document.querySelector('#rec1567724131 [data-elem-id="1646238931669"] .tn-atom');
    if (!source || document.querySelector('.cover-opening-image')) return;
    const bounds = source.getBoundingClientRect();
    const background = getComputedStyle(source).backgroundImage;
    if (!background || background === 'none' || bounds.width <= 0 || bounds.height <= 0) return;

    const opening = document.createElement('div');
    opening.className = 'cover-opening-image';
    opening.setAttribute('aria-hidden', 'true');
    opening.style.backgroundImage = background;
    opening.style.setProperty('--cover-start-left', `${bounds.left}px`);
    opening.style.setProperty('--cover-start-top', `${bounds.top}px`);
    opening.style.setProperty('--cover-start-width', `${bounds.width}px`);
    opening.style.setProperty('--cover-start-height', `${bounds.height}px`);
    document.body.appendChild(opening);
    requestAnimationFrame(() => requestAnimationFrame(() => opening.classList.add('cover-opening-image--open')));
    window.setTimeout(() => opening.classList.add('cover-opening-image--fade'), 1450);
    window.setTimeout(() => opening.remove(), 1900);
  }, true);
})();
