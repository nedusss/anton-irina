(() => {
  const mobile = window.matchMedia('(max-width: 639px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  window.openMobileInvitationCover = (revealCover) => {
    if (!mobile.matches || reducedMotion.matches || !Element.prototype.animate) return null;

    const record = document.getElementById('rec1567724131');
    const photo = record?.querySelector('[data-elem-id="1646238931669"] .tn-atom');
    const shading = record?.querySelector('[data-elem-id="1754218380105"] .tn-atom');
    if (!photo || !shading) return null;

    const start = photo.getBoundingClientRect();
    const style = getComputedStyle(photo);
    if (!start.width || !start.height || style.backgroundImage === 'none') return null;

    // Use the two layers already visible on the cover, in viewport coordinates.
    const opening = document.createElement('div');
    opening.className = 'cover-opening-image';
    opening.setAttribute('aria-hidden', 'true');
    opening.style.backgroundImage = `${getComputedStyle(shading).backgroundImage}, ${style.backgroundImage}`;
    opening.style.backgroundPosition = style.backgroundPosition;
    opening.style.border = style.border;
    const startBorder = style.borderWidth;

    record.classList.add('cover-opening-on-mobile');
    revealCover();
    const end = photo.getBoundingClientRect();
    document.body.append(opening);

    const frame = ({left, top, width, height}, borderWidth) => ({
      left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px`, borderWidth
    });
    const transition = opening.animate([frame(start, startBorder), frame(end, '0px')], {
      duration: 1600,
      easing: 'ease-in-out',
      fill: 'both'
    });
    const finish = () => {
      opening.remove();
      record.classList.remove('cover-opening-on-mobile');
    };
    return transition.finished.then(finish, finish);
  };
})();
