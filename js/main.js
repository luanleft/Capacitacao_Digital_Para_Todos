(() => {
  'use strict';
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => Array.from(el.querySelectorAll(q));
  const root = document.documentElement;
  const get = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };
  const save = (key, val) => {
    try {
      localStorage.setItem(key, val);
    } catch {
      /* Continua funcionando sem armazenamento. */
    }
  };
  const announce = (message) => {
    $('#status').textContent = message;
  };
  const fold = (t) =>
    t
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  const views = $$('[data-view]');
  const lessons = $$('.lesson');
  const menu = $('#menu');
  const open = $('#openmenu');
  const home = $('#topo');
  const guideTitle = document.title;
  const theme = $('#toggleTheme');
  const sizes = [93.75, 100, 112.5, 125, 137.5];
  let level = Math.max(0, sizes.indexOf(Number(get('cd_size'))));
  if (!sizes.includes(Number(get('cd_size')))) level = 1;
  function font(n) {
    level = Math.max(0, Math.min(sizes.length - 1, n));
    root.style.setProperty('--scale', sizes[level] + '%');
    root.classList.toggle('large', level > 1);
    $('#smaller').disabled = level === 0;
    $('#larger').disabled = level === sizes.length - 1;
    if (n !== undefined) save('cd_size', sizes[level]);
    announce('Tamanho do texto em ' + sizes[level] + '%');
  }
  function setTheme(isDark) {
    root.classList.toggle('dark', isDark);
    theme.title = isDark ? 'Ativar tema claro' : 'Ativar tema escuro';
    theme.setAttribute('aria-label', theme.title);
  }
  $('#larger').onclick = () => font(level + 1);
  $('#smaller').onclick = () => font(level - 1);
  theme.onclick = () => {
    const night = !root.classList.contains('dark');
    setTheme(night);
    save('cd_theme', night ? 'dark' : 'light');
  };
  setTheme(get('cd_theme') === 'dark');
  font(level);
  const toggleMenu = (visible) => {
    open.setAttribute('aria-expanded', String(visible));
    menu.classList.toggle('open', visible);
  };
  open.onclick = () => {
    const visible = !menu.classList.contains('open');
    toggleMenu(visible);
    if (visible) $('a', menu).focus({ preventScroll: true });
  };
  menu.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !menu.contains(e.relatedTarget) && !open.contains(e.relatedTarget))
      toggleMenu(false);
  });
  document.addEventListener('click', (e) => {
    if (!open.contains(e.target)) toggleMenu(false);
    if (!e.target.closest('.finder')) hideResults();
  });
  const picked = new Set(
    (get('cd_complete') || '').split(',').filter((id) => lessons.some((a) => a.id === id)),
  );
  function progress() {
    $('progress').value = picked.size;
    $('#progressText').textContent = picked.size + ' de ' + lessons.length + ' temas concluídos';
    lessons.forEach((a) => {
      const marked = picked.has(a.id),
        card = $('#card-' + a.id);
      $('.go', card).hidden = marked;
      $('.done', card).hidden = !marked;
      $('.mark', a).setAttribute('aria-pressed', String(marked));
      $('.mark span', a).textContent = marked ? 'Concluído · Desmarcar' : 'Marcar como concluído';
    });
  }
  lessons.forEach((a) => {
    $('.mark', a).onclick = () => {
      if (picked.has(a.id)) picked.delete(a.id);
      else picked.add(a.id);
      save('cd_complete', [...picked].join(','));
      progress();
      announce($('#progressText').textContent);
    };
    const quiz = $('.quiz', a);
    const answers = $$('.choice', quiz);
    const reply = $('.reply', quiz);
    answers.forEach((btn, i) =>
      btn.addEventListener('click', () => {
        const correct = Number(quiz.dataset.answer) === i;
        for (const item of answers) {
          item.setAttribute('aria-pressed', String(item === btn));
          item.classList.toggle('correct', item === btn && correct);
        }
        reply.textContent = (correct ? 'Isso mesmo! ' : 'Tente de novo. ') + reply.dataset.reason;
      }),
    );
  });
  progress();

  // A busca usa o próprio conteúdo das lições, inclusive as palavras do glossário.
  const term = $('#term'),
    status = $('#termStatus'),
    words = $$('dl>div');
  function filterTerms() {
    let count = 0;
    for (const entry of words) {
      entry.hidden = !fold(entry.textContent).includes(fold(term.value));
      if (!entry.hidden) count++;
    }
    status.textContent = term.value.trim()
      ? count
        ? count + (count === 1 ? ' termo encontrado.' : ' termos encontrados.')
        : 'Nenhum termo encontrado. Tente outra palavra.'
      : '';
  }
  term.addEventListener('input', filterTerms);
  const input = $('#searchInput'),
    matches = $('#matches'),
    results = $('#found');
  const aliases = {
    email: 'email e mail gmail curriculo anexo',
    whatsapp: 'zap whats whatsapp enviar documento',
    pix: 'pagamento fraude golpe dinheiro banco pix',
    senhas: 'gerador senha seguranca senhas fortes duas etapas',
    carteira: 'govbr gov br carteira de trabalho digital',
    wifi: 'wifi wi fi internet',
    downloads: 'download pdf baixar baixados arquivos',
    google: 'pesquisar pesquisa google curso',
    acesso: 'govbr gov br recuperar acesso esqueci senha',
    privacidade: 'privacidade seguranca bloqueio celular permissoes',
  };
  const index = $$('[data-search]').map((e) => {
    const article = e.closest('article');
    const title = e.dataset.search;
    const category = $('h1', article).textContent.trim();
    return {
      id: e.id,
      title,
      category,
      top: fold(title + ' ' + (aliases[e.id] || '')),
      text: fold(
        [category, title, aliases[e.id] || '', ...$$('li,p,dd', e).map((x) => x.textContent)].join(' '),
      ),
      gloss: article.id === 'glossario',
    };
  });
  function hideResults() {
    matches.hidden = true;
  }
  const stop = new Set([
    'a',
    'e',
    'as',
    'o',
    'os',
    'no',
    'na',
    'um',
    'uma',
    'para',
    'por',
    'do',
    'da',
    'de',
    'dos',
    'das',
    'como',
    'eu',
    'meu',
    'minha',
    'que',
    'onde',
    'ao',
    'com',
    'fazer',
    'posso',
    'quero',
    'usar',
  ]);
  function doSearch() {
    const q = fold(input.value);
    let tokens = q.split(' ').filter((w) => w && !stop.has(w));
    if (!tokens.length && q) tokens = [q];
    const hits = index
      .filter((it) => tokens.every((t) => it.text.includes(t)))
      .map((it) => ({
        ...it,
        score:
          (it.top.includes(q) ? 6 : 0) +
          tokens.filter((t) => it.top.includes(t)).length * 3 -
          (it.gloss ? 1 : 0),
      }))
      .sort((a, b) => b.score - a.score);
    results.replaceChildren();
    $('#total').textContent = q
      ? hits.length === 1
        ? '1 resultado'
        : hits.length + ' resultados'
      : 'Escolha uma tarefa';
    if (!hits.length) {
      const info = document.createElement('p');
      info.textContent = 'Tente uma palavra como “senha”, “Pix” ou “arquivos”.';
      results.append(info);
    }
    for (const item of q ? hits : hits.slice(0, 6)) {
      const link = document.createElement('a'),
        sub = document.createElement('small');
      link.href = '#' + item.id;
      link.textContent = item.title;
      sub.textContent = item.category;
      link.append(sub);
      results.append(link);
    }
    matches.hidden = false;
    results.scrollTop = 0;
  }
  input.oninput = () => (input.value.trim() ? doSearch() : hideResults());
  input.onfocus = () => {
    if (input.value.trim()) doSearch();
  };
  $('#guideSearch').onsubmit = (e) => {
    e.preventDefault();
    doSearch();
    if ($('#found a')) $('#found a').focus({ preventScroll: true });
  };
  $('#hideResults').onclick = () => {
    input.focus();
    hideResults();
  };
  $('.finder').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (matches.hidden) doSearch();
      const arr = [input, ...$$('#found a')];
      const k = arr.indexOf(document.activeElement);
      arr[(k + arr.length + (e.key === 'ArrowDown' ? 1 : -1)) % arr.length].focus();
    }
  });
  $('.finder').addEventListener('focusout', (e) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) hideResults();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!matches.hidden) {
      e.preventDefault();
      input.focus();
      hideResults();
    }
    if (menu.classList.contains('open')) {
      toggleMenu(false);
      open.focus();
    }
  });
  const zoom = $('#imageView');
  if (typeof zoom.showModal === 'function') {
    $$('.zoom').forEach(
      (a) =>
        (a.onclick = (e) => {
          e.preventDefault();
          const img = $('img', zoom);
          img.src = a.href;
          img.alt = $('img', a).alt;
          zoom.showModal();
        }),
    );
    $('#closeImage').onclick = () => zoom.close();
    zoom.onclick = (e) => {
      if (e.target === zoom) zoom.close();
    };
  }
  let current = home;
  function track() {
    $('#backToTop').hidden = window.scrollY < 410;
    let part = '#introducao';
    if (current === home)
      part = $('#temas').getBoundingClientRect().top < $('.bar').offsetHeight + 60 ? '#temas' : '#topo';
    else if (current.id === 'glossario') part = '#glossario';
    else if (current.classList.contains('lesson')) part = '#temas';
    for (const link of $$('a', menu)) {
      if (part === link.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  function show(first = false) {
    toggleMenu(false);
    hideResults();
    let id = location.hash.slice(1);
    const node = document.getElementById(id);
    current = node?.closest('[data-view]') || home;
    views.forEach((v) => (v.hidden = v !== current));
    if (current.id === 'glossario') {
      term.value = '';
      filterTerms();
    }
    const title = $('h1', current);
    document.title = current === home ? guideTitle : title.textContent + ' | ' + guideTitle;
    const spot = node && node !== current && node.closest('[data-view]') ? node : null;
    const focal = spot?.id === 'temas' ? $('#temastitulo') : spot || title;
    if (!first || id) focal?.focus({ preventScroll: true });
    if (spot) spot.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
    track();
  }
  window.addEventListener('hashchange', () => show());
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (link.hash === '#conteudo') {
      e.preventDefault();
      $('#conteudo').focus();
      return;
    }
    if (link.hash === location.hash) {
      e.preventDefault();
      show();
    }
  });
  window.addEventListener('scroll', track, { passive: true });
  $('#backToTop').onclick = () => {
    $('h1', current).focus({ preventScroll: true });
    window.scrollTo(0, 0);
  };
  const print = (all) => {
    root.classList.toggle('all', all);
    $$('main img[loading]').forEach((i) => (i.loading = 'eager'));
    window.print();
  };
  $$('.print').forEach((b) => (b.onclick = () => print(false)));
  $('#printAll').onclick = () => print(true);
  window.addEventListener('beforeprint', () => {
    if (current === home) root.classList.add('all');
    $$('main img[loading]').forEach((i) => (i.loading = 'eager'));
  });
  window.addEventListener('afterprint', () => root.classList.remove('all'));
  root.classList.add('js');
  show(true);
})();
