const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const jsSource = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');
const htmlSource = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

class MockElement {
  constructor({ id = '', category = '', value = '', textContent = '', hidden = false } = {}) {
    this.id = id;
    this.dataset = {};
    if (category) this.dataset.projectCategory = category;
    this.value = value;
    this.textContent = textContent;
    this.hidden = hidden;
    this.attributes = {};
    this.listeners = {};
  }

  addEventListener(name, callback) {
    this.listeners[name] = callback;
  }

  setAttribute(name, value) {
    this.attributes[name] = String(value);
  }

  getAttribute(name) {
    return this.attributes[name] ?? null;
  }
}

function createApp(initialUrl = 'https://zinder-digital-27.vercel.app/') {
  const projectControls = new MockElement({ id: 'project-controls', hidden: true });
  const projectSearch = new MockElement({ id: 'project-search' });
  const projectReset = new MockElement({ id: 'project-reset' });
  const resultCount = new MockElement({ id: 'project-result-count' });
  resultCount.setAttribute('aria-live', 'polite');
  const filterGroup = new MockElement({ id: 'project-filters', hidden: true });
  const filterButtons = ['all', 'application', 'concept'].map(category => {
    const button = new MockElement({ id: `filter-${category}` });
    button.dataset.projectFilter = category;
    button.setAttribute('aria-pressed', String(category === 'all'));
    return button;
  });
  const projectCards = [
    new MockElement({
      id: 'atelierpro',
      category: 'application',
      textContent: "Application en cours de développement AtelierPro Application mobile de gestion d'atelier destinée aux artisans. Elle permet de gérer les clients, les commandes, les paiements, les reçus et le suivi des activités de l'atelier depuis un téléphone."
    }),
    new MockElement({
      id: 'boutique',
      category: 'concept',
      textContent: 'Concept de démonstration Boutique — Démo Zinder Mini-site pour une boutique avec produits, WhatsApp et carte Google Maps ; exemple de structure et de parcours utilisateur.'
    }),
    new MockElement({
      id: 'restaurant',
      category: 'concept',
      textContent: 'Concept de démonstration Restaurant — Démo Zinder Site pour un restaurant : menu, horaires, localisation et commande via WhatsApp.'
    }),
    new MockElement({
      id: 'formation',
      category: 'concept',
      textContent: 'Concept de démonstration Centre de formation — Démo Zinder Exemple de site pour un centre de formation avec programmes et prise de contact.'
    })
  ];
  const emptyState = new MockElement({ id: 'project-filter-empty', hidden: true });
  const elements = {
    'project-controls': projectControls,
    'project-search': projectSearch,
    'project-reset': projectReset,
    'project-result-count': resultCount,
    'project-filter-empty': emptyState
  };
  const windowListeners = {};
  const historyCalls = [];
  const historyEntries = [new URL(initialUrl).href];
  let historyIndex = 0;
  const location = { href: historyEntries[0] };
  const updateHistory = (method, url) => {
    const nextHref = new URL(url, location.href).href;
    historyCalls.push({ method, href: nextHref });
    if (method === 'pushState') {
      historyEntries.splice(historyIndex + 1);
      historyEntries.push(nextHref);
      historyIndex += 1;
    } else {
      historyEntries[historyIndex] = nextHref;
    }
    location.href = nextHref;
  };
  const window = {
    location,
    history: {
      pushState(_state, _title, url) { updateHistory('pushState', url); },
      replaceState(_state, _title, url) { updateHistory('replaceState', url); }
    },
    addEventListener(name, callback) { windowListeners[name] = callback; },
    matchMedia: () => ({ matches: false })
  };
  const document = {
    getElementById: id => elements[id] || null,
    querySelector: selector => selector === '.project-filters' ? filterGroup : null,
    querySelectorAll: selector => {
      if (selector === '[data-project-filter]') return filterButtons;
      if (selector === '.demo-card[data-project-category]') return projectCards;
      if (selector === '[data-wa]' || selector === '.reveal' ||
          selector === '.rotate-word' || selector === '.faq-list details') return [];
      return [];
    }
  };
  const context = {
    document,
    window,
    URL,
    URLSearchParams,
    console: { error() {} },
    fetch: async () => { throw new Error('Tests must not make network requests.'); },
    setInterval() {},
    setTimeout() {},
    encodeURIComponent
  };

  vm.createContext(context);
  vm.runInContext(jsSource, context);

  const navigateHistory = offset => {
    const nextIndex = historyIndex + offset;
    if (nextIndex < 0 || nextIndex >= historyEntries.length) return;
    historyIndex = nextIndex;
    location.href = historyEntries[historyIndex];
    windowListeners.popstate();
  };

  return {
    emptyState,
    filterButtons,
    filterGroup,
    historyCalls,
    historyEntries,
    historyIndex: () => historyIndex,
    goBack: () => navigateHistory(-1),
    goForward: () => navigateHistory(1),
    projectCards,
    projectControls,
    projectReset,
    projectSearch,
    resultCount,
    window,
    windowListeners
  };
}

