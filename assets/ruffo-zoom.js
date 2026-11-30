// Ruffo: on desktop, clicking an image in the product zoom modal zooms in/out
// instead of closing the modal. Moving the mouse while zoomed pans the image.
(() => {
  const desktop = window.matchMedia('(min-width: 750px)');
  const SELECTOR = '.dialog-zoomed-gallery .product-media-container--zoomable';

  const setOrigin = (item, event) => {
    const rect = item.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    item.style.setProperty('--ruffo-zoom-origin', `${x}% ${y}%`);
  };

  window.addEventListener(
    'click',
    (event) => {
      if (!desktop.matches) return;
      const item = event.target instanceof Element ? event.target.closest(SELECTOR) : null;
      if (!item) return;
      event.stopPropagation();
      event.preventDefault();
      setOrigin(item, event);
      item.classList.toggle('ruffo-zoomed');
    },
    true
  );

  window.addEventListener('pointermove', (event) => {
    if (!desktop.matches) return;
    const item = event.target instanceof Element ? event.target.closest(`${SELECTOR}.ruffo-zoomed`) : null;
    if (item) setOrigin(item, event);
  });

  // Reset zoom when the modal closes
  document.addEventListener(
    'close',
    (event) => {
      if (event.target instanceof Element && event.target.matches('.dialog-zoomed-gallery__dialog')) {
        event.target.querySelectorAll('.ruffo-zoomed').forEach((el) => el.classList.remove('ruffo-zoomed'));
      }
    },
    true
  );
})();
