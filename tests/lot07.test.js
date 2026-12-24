const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const jsSource = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');
const htmlSource = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const cssSource = fs.readFileSync(path.join(root, 'assets/css/style.css'), 'utf8');

class MockClassList {
  constructor(...initial) {
    this.values = new Set(initial);
  }

  add(...names) {
    names.forEach(name => this.values.add(name));
  }

  remove(...names) {
    names.forEach(name => this.values.delete(name));
  }

  contains(name) {
    return this.values.has(name);
  }

  toggle(name, force) {
    const shouldAdd = force === undefined ? !this.contains(name) : force;
    if (shouldAdd) this.add(name);
    else this.remove(name);
    return shouldAdd;
  }
}

class MockElement {
  constructor(id = '', { classes = [], dataset = {}, hidden = false, open = false } = {}) {
    this.id = id;
    this.dataset = { ...dataset };
    this.hidden = hidden;
    this.open = open;
    this.value = '';
    this.textContent = '';
    this.attributes = {};
    this.listeners = {};
    this.classList = new MockClassList(...classes);
    this.focusCount = 0;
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

  focus() {
    this.focusCount += 1;
  }

  querySelector(selector) {
    if (selector === 'summary') return this.summary || null;
    if (selector === 'p') return this.answer || null;
    return null;
  }
}

function createFaqItem(index, open = false) {
  const details = new MockElement(`faq-${index}`, { open });
  details.summary = new MockElement(`faq-summary-${index}`);
  details.answer = new MockElement('');
  return details;
}

function createApp({ scrollY = 0, reducedMotion = false } = {}) {
  const burger = new MockElement('burger');
  const navAnchor = new MockElement('services-link');
  const navLinks = new MockElement('primary-navigation');
  navLinks.anchors = [navAnchor];
  navLinks.querySelectorAll = selector => selector === 'a' ? navLinks.anchors : [];

  const faqItems = [
    createFaqItem(1, true),
    createFaqItem(2),
    createFaqItem(3),
    createFaqItem(4)
  ];
  const projectControls = new MockElement('project-controls', { hidden: true });
  const projectSearch = new MockElement('project-search');
  const projectReset = new MockElement('project-reset');
  const projectResultCount = new MockElement('project-result-count');
  const filterGroup = new MockElement('project-filters', { hidden: true });
  const filterButtons = [
    new MockElement('filter-all', { dataset: { projectFilter: 'all' } }),
    new MockElement('filter-application', { dataset: { projectFilter: 'application' } }),
    new MockElement('filter-concept', { dataset: { projectFilter: 'concept' } })
  ];
  filterButtons[0].setAttribute('aria-pressed', 'true');
  filterButtons[1].setAttribute('aria-pressed', 'false');
  filterButtons[2].setAttribute('aria-pressed', 'false');

  const projectCards = [
    new MockElement('atelierpro', { dataset: { projectCategory: 'application' }, classes: ['demo-card', 'reveal'] }),
    ...Array.from({ length: 3 }, (_, index) => new MockElement(`concept-${index + 1}`, {
      dataset: { projectCategory: 'concept' },
      classes: ['demo-card', 'reveal']
    }))
  ];
  const emptyState = new MockElement('project-filter-empty', { hidden: true });
  const backToTop = new MockElement('back-to-top', { hidden: true });
  const rootElement = new MockElement('html');
  const windowListeners = {};
  const documentListeners = {};
  let scrollToOptions;

  const elements = {
    burger,
    'project-controls': projectControls,
    'project-search': projectSearch,
    'project-reset': projectReset,
    'project-result-count': projectResultCount,
    'project-filter-empty': emptyState,
    'back-to-top': backToTop
  };
  const location = { href: 'https://zinder-digital-27.vercel.app/' };
  const history = {
    pushState(_state, _title, url) {
      location.href = new URL(url, location.href).href;
    },
    replaceState(_state, _title, url) {
      location.href = new URL(url, location.href).href;
    }
  };
  const document = {
    documentElement: rootElement,
    getElementById: id => elements[id] || null,
    querySelector: selector => {
      if (selector === 'nav.links') return navLinks;
      if (selector === '.project-controls') return projectControls;
      if (selector === '.project-filters') return filterGroup;
      return null;
    },
    querySelectorAll: selector => {
      if (selector === '[data-wa]') return [];
      if (selector === '.reveal') return [];
      if (selector === '.rotate-word') return [];
      if (selector === '.faq-list details') return faqItems;
      if (selector === '[data-project-filter]') return filterButtons;
      if (selector === '.demo-card[data-project-category]') return projectCards;
      return [];
    },
    addEventListener: (name, callback) => { documentListeners[name] = callback; }
  };
  const window = {
    innerWidth: 390,
    scrollY,
    location,
    history,
    ZDConversion: {},
    matchMedia: () => ({ matches: reducedMotion }),
    addEventListener: (name, callback) => { windowListeners[name] = callback; },
    scrollTo: options => { scrollToOptions = options; }
  };
  const context = {
    document,
    window,
    URL,
    URLSearchParams,
    console: { error() {} },
    FormData: class {},
    fetch: async () => { throw new Error('No network request is expected in these tests.'); },
    setInterval() {},
    setTimeout() {},
    encodeURIComponent
  };

  vm.createContext(context);
  vm.runInContext(jsSource, context);

  return {
    backToTop,
    burger,
    context,
    documentListeners,
    emptyState,
    faqItems,
    filterButtons,
    filterGroup,
    navAnchor,
    navLinks,
    projectCards,
    projectControls,
    projectSearch,
    projectReset,
    projectResultCount,
    rootElement,
    scrollToOptions: () => scrollToOptions,
    window,
    windowListeners
  };
}

test('mobile navigation toggles, closes on Escape or link selection, and returns focus', () => {
  const app = createApp();

  assert.equal(app.rootElement.classList.contains('has-mobile-menu'), true);
  app.burger.listeners.click();
  assert.equal(app.navLinks.classList.contains('is-open'), true);
  assert.equal(app.burger.getAttribute('aria-expanded'), 'true');

  app.documentListeners.keydown({ key: 'Escape' });
  assert.equal(app.navLinks.classList.contains('is-open'), false);
  assert.equal(app.burger.getAttribute('aria-expanded'), 'false');
  assert.equal(app.burger.focusCount, 1);

  app.burger.listeners.click();
  app.navAnchor.listeners.click();
  assert.equal(app.navLinks.classList.contains('is-open'), false);
  assert.equal(app.burger.getAttribute('aria-expanded'), 'false');
});

test('desktop navigation retains its layout and does not apply mobile link closing', () => {
  const app = createApp();
  assert.match(cssSource, /nav\.links\{display:flex; gap:30px;\}/);

  app.window.innerWidth = 1280;
  app.navLinks.classList.add('is-open');
  app.burger.setAttribute('aria-expanded', 'true');
  app.navAnchor.listeners.click();
  assert.equal(app.navLinks.classList.contains('is-open'), true);

  app.windowListeners.resize();
  assert.equal(app.navLinks.classList.contains('is-open'), false);
  assert.equal(app.burger.getAttribute('aria-expanded'), 'false');
});

test('mobile links remain visible without JavaScript and collapse only after menu setup', () => {
  assert.match(cssSource, /@media \(max-width:920px\)\{\s*\.nav-row\{flex-wrap:wrap;\}\s*nav\.links\{\s*display:flex;\s*flex-direction:column;\s*position:static;/);
  assert.match(cssSource, /\.has-mobile-menu nav\.links\{display:none;\}/);
  assert.match(cssSource, /\.has-mobile-menu \.burger\{display:flex;\}/);

  const app = createApp();
  assert.equal(app.rootElement.classList.contains('has-mobile-menu'), true);
});

test('FAQ uses native details and synchronizes its accessible expanded state', () => {
  const app = createApp();
  assert.match(htmlSource, /<details open>\s*<summary>/);
  assert.equal(app.faqItems[0].summary.getAttribute('aria-controls'), 'faq-answer-1');
  assert.equal(app.faqItems[0].summary.getAttribute('aria-expanded'), 'true');
  assert.equal(app.faqItems[0].answer.id, 'faq-answer-1');
  assert.equal(app.faqItems[1].summary.getAttribute('aria-expanded'), 'false');

  app.faqItems[0].open = false;
  app.faqItems[0].listeners.toggle();
  assert.equal(app.faqItems[0].summary.getAttribute('aria-expanded'), 'false');
  app.faqItems[0].open = true;
  app.faqItems[0].listeners.toggle();
  assert.equal(app.faqItems[0].summary.getAttribute('aria-expanded'), 'true');
});

test('project filters update visible cards and announce an empty category', () => {
  const app = createApp();
  assert.equal(app.filterGroup.hidden, false);

  app.filterButtons[2].listeners.click();
  assert.deepEqual(app.projectCards.map(card => card.hidden), [true, false, false, false]);
  assert.deepEqual(app.filterButtons.map(button => button.getAttribute('aria-pressed')), ['false', 'false', 'true']);
  assert.equal(app.emptyState.hidden, true);

  app.filterButtons[0].listeners.click();
  assert.equal(app.projectCards.every(card => !card.hidden), true);

  app.projectCards.forEach(card => { card.dataset.projectCategory = 'archive'; });
  app.filterButtons[1].listeners.click();
  assert.equal(app.projectCards.every(card => card.hidden), true);
  assert.equal(app.emptyState.hidden, false);
  assert.match(htmlSource, /role="status" hidden>Aucun projet ne correspond à cette catégorie\./);
});

test('back-to-top appears after scrolling, hides at the top and uses reduced-motion behavior', () => {
  const app = createApp();
  assert.equal(app.backToTop.hidden, true);

  app.window.scrollY = 401;
  app.windowListeners.scroll();
  assert.equal(app.backToTop.hidden, false);
  app.backToTop.listeners.click();
  assert.equal(app.scrollToOptions().top, 0);
  assert.equal(app.scrollToOptions().behavior, 'smooth');

  app.window.scrollY = 0;
  app.windowListeners.scroll();
  assert.equal(app.backToTop.hidden, true);

  const reducedMotionApp = createApp({ scrollY: 600, reducedMotion: true });
  assert.equal(reducedMotionApp.backToTop.hidden, false);
  reducedMotionApp.backToTop.listeners.click();
  assert.equal(reducedMotionApp.scrollToOptions().behavior, 'auto');
});

test('interactive controls remain progressively enhanced and preserve existing contracts', () => {
  assert.match(htmlSource, /class="project-filters"[^>]*hidden/);
  assert.match(htmlSource, /id="back-to-top"[^>]*hidden/);
  assert.match(htmlSource, /action="https:\/\/formspree\.io\/f\/mzebpvdr" method="POST"/);
  assert.equal((htmlSource.match(/data-project-category="application"/g) || []).length, 1);
  assert.equal((htmlSource.match(/data-project-category="concept"/g) || []).length, 3);
  assert.equal((htmlSource.match(/Concept de démonstration/g) || []).length, 3);
});