function setSearch(app, value) {
  app.projectSearch.value = value;
  app.projectSearch.listeners.input();
}

function visibleCardIds(app) {
  return app.projectCards.filter(card => !card.hidden).map(card => card.id);
}

test('search finds a project by name', () => {
  const app = createApp();
  setSearch(app, 'AtelierPro');
  assert.deepEqual(visibleCardIds(app), ['atelierpro']);
});

test('search finds a project by description and existing keywords', () => {
  const app = createApp();
  setSearch(app, 'paiements');
  assert.deepEqual(visibleCardIds(app), ['atelierpro']);
});

test('search is case-insensitive and trims surrounding whitespace', () => {
  const app = createApp();
  setSearch(app, '  aTeLiErPrO  ');
  assert.deepEqual(visibleCardIds(app), ['atelierpro']);
});

test('search ignores accents', () => {
  const app = createApp();
  setSearch(app, 'demonstration');
  assert.deepEqual(visibleCardIds(app), ['boutique', 'restaurant', 'formation']);
});

test('search and project category are combined as an intersection', () => {
  const app = createApp();
  setSearch(app, 'application');
  app.filterButtons[2].listeners.click();
  assert.deepEqual(visibleCardIds(app), []);
  assert.equal(app.emptyState.hidden, false);
  assert.equal(app.filterButtons[2].getAttribute('aria-pressed'), 'true');
});

test('changing category preserves the current search text', () => {
  const app = createApp();
  setSearch(app, 'concept');
  app.filterButtons[1].listeners.click();
  assert.equal(app.projectSearch.value, 'concept');
  assert.deepEqual(visibleCardIds(app), []);
  assert.equal(new URL(app.window.location.href).searchParams.get('q'), 'concept');
  assert.equal(new URL(app.window.location.href).searchParams.get('category'), 'application');
});

test('result counter updates for plural and singular matches', () => {
  const app = createApp();
  assert.equal(app.resultCount.textContent, '4 projets affichés');
  setSearch(app, 'atelierpro');
  assert.equal(app.resultCount.textContent, '1 projet affiché');
  assert.equal(app.resultCount.getAttribute('aria-live'), 'polite');
});

test('empty result state is announced and displayed when nothing matches', () => {
  const app = createApp();
  setSearch(app, 'aucun-projet-de-ce-nom');
  assert.equal(app.resultCount.textContent, 'Aucun projet trouvé');
  assert.equal(app.emptyState.hidden, false);
  assert.equal(app.projectCards.every(card => card.hidden), true);
});

test('URL filters are restored on initial page load', () => {
  const app = createApp('https://zinder-digital-27.vercel.app/?utm_source=lot08&q=DEMONSTRATION&category=concept#realisations');
  assert.equal(app.projectSearch.value, 'DEMONSTRATION');
  assert.equal(app.filterButtons[2].getAttribute('aria-pressed'), 'true');
  assert.deepEqual(visibleCardIds(app), ['boutique', 'restaurant', 'formation']);
  assert.equal(app.resultCount.textContent, '3 projets affichés');
});

