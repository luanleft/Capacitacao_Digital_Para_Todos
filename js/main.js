
(function () {
  const root = document.documentElement;
  const themeBtn = document.getElementById('toggleTheme');
  const backToTop = document.getElementById('backToTop');
  const searchInput = document.getElementById('searchInput');
  const navLinks = Array.from(document.querySelectorAll('nav a.chip'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

 
  const savedTheme = localStorage.getItem('cd_theme');
  if (savedTheme === 'light') root.classList.add('light');

  function toggleTheme() {
    root.classList.toggle('light');
    localStorage.setItem('cd_theme', root.classList.contains('light') ? 'light' : 'dark');
  }
  themeBtn?.addEventListener('click', toggleTheme);

  
  function onScroll() {
    if (window.scrollY > 400) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  
  const linkById = new Map(navLinks.map(a => [a.getAttribute('href')?.replace('#',''), a]));

  const observer = new IntersectionObserver((entries) => {
    
    const visible = entries
      .filter(e => e.isIntersecting)
      .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;
    const id = visible.target.id;

    navLinks.forEach(a => a.classList.remove('active'));
    const link = linkById.get(id);
    if (link) link.classList.add('active');
  }, { rootMargin: "-20% 0px -65% 0px", threshold: [0.15, 0.25, 0.35, 0.45, 0.55] });

  sections.forEach(sec => observer.observe(sec));

  function normalize(s) {
    return (s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function filterNavigation(q) {
    const query = normalize(q).trim();
    if (!query) {
      navLinks.forEach(a => (a.style.display = ''));
      return;
    }

    navLinks.forEach(a => {
      const id = a.getAttribute('href')?.replace('#','') || '';
      const sec = document.getElementById(id);
      const hay = normalize((a.textContent || '') + ' ' + (sec?.textContent || ''));
      a.style.display = hay.includes(query) ? '' : 'none';
    });
  }

  searchInput?.addEventListener('input', (e) => {
    filterNavigation(e.target.value);
  });

  onScroll();
})();
