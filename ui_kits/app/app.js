// iLeads App · interacciones
(function () {
  const root = document.documentElement;

  // Probe: si las animaciones CSS no avanzan (iframes de captura/export),
  // desactiva la animación de entrada para que el contenido nunca quede oculto.
  (function probe() {
    const p = document.createElement('div');
    p.style.cssText = 'position:fixed;left:-9999px;width:4px;height:4px;opacity:0.01;transition:opacity .2s linear;pointer-events:none;';
    document.body.appendChild(p);
    requestAnimationFrame(() => { p.style.opacity = '1'; });
    setTimeout(() => {
      if (parseFloat(getComputedStyle(p).opacity) < 0.4) root.classList.add('no-anim-env');
      p.remove();
    }, 130);
  })();


  // ---- Tema (light/dark) con persistencia ----
  const THEME_KEY = 'ileads-app-theme';
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'dark' || saved === 'light') root.setAttribute('data-theme', saved);
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
  });

  // ---- Navegación entre pantallas ----
  const NAV_KEY = 'ileads-app-screen';
  const items = Array.from(document.querySelectorAll('.sb-item[data-nav]'));
  function go(name) {
    const target = document.getElementById('screen-' + name);
    if (!target) return;
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    target.classList.add('active');
    items.forEach((b) => b.classList.toggle('active', b.dataset.nav === name));
    document.querySelector('.main').scrollTop = 0;
    localStorage.setItem(NAV_KEY, name);
    if (name === 'inicio') animateMeters();
  }
  document.addEventListener('click', (e) => {
    const nav = e.target.closest('[data-nav]');
    if (nav) { e.preventDefault(); go(nav.dataset.nav); }
  });
  const savedScreen = localStorage.getItem(NAV_KEY);
  if (savedScreen && document.getElementById('screen-' + savedScreen)) go(savedScreen);

  // ---- Switches ----
  document.addEventListener('click', (e) => {
    const sw = e.target.closest('.sw');
    if (!sw) return;
    const on = sw.getAttribute('aria-checked') === 'true';
    sw.setAttribute('aria-checked', String(!on));
    const day = sw.closest('.ag-day');
    if (day) day.classList.toggle('off', on);
  });

  // ---- Chips (filtros / categorías): exclusivos dentro de su grupo ----
  document.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    const group = chip.parentElement;
    group.querySelectorAll('.chip').forEach((c) => c.classList.remove('on'));
    chip.classList.add('on');
  });

  // ---- Tabs de Leads (Lista / Heatmap) ----
  document.querySelectorAll('[data-leadtab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-leadtab]').forEach((t) => t.classList.toggle('active', t === tab));
      const isLista = tab.dataset.leadtab === 'lista';
      document.getElementById('leads-lista').hidden = !isLista;
      document.getElementById('leads-heatmap').hidden = isLista;
    });
  });

  // ---- Meter animado (Inicio) ----
  function animateMeters() {
    document.querySelectorAll('.meter i[data-w]').forEach((el) => {
      el.style.width = '0';
      requestAnimationFrame(() => requestAnimationFrame(() => { el.style.width = el.dataset.w; }));
    });
  }
  animateMeters();

  // ---- Grupos colapsables del editor (con memoria; "Captar" queda fijo) ----
  var GROUPS_KEY = 'ileads-app-blockgroups';
  var collapsed = {};
  try { collapsed = JSON.parse(localStorage.getItem(GROUPS_KEY) || '{}'); } catch (e) { collapsed = {}; }
  function applyCollapsed() {
    document.querySelectorAll('.ed-group.toggle').forEach(function (h) {
      h.closest('.ed-gsection').classList.toggle('collapsed', !!collapsed[h.dataset.group]);
    });
  }
  applyCollapsed();
  document.querySelectorAll('.ed-group.toggle').forEach(function (h) {
    h.addEventListener('click', function () {
      var k = h.dataset.group;
      collapsed[k] = !collapsed[k];
      h.closest('.ed-gsection').classList.toggle('collapsed', collapsed[k]);
      localStorage.setItem(GROUPS_KEY, JSON.stringify(collapsed));
    });
  });

  // ---- Tooltip de "cuándo usar" (ⓘ en bloques de captura) ----
  var edTip = document.createElement('div');
  edTip.className = 'ed-tip';
  edTip.hidden = true;
  document.body.appendChild(edTip);
  document.addEventListener('mouseover', function (e) {
    var t = e.target.closest('.ed-info');
    if (!t) return;
    edTip.textContent = t.dataset.note || '';
    edTip.hidden = false;
    var r = t.getBoundingClientRect();
    var left = Math.min(r.right + 10, window.innerWidth - edTip.offsetWidth - 12);
    var top = Math.max(8, Math.min(r.top - 4, window.innerHeight - edTip.offsetHeight - 8));
    edTip.style.left = left + 'px';
    edTip.style.top = top + 'px';
  });
  document.addEventListener('mouseout', function (e) {
    if (e.target.closest('.ed-info')) edTip.hidden = true;
  });

  // ---- Búsqueda de bloques (editor) ----
  var blockSearch = document.getElementById('block-search');
  if (blockSearch) {
    blockSearch.addEventListener('input', function () {
      var q = blockSearch.value.trim().toLowerCase();
      var searching = q.length > 0;
      var anyVisible = false;
      document.querySelectorAll('.ed-gsection').forEach(function (sec) {
        // al buscar, expande todo temporalmente para no esconder coincidencias
        if (searching) sec.classList.remove('collapsed');
        var visibleInSec = 0;
        sec.querySelectorAll('.ed-block').forEach(function (b) {
          var hay = (b.dataset.name || b.textContent).toLowerCase();
          var show = !q || hay.indexOf(q) !== -1;
          b.hidden = !show;
          if (show) visibleInSec++;
        });
        sec.hidden = visibleInSec === 0;
        if (visibleInSec) anyVisible = true;
      });
      if (!searching) applyCollapsed(); // restaura el estado guardado al limpiar
      var empty = document.getElementById('block-search-empty');
      if (empty) empty.hidden = anyVisible;
    });
  }
})();
