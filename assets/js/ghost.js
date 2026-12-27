// Ghost-face easter egg: click any gallery image to pop up a big ghost face.
(() => {
  const FACES = ['👻', '😜', '🤪', '😝', '😈'];
  let modal = null;
  let faceEl = null;

  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'ghost-modal';
    modal.hidden = true;
    modal.innerHTML =
      '<div class="ghost-card" role="dialog" aria-modal="true" aria-label="Boo! Happy weekend!">' +
      '<div class="ghost-face" aria-hidden="true">👻</div>' +
      '<p class="ghost-text">Boo! Happy Weekend!</p>' +
      '<p class="ghost-hint">Click anywhere or press Esc to close</p>' +
      '</div>';
    document.body.appendChild(modal);
    faceEl = modal.querySelector('.ghost-face');
    modal.addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
    return modal;
  }

  function open() {
    ensureModal();
    faceEl.textContent = FACES[Math.floor(Math.random() * FACES.length)];
    modal.hidden = false;
    // restart the pop animation even on rapid clicks
    modal.classList.remove('is-open');
    void modal.offsetWidth;
    requestAnimationFrame(() => modal.classList.add('is-open'));
  }

  function close() {
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    setTimeout(() => {
      modal.hidden = true;
    }, 200);
  }

  document.addEventListener('click', (e) => {
    const img = e.target.closest && e.target.closest('.gallery img');
    if (!img) return;
    open();
  });
})();
