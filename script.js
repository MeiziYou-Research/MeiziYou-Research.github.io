(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const closeMenu = () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
    menu.querySelector('span').textContent='+';
  };
  menu.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',String(opened));
    menu.querySelector('span').textContent = opened ? '-' : '+';
  });
  links.forEach(link => link.addEventListener('click',closeMenu));
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) links.forEach(l=>l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
      }
    },{rootMargin:'-16% 0px -73% 0px',threshold:0});
    document.querySelectorAll('main>section[id]').forEach(s=>obs.observe(s));
  }
  const dialog = document.querySelector('#figure-modal');
  const image = dialog.querySelector('#figure-image');
  const prevButton = dialog.querySelector('.figure-gallery-prev');
  const nextButton = dialog.querySelector('.figure-gallery-next');
  const galleryStatus = dialog.querySelector('.figure-gallery-status');
  const figures = {
 'IACP2025':['assets/iacp_award_2025.png','2025 Urban Digital Transformation and Healthy City Award — Meizi You.'],
 'NET2025':['assets/net_research_excellence_2025.png','2025 N.E.T. Research Excellence Award — Meizi You.'],
    '1':['assets/heat_series_1.webp','Heat Perception Series I framework, supplied by Meizi You.'],
    '2':['assets/heat_series_2.webp','Heat Perception Series II attention–emotion framework, supplied by Meizi You.'],
    'HP':['assets/heat_perception_full.webp','Heat Perception Series I, complete Figure 1. Supplied by Meizi You.'],
    'NT':['assets/newtown_shanghai_heat_figure3.jpg','Figure 3 of You, Huang & Guan (2023), Sustainable Cities and Society.'],
    'POSTER2023':['assets/best_poster_2023_full.jpg','Meizi You with the Best Poster Award trophy and her research poster at the 2023 NYU Shanghai Research Assembly.']
  };
  const chinaCallPages = [
    ['assets/china_youth_call_to_action_cover.png', 'China Youth Call to Action 2025, original cover (page 1).'],
    ['assets/china_youth_call_to_action_credits.png', 'China Youth Call to Action 2025, page 2, including Meizi You among the four credited co-drafters.']
  ];
  let galleryPage = -1;
  const showPage = page => {
    galleryPage = Math.max(0, Math.min(chinaCallPages.length - 1, page));
    const [src, alt] = chinaCallPages[galleryPage];
    image.src = src;
    image.alt = alt;
    prevButton.hidden = galleryPage === 0;
    nextButton.hidden = galleryPage === chinaCallPages.length - 1;
    galleryStatus.textContent = `Page ${galleryPage + 1} of ${chinaCallPages.length}`;
  };
  const openImage = key => {
    dialog.dataset.activeFigure = key;
    if(key === 'CTA_COVER' || key === 'CTA_CREDITS') {
      showPage(key === 'CTA_COVER' ? 0 : 1);
    } else {
      galleryPage = -1;
      prevButton.hidden = true;
      nextButton.hidden = true;
      galleryStatus.textContent = '';
      const [src, alt] = figures[key];
      if(!src) return;
      image.src = src;
      image.alt = alt;
    }
    dialog.showModal();
  };
  document.querySelectorAll('.figure-launch').forEach(button => button.addEventListener('click', () => openImage(button.dataset.figure)));
  prevButton.addEventListener('click', () => { if(galleryPage > 0) showPage(galleryPage - 1); });
  nextButton.addEventListener('click', () => { if(galleryPage >= 0 && galleryPage < chinaCallPages.length - 1) showPage(galleryPage + 1); });
  dialog.querySelector('.modal-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if(e.target === dialog) dialog.close(); });
  document.addEventListener('keydown', e => {
    if(!dialog.open || galleryPage < 0) return;
    if(e.key === 'ArrowRight' && galleryPage < chinaCallPages.length - 1) { e.preventDefault(); showPage(galleryPage + 1); }
    if(e.key === 'ArrowLeft' && galleryPage > 0) { e.preventDefault(); showPage(galleryPage - 1); }
  });
  let touchX = null;
  dialog.querySelector('.figure-modal-content').addEventListener('touchstart', e => { if(galleryPage >= 0 && e.touches.length === 1) touchX = e.touches[0].clientX; }, {passive:true});
  dialog.querySelector('.figure-modal-content').addEventListener('touchend', e => {
    if(galleryPage < 0 || touchX === null || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if(dx < -45 && galleryPage < chinaCallPages.length - 1) showPage(galleryPage + 1);
    if(dx > 45 && galleryPage > 0) showPage(galleryPage - 1);
  }, {passive:true});
  document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',()=>{
    const target = document.querySelector(link.getAttribute('href'));
    if(target?.tagName==='DETAILS')target.open=true;
  }));
})();


