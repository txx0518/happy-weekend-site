// Homepage wish click-popup: click a wish line to show a themed image.
(() => {
  const RULES = [
    [/^(thanks!|thanks,|thank you so much|will do)/i, 'reply'],
    [/fall|autumn|sweater/i, 'fall'],
    [/friday/i, 'friday'],
    [/sunday/i, 'sunday'],
    [/bless/i, 'blessing'],
    [/family|\bmom\b|\bdad\b|\bparent|\bsibling|\bsister|\bbrother|\bbro\b/i, 'family'],
    [/friend/i, 'friends'],
    [/team|boss|coworker|colleague|email|office|desk|hard work|great job/i, 'work'],
    [/morning/i, 'morning'],
    [/food|coffee|snack|breakfast|pancake|meal|\beat\b|drink/i, 'food'],
    [/relax|rest|slow|peace|calm|quiet|break|feet up|breathe|cozy|gentle/i, 'relax'],
    [/weekend/i, 'weekend'],
  ];

  const ALT = {
    relax: 'Time to relax — a cozy sofa',
    food: 'Good food and good company',
    friends: 'Good friends and good times',
    family: 'Family weekend',
    work: 'Enjoy your time off',
    morning: 'Good morning, happy weekend',
    friday: 'Happy Friday',
    sunday: 'Happy Sunday',
    fall: 'Happy fall weekend',
    blessing: 'Blessings for a happy weekend',
    reply: 'Thanks, you too',
    weekend: 'Happy Weekend',
  };

  function themeFor(text) {
    for (const [re, t] of RULES) if (re.test(text)) return t;
    return 'weekend';
  }

  let modal = null;
  let imgEl = null;
  let textEl = null;

  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'wish-modal';
    modal.hidden = true;
    modal.innerHTML =
      '<figure class="wish-card">' +
      '<img class="wish-img" src="" alt="">' +
      '<figcaption>' +
      '<p class="wish-quote"></p>' +
      '<p class="wish-hint">Click anywhere or press Esc to close</p>' +
      '</figcaption>' +
      '</figure>';
    document.body.appendChild(modal);
    imgEl = modal.querySelector('.wish-img');
    textEl = modal.querySelector('.wish-quote');
    modal.addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
    return modal;
  }

  function open(li) {
    ensureModal();
    const text = li.textContent.replace(/\s+/g, ' ').trim();
    const theme = themeFor(text);
    imgEl.src = 'assets/img/wish/' + theme + '.svg';
    imgEl.alt = ALT[theme] || 'Happy weekend';
    textEl.textContent = text;
    modal.hidden = false;
    modal.classList.remove('is-open');
    void modal.offsetWidth;
    modal.classList.add('is-open');
  }

  function close() {
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    setTimeout(() => {
      modal.hidden = true;
    }, 180);
  }

  if (document.body) document.body.classList.add('has-wish-pop');

  document.addEventListener('click', (e) => {
    const li = e.target.closest && e.target.closest('ul.wishes li');
    if (!li) return;
    open(li);
  });
})();
