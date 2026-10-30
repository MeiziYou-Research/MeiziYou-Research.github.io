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
  const caption = dialog.querySelector('#figure-caption');
  const figures = {
    '1':['assets/heat_series_1.webp','Heat Perception Series I framework, supplied by Meizi You.'],
    '2':['assets/heat_series_2.webp','Heat Perception Series II attention–emotion framework, supplied by Meizi You.'],
    'HP':['assets/heat_perception_full.webp','Heat Perception Series I, complete Figure 1. Supplied by Meizi You.'],
    'NT':['assets/newtown_shanghai_heat_figure3.jpg','Figure 3 of You, Huang & Guan (2023), Sustainable Cities and Society.']
  };
  document.querySelectorAll('.figure-launch').forEach(button=>button.addEventListener('click',()=>{
    const key = button.dataset.figure;
    const data = figures[key];
    dialog.dataset.activeFigure = key;
    image.onerror = null;
    image.src=data[0];image.alt=data[1];caption.textContent=data[1];dialog.showModal();
  }));
  dialog.querySelector('.modal-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',()=>{
    const target = document.querySelector(link.getAttribute('href'));
    if(target?.tagName==='DETAILS')target.open=true;
  }));
})();
