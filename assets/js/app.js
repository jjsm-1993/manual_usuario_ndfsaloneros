
(function(){
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  // Active nav highlighting on scroll
  const sections = $$('section[data-nav]');
  const navLinks = $$('.nav a[data-target]');

  const setActive = (id) => {
    navLinks.forEach(a => a.classList.toggle('active', a.dataset.target === id));
  };

  const onScroll = () => {
    const y = window.scrollY + 120;
    let current = sections[0]?.id;
    for (const s of sections){
      if (s.offsetTop <= y) current = s.id;
    }
    if (current) setActive(current);
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('load', onScroll);

  // Smooth scroll
  navLinks.forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const id = a.dataset.target;
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({behavior:'smooth', block:'start'});
      history.replaceState(null, '', '#' + id);
    });
  });

  // Simple search: filter cards by text
  const input = $('#search');
  const cards = $$('section .card');
  const normalize = (t) => (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

  function applySearch(){
    const q = normalize(input.value.trim());
    cards.forEach(c => {
      const txt = normalize(c.innerText);
      c.style.display = q === '' || txt.includes(q) ? '' : 'none';
    });
  }
  if (input){
    input.addEventListener('input', applySearch);
  }
})();