test('search and category changes update URL parameters without reload', () => {
  const app = createApp();
  setSearch(app, '  atelier  ');
  let url = new URL(app.window.location.href);
  assert.equal(url.searchParams.get('q'), 'atelier');
  assert.equal(app.historyCalls.at(-1).method, 'replaceState');

  app.filterButtons[1].listeners.click();
  url = new URL(app.window.location.href);
  assert.equal(url.searchParams.get('q'), 'atelier');
  assert.equal(url.searchParams.get('category'), 'application');
  assert.equal(app.historyCalls.at(-1).method, 'pushState');
});

test('popstate restores the prior search and category from browser history', () => {
  const app = createApp();
  setSearch(app, 'atelier');
  app.filterButtons[2].listeners.click();
  assert.equal(app.historyIndex(), 1);
  assert.equal(app.filterButtons[2].getAttribute('aria-pressed'), 'true');

  app.goBack();

  assert.equal(app.projectSearch.value, 'atelier');
  assert.equal(app.filterButtons[0].getAttribute('aria-pressed'), 'true');
  assert.deepEqual(visibleCardIds(app), ['atelierpro']);

  app.goForward();
  assert.equal(app.filterButtons[2].getAttribute('aria-pressed'), 'true');
  assert.deepEqual(visibleCardIds(app), []);
});

test('reset clears the search and category, restores all cards and removes owned URL params', () => {
  const app = createApp('https://zinder-digital-27.vercel.app/?q=restaurant&category=concept&ref=mail#realisations');
  app.projectReset.listeners.click();
  const url = new URL(app.window.location.href);

  assert.equal(app.projectSearch.value, '');
  assert.equal(url.searchParams.has('q'), false);
  assert.equal(url.searchParams.has('category'), false);
  assert.equal(url.searchParams.get('ref'), 'mail');
  assert.equal(url.hash, '#realisations');
  assert.equal(app.filterButtons[0].getAttribute('aria-pressed'), 'true');
  assert.equal(app.resultCount.textContent, '4 projets affichés');
  assert.deepEqual(visibleCardIds(app), ['atelierpro', 'boutique', 'restaurant', 'formation']);
});

test('unknown category is ignored and removed from the URL without losing other state', () => {
  const app = createApp('https://zinder-digital-27.vercel.app/?q=atelier&category=unknown&ref=mail#projets');
  const url = new URL(app.window.location.href);

  assert.equal(app.filterButtons[0].getAttribute('aria-pressed'), 'true');
  assert.deepEqual(visibleCardIds(app), ['atelierpro']);
  assert.equal(url.searchParams.has('category'), false);
  assert.equal(url.searchParams.get('q'), 'atelier');
  assert.equal(url.searchParams.get('ref'), 'mail');
  assert.equal(url.hash, '#projets');
  assert.equal(app.historyCalls[0].method, 'replaceState');
});

test('URL updates preserve unrelated parameters and the page fragment', () => {
  const app = createApp('https://zinder-digital-27.vercel.app/?source=partage&page=2#realisations');
  setSearch(app, 'boutique');
  app.filterButtons[2].listeners.click();
  const url = new URL(app.window.location.href);

  assert.equal(url.searchParams.get('source'), 'partage');
  assert.equal(url.searchParams.get('page'), '2');
  assert.equal(url.searchParams.get('q'), 'boutique');
  assert.equal(url.searchParams.get('category'), 'concept');
  assert.equal(url.hash, '#realisations');
});

test('filtering never changes project names or descriptive copy', () => {
  const app = createApp();
  const originalContent = app.projectCards.map(card => card.textContent);

  setSearch(app, 'paiements');
  app.filterButtons[2].listeners.click();
  app.projectReset.listeners.click();

  assert.deepEqual(app.projectCards.map(card => card.textContent), originalContent);
});

test('controls are initially hidden and initialized with all project cards visible', () => {
  const app = createApp();
  assert.equal(app.projectControls.hidden, false);
  assert.equal(app.filterGroup.hidden, false);
  assert.equal(app.projectCards.every(card => !card.hidden), true);
  assert.match(htmlSource, /<label for="project-search">Rechercher un projet<\/label>/);
  assert.match(htmlSource, /class="project-controls" id="project-controls" hidden/);
  assert.match(htmlSource, /class="demo-card reveal" data-project-category="application"/);
  assert.doesNotMatch(htmlSource, /class="demo-card reveal" data-project-category="application" hidden/);
});
