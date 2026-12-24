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
  constructor(id = '', value = '', ...classes) {
    this.id = id;
    this.value = value;
    this.textContent = '';
    this.href = '';
    this.disabled = false;
    this.noValidate = false;
    this.dataset = {};
    this.style = {};
    this.attributes = {};
    this.listeners = {};
    this.focusCount = 0;
    this.classList = new MockClassList(...classes);
  }

  setAttribute(name, value) {
    this.attributes[name] = String(value);
  }

  getAttribute(name) {
    return this.attributes[name] ?? null;
  }

  removeAttribute(name) {
    delete this.attributes[name];
  }

  addEventListener(name, callback) {
    this.listeners[name] = callback;
  }

  focus() {
    this.focusCount += 1;
  }

  querySelector(selector) {
    if (selector === 'button[type="submit"]') return this.submitButton;
    if (selector === '[aria-invalid="true"]') {
      return this.fields.find(field => field.getAttribute('aria-invalid') === 'true') || null;
    }
    return null;
  }

  querySelectorAll(selector) {
    if (selector === 'input:not([type="hidden"]), textarea') return this.fields;
    if (selector === '[aria-invalid]') {
      return this.fields.filter(field => field.getAttribute('aria-invalid') !== null);
    }
    if (selector === '.field-error') return this.errors;
    if (selector === 'a') return this.anchors || [];
    return [];
  }

  reset() {
    this.fields.forEach(field => { field.value = ''; });
  }
}

function createApp({ observer = 'available', reducedMotion = false } = {}) {
  const fieldNames = ['name', 'phone', 'email', 'message'];
  const fields = fieldNames.map(name => new MockElement(name));
  const errors = fieldNames.map(name => new MockElement(`${name}Error`));
  const submitButton = new MockElement('submit');
  submitButton.textContent = 'Envoyer le message';

  const form = new MockElement('contactForm');
  form.action = 'https://formspree.io/f/mzebpvdr';
  form.fields = fields;
  form.errors = errors;
  form.submitButton = submitButton;

  const burger = new MockElement('burger');
  const navAnchor = new MockElement('servicesLink');
  const links = new MockElement('primary-navigation');
  links.anchors = [navAnchor];
  const revealElements = [
    new MockElement('reveal1', '', 'reveal'),
    new MockElement('reveal2', '', 'reveal')
  ];
  const rotateWords = [
    new MockElement('word1', '', 'rotate-word'),
    new MockElement('word2', '', 'rotate-word')
  ];
  rotateWords[0].classList.add('is-active');

  const elements = {
    burger,
    contactForm: form,
    formMsg: new MockElement('formMsg'),
    nameError: errors[0],
    phoneError: errors[1],
    emailError: errors[2],
    messageError: errors[3]
  };
  const documentListeners = {};
  const observed = [];
  const rootElement = new MockElement('html');
  let observerCallback;
  let observerInstances = 0;
  let intervalCount = 0;
  let observerThrows = false;

  class MockIntersectionObserver {
    constructor(callback) {
      observerInstances += 1;
      if (observerThrows) throw new Error('simulated observer initialization failure');
      observerCallback = callback;
    }

    observe(element) {
      observed.push(element);
    }

    unobserve(element) {
      element.unobserved = true;
    }
  }

  const document = {
    documentElement: rootElement,
    getElementById: id => elements[id] || null,
    querySelector: selector => selector === 'nav.links' ? links : null,
    querySelectorAll: selector => {
      if (selector === '[data-wa]') return [];
      if (selector === '.reveal') return revealElements;
      if (selector === '.rotate-word') return rotateWords;
      return [];
    },
    addEventListener: (name, callback) => { documentListeners[name] = callback; }
  };
  const window = {
    innerWidth: 390,
    ZDConversion: {},
    matchMedia: () => ({ matches: reducedMotion }),
    addEventListener() {}
  };
  if (observer === 'available' || observer === 'throws') {
    window.IntersectionObserver = MockIntersectionObserver;
  }
  if (observer === 'throws') observerThrows = true;

  const context = {
    document,
    window,
    console: { error() {} },
    IntersectionObserver: MockIntersectionObserver,
    FormData: class {},
    fetch: async () => { throw new Error('fetch must not run in these tests'); },
    setInterval: () => { intervalCount += 1; return intervalCount; },
    setTimeout() {},
    encodeURIComponent
  };

  vm.createContext(context);
  vm.runInContext(jsSource, context);

  return {
    burger,
    context,
    documentListeners,
    errors,
    fields,
    form,
    links,
    observerCallback: () => observerCallback,
    observerInstances: () => observerInstances,
    observed,
    rootElement,
    revealElements,
    rotateWords,
    submitButton,
    intervalCount: () => intervalCount
  };
}