/* Cat Oracle: cat casts a small spell, then the shuffled blessing card is revealed. */
(() => {
  const dialog = document.querySelector('#cat-oracle-dialog');
  const trigger = document.querySelector('.cat-oracle-trigger');
  if (!dialog || !trigger) return;
  const card = dialog.querySelector('#cat-oracle-card');
  const keyword = dialog.querySelector('#cat-oracle-keyword');
  const message = dialog.querySelector('#cat-oracle-message');
  const description = dialog.querySelector('#cat-oracle-description');
  const back = dialog.querySelector('.cat-oracle-card-back');
  const front = dialog.querySelector('.cat-oracle-card-front');
  const redraw = dialog.querySelector('.cat-oracle-redraw');
  const thanks = dialog.querySelector('.cat-oracle-thanks');
  let returnTimer;
  const wishes = [
    ['A little joy', 'May something lovely find you today.'],
    ['Good company', 'May kind people cross your path.'],
    ['Quiet confidence', 'You have every reason to believe in your next step.'],
    ['A fresh idea', 'May a new idea make you smile today.'],
    ['Gentle luck', 'May good things arrive in their own time.'],
    ['Small wonders', 'May an ordinary moment surprise you beautifully.'],
    ['Bright moments', 'There is something worth smiling about today.'],
    ['Steady progress', 'Every small step is still a step forward.'],
    ['A good beginning', 'May the next chapter begin with kindness.'],
    ['Clarity', 'May the right words come to you when you need them.'],
    ['Warmth', 'May you feel welcomed wherever you go.'],
    ['Room to bloom', 'Like a hydrangea, you can bloom in your own season.'],
    ['Courage', 'May you feel brave enough to try something new.'],
    ['Peace of mind', 'May a quiet moment bring a clear mind.'],
    ['A happy surprise', 'May a little good news brighten your week.'],
    ['New horizons', 'May curiosity lead you somewhere wonderful.'],
    ['Soft sunshine', 'May today hold warmth in all the right ways.'],
    ['Lovely connections', 'May your ideas find the people who understand them.'],
    ['A kind reminder', 'Your presence adds something good to this world.'],
    ['More possibilities', 'May you find an open door where you least expect it.'],
    ['A hopeful thought', 'May the days ahead bring reasons to feel hopeful.'],
    ['Tender joy', 'May you remember how much beauty lives in small things.'],
    ['Calm energy', 'May you move through today with a lighter heart.'],
    ['Good things growing', 'Something wonderful can begin very quietly.']
  ];
  let queue = [];
  let lastDrawn = -1;
  let castTimer = 0;
  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const randomInt = max => {
    if (max <= 1) return 0;
    if (window.crypto?.getRandomValues) {
      const n = new Uint32Array(1);
      window.crypto.getRandomValues(n);
      return n[0] % max;
    }
    return Math.floor(Math.random() * max);
  };
  const refill = () => {
    queue = Array.from({length:wishes.length},(_,i)=>i);
    for(let i=queue.length-1;i>0;i--) {
      const j=randomInt(i+1);
      [queue[i],queue[j]]=[queue[j],queue[i]];
    }
    if(queue.length>1 && queue[queue.length-1]===lastDrawn) {
      [queue[0],queue[queue.length-1]]=[queue[queue.length-1],queue[0]];
    }
  };
  const reveal = () => {
    if (!dialog.open) return;
    if (!queue.length) refill();
    const index = queue.pop();
    lastDrawn = index;
    keyword.textContent = wishes[index][0];
    message.textContent = wishes[index][1];
    description.textContent = 'A little blessing, just for you.';
    back.setAttribute('aria-hidden','true');
    front.setAttribute('aria-hidden','false');
    dialog.dataset.phase = 'revealed';
    card.classList.add('is-revealed');
    redraw.disabled = false;
    redraw.textContent = 'Draw another wish';
    thanks.disabled = false;
  };
  const beginCast = () => {
    clearTimeout(castTimer);
    card.classList.remove('is-revealed');
    dialog.dataset.phase = 'waiting';
    /* Reflow allows the floating wand to repeat its independent rotation. */
    void dialog.offsetWidth;
    dialog.dataset.phase = 'casting';
    description.textContent = 'The cat is casting a little spell for you…';
    back.setAttribute('aria-hidden','false');
    front.setAttribute('aria-hidden','true');
    redraw.disabled = true;
    thanks.disabled = true;
    redraw.textContent = 'Making a little magic…';
    castTimer = window.setTimeout(reveal, prefersReducedMotion() ? 0 : 1900);
  };
  trigger.addEventListener('click', () => {
    clearTimeout(returnTimer);
    if (!dialog.open) dialog.showModal();
    trigger.style.visibility = 'hidden';
    beginCast();
  });
  redraw.addEventListener('click',beginCast);
  thanks.addEventListener('click',()=>{
    dialog.close();
    returnTimer = window.setTimeout(()=>{
      if(dialog.open) return;
      dialog.showModal();
      trigger.style.visibility = 'hidden';
      dialog.dataset.phase = 'revealed';
      thanks.focus();
    },3000);
  });
  dialog.querySelector('.cat-oracle-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  dialog.addEventListener('close',()=>{
    clearTimeout(castTimer);
    dialog.dataset.phase = 'waiting';
    trigger.style.visibility = '';
    trigger.focus({preventScroll:true});
  });
})();