test('phone validation rejects alphabetic input and accepts international formatting', () => {
  const app = createApp();
  app.fields[0].value = 'Mouslim Yacouba';
  app.fields[1].value = 'letters-only';
  app.fields[2].value = '';
  app.fields[3].value = 'Je souhaite obtenir un devis.';

  assert.equal(app.context.window.ZDConversion.validateForm(), false);
  assert.match(app.errors[1].textContent, /numéro de téléphone valide/);
  assert.equal(app.fields[1].getAttribute('aria-invalid'), 'true');

  app.fields[1].value = '+227 (82) 19-99-29';
  assert.equal(app.context.window.ZDConversion.validateForm(), true);
  assert.equal(app.fields[1].getAttribute('aria-invalid'), 'false');
});

test('form validation reports empty required fields and malformed email', () => {
  const app = createApp();

  assert.equal(app.context.window.ZDConversion.validateForm(), false);
  assert.match(app.errors[0].textContent, /nom/);
  assert.match(app.errors[1].textContent, /téléphone/);
  assert.match(app.errors[3].textContent, /besoin/);

  app.fields[0].value = 'Mouslim';
  app.fields[1].value = '+22782199929';
  app.fields[2].value = 'bad-address';
  app.fields[3].value = 'Je souhaite un devis.';
  assert.equal(app.context.window.ZDConversion.validateForm(), false);
  assert.match(app.errors[2].textContent, /adresse email valide/);
});

test('Escape closes the menu, synchronizes ARIA and returns focus to the burger', () => {
  const app = createApp();
  app.burger.listeners.click();
  assert.equal(app.links.classList.contains('is-open'), true);
  assert.equal(app.burger.getAttribute('aria-expanded'), 'true');

  app.documentListeners.keydown({ key: 'Escape' });
  assert.equal(app.links.classList.contains('is-open'), false);
  assert.equal(app.burger.getAttribute('aria-expanded'), 'false');
  assert.equal(app.burger.getAttribute('aria-label'), 'Ouvrir le menu');
  assert.equal(app.burger.focusCount, 1);
});

test('menu links still close the mobile menu and keep ARIA synchronized', () => {
  const app = createApp();
  app.burger.listeners.click();
  app.links.anchors[0].listeners.click();

  assert.equal(app.links.classList.contains('is-open'), false);
  assert.equal(app.burger.getAttribute('aria-expanded'), 'false');
});

test('missing IntersectionObserver reveals content and leaves form handlers initialized', () => {
  const app = createApp({ observer: 'missing' });

  assert.equal(app.revealElements.every(element => element.classList.contains('in')), true);
  assert.equal(typeof app.form.listeners.submit, 'function');
  assert.equal(app.form.noValidate, true);
  assert.equal(app.observerInstances(), 0);
});

test('observer initialization failure does not block the form', () => {
  const app = createApp({ observer: 'throws' });

  assert.equal(app.revealElements.every(element => element.classList.contains('in')), true);
  assert.equal(typeof app.form.listeners.submit, 'function');
});

test('reduced motion skips reveal observation and rotating intervals', () => {
  const app = createApp({ reducedMotion: true });

  assert.equal(app.revealElements.every(element => element.classList.contains('in')), true);
  assert.equal(app.rootElement.classList.contains('has-reveal-animations'), false);
  assert.equal(app.observerInstances(), 0);
  assert.equal(app.intervalCount(), 0);
});

test('reveal content is visible by default and animations require the opt-in class', () => {
  assert.match(cssSource, /\.reveal\{opacity:1; transform:none;\}/);
  assert.match(cssSource, /\.has-reveal-animations \.reveal\{opacity:0;/);
  assert.match(cssSource, /\.has-reveal-animations \.reveal\.in\{opacity:1; transform:none;\}/);

  const reducedMotionRules = cssSource.match(/@media \(prefers-reduced-motion: reduce\)\s*\{([\s\S]*?)\n  \}/);
  assert.ok(reducedMotionRules);
  assert.match(reducedMotionRules[1], /\.has-reveal-animations \.reveal\{opacity:1; transform:none; transition:none;\}/);
});

test('reveal animation class is added only after observer setup succeeds', () => {
  const animated = createApp();
  assert.equal(animated.rootElement.classList.contains('has-reveal-animations'), true);

  for (const options of [{ observer: 'missing' }, { observer: 'throws' }, { reducedMotion: true }]) {
    const fallback = createApp(options);
    assert.equal(fallback.rootElement.classList.contains('has-reveal-animations'), false);
    assert.equal(fallback.revealElements.every(element => element.classList.contains('in')), true);
  }
});

test('form retains native validation fallback until JavaScript initializes', () => {
  assert.match(htmlSource, /<form[^>]*id="contactForm"[^>]*method="POST"/);
  assert.doesNotMatch(htmlSource.match(/<form[^>]*id="contactForm"[^>]*>/)[0], /\bnovalidate\b/);
  assert.match(htmlSource, /id="name"[^>]*required/);
  assert.match(htmlSource, /id="phone"[^>]*required/);
  assert.match(htmlSource, /id="message"[^>]*required/);
});

test('skip link, main landmark and existing live status remain in the document', () => {
  assert.match(htmlSource, /<a class="skip-link" href="#main-content">/);
  assert.match(htmlSource, /<main id="main-content" tabindex="-1">/);
  assert.match(htmlSource, /role="status" aria-live="polite"/);
  assert.match(htmlSource, /aria-controls="primary-navigation"/);
});

test('SEO resource references and commercial invariants remain present', () => {
  assert.match(htmlSource, /rel="canonical" href="https:\/\/zinder-digital-27\.vercel\.app\/"/);
  assert.match(htmlSource, /property="og:title"/);
  assert.match(htmlSource, /name="twitter:card"/);
  assert.match(htmlSource, /rel="icon" type="image\/png" href="assets\/images\/logo\.png"/);
  assert.match(htmlSource, /action="https:\/\/formspree\.io\/f\/mzebpvdr" method="POST"/);
  assert.match(htmlSource, /25 000/);
  assert.match(htmlSource, /50 000/);
  assert.match(htmlSource, /100 000/);
  assert.match(htmlSource, /Application mobile de gestion d'atelier destinée aux artisans/);
  assert.equal((htmlSource.match(/Concept de démonstration/g) || []).length, 3);
  assert.ok(fs.existsSync(path.join(root, 'robots.txt')));
  assert.ok(fs.existsSync(path.join(root, 'sitemap.xml')));
  assert.ok(fs.existsSync(path.join(root, 'assets/images/logo.png')));
  const robots = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');
  const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  assert.match(robots, /^User-agent: \*\s+Allow: \//m);
  assert.match(robots, /Sitemap: https:\/\/zinder-digital-27\.vercel\.app\/sitemap\.xml/);
  assert.match(sitemap, /<loc>https:\/\/zinder-digital-27\.vercel\.app\/<\/loc>/);

  const jsonLd = htmlSource.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(jsonLd);
  assert.equal(JSON.parse(jsonLd[1])['@context'], 'https://schema.org');
});

function fillValidForm(app) {
  app.fields[0].value = 'Mouslim Yacouba';
  app.fields[1].value = '+227 82 19 99 29';
  app.fields[2].value = '';
  app.fields[3].value = 'Je souhaite obtenir un devis.';
}

test('simulated Formspree success resets fields and restores the submit button', async () => {
  const app = createApp();
  fillValidForm(app);
  app.context.fetch = async () => ({ ok: true });

  await app.form.listeners.submit({ preventDefault() {} });

  assert.equal(app.fields.every(field => field.value === ''), true);
  assert.match(app.context.document.getElementById('formMsg').textContent, /message a bien été envoyé/);
  assert.equal(app.submitButton.disabled, false);
  assert.equal(app.submitButton.textContent, 'Envoyer le message');
});

test('simulated Formspree rejection retains fields and restores the submit button', async () => {
  const app = createApp();
  fillValidForm(app);
  app.context.fetch = async () => ({ ok: false });

  await app.form.listeners.submit({ preventDefault() {} });

  assert.equal(app.fields[0].value, 'Mouslim Yacouba');
  assert.match(app.context.document.getElementById('formMsg').textContent, /erreur est survenue/);
  assert.equal(app.submitButton.disabled, false);
});

test('simulated network error retains fields and restores the submit button', async () => {
  const app = createApp();
  fillValidForm(app);
  app.context.fetch = async () => { throw new Error('simulated network failure'); };

  await app.form.listeners.submit({ preventDefault() {} });

  assert.equal(app.fields[0].value, 'Mouslim Yacouba');
  assert.match(app.context.document.getElementById('formMsg').textContent, /erreur est survenue/);
  assert.equal(app.submitButton.disabled, false);
});

test('simulated duplicate submit sends only one request while pending', async () => {
  const app = createApp();
  fillValidForm(app);
  let resolveResponse;
  let fetchCount = 0;
  app.context.fetch = () => {
    fetchCount += 1;
    return new Promise(resolve => { resolveResponse = resolve; });
  };

  const submitEvent = { preventDefault() {} };
  const firstSubmission = app.form.listeners.submit(submitEvent);
  await app.form.listeners.submit(submitEvent);

  assert.equal(fetchCount, 1);
  assert.equal(app.submitButton.disabled, true);
  assert.equal(app.submitButton.textContent, 'Envoi en cours...');

  resolveResponse({ ok: false });
  await firstSubmission;
  assert.equal(app.submitButton.disabled, false);
});
