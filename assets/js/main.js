
  const burger = document.getElementById('burger');
  const links = document.querySelector('nav.links');
  const closeMenu = () => {
    if (!burger || !links) return;
    links.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Ouvrir le menu');
  };

  if (burger && links) {
    burger.addEventListener('click', () => {
      const open = !links.classList.contains('is-open');
      links.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      if (window.innerWidth <= 920) closeMenu();
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && links.classList.contains('is-open')) closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 920) closeMenu();
    });
  }

  const waMessages = {
    general: 'Bonjour Zinder Digital, je souhaite obtenir des informations sur vos services numériques.',
    presence: "Bonjour Zinder Digital, je suis intéressé par votre offre Présence digitale. Je souhaiterais obtenir plus d'informations.",
    visibility: 'Bonjour Zinder Digital, je souhaite améliorer la visibilité de mon activité sur Internet. Pouvez-vous me renseigner ?',
    pack: 'Bonjour Zinder Digital, je suis intéressé par le Pack Visibilité. Je souhaiterais discuter de mon projet et obtenir un devis.',
    atelierpro: "Bonjour, je souhaite obtenir des informations sur l'application AtelierPro et connaître les modalités pour obtenir l'APK."
  };

  const getWhatsAppUrl = context => {
    const message = waMessages[context] || waMessages.general;
    return `https://wa.me/22782199929?text=${encodeURIComponent(message)}`;
  };

  document.querySelectorAll('[data-wa]').forEach(link => {
    link.href = getWhatsAppUrl(link.dataset.wa);
  });

  window.ZDConversion = { getWhatsAppUrl };

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // ---- mots rotatifs du titre (WhatsApp / Facebook / Instagram) ----
  const rotateWords = document.querySelectorAll('.rotate-word');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  if (rotateWords.length > 1 && (!reduceMotion || !reduceMotion.matches)) {
    let activeIndex = [...rotateWords].findIndex(w => w.classList.contains('is-active'));
    if (activeIndex === -1) activeIndex = 0;

    setInterval(() => {
      const current = rotateWords[activeIndex];
      const nextIndex = (activeIndex + 1) % rotateWords.length;
      const next = rotateWords[nextIndex];

      current.classList.add('is-leaving');
      current.classList.remove('is-active');

      next.classList.add('is-active');

      setTimeout(() => { current.classList.remove('is-leaving'); }, 450);

      activeIndex = nextIndex;
    }, 2200);
  }

  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMsg');
  const submitBtn = form && form.querySelector('button[type="submit"]');

  const setFieldError = (field, message) => {
    const error = document.getElementById(`${field.id}Error`);
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (error) error.textContent = message;
  };

  const validateField = field => {
    const value = field.value.trim();
    let error = '';

    if (field.id === 'name') {
      if (!value) error = 'Veuillez renseigner votre nom.';
      else if (value.length < 2) error = 'Votre nom doit contenir au moins 2 caractères.';
    }

    if (field.id === 'phone') {
      if (!value) error = 'Veuillez renseigner votre téléphone.';
      else if (value.length < 6) error = 'Veuillez renseigner un numéro de téléphone valide.';
    }

    if (field.id === 'email' && value) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = 'Veuillez renseigner une adresse email valide.';
      }
    }

    if (field.id === 'message') {
      if (!value) error = 'Veuillez décrire votre besoin.';
      else if (value.length < 10) error = 'Votre message doit contenir au moins 10 caractères.';
    }

    setFieldError(field, error);
    return !error;
  };

  const validateForm = () => {
    if (!form) return false;
    const fields = [...form.querySelectorAll('input:not([type="hidden"]), textarea')];
    const valid = fields.map(validateField).every(Boolean);
    if (!valid) {
      msg.textContent = 'Veuillez vérifier les informations indiquées dans le formulaire.';
      msg.style.color = '#C0392B';
      msg.classList.add('show');
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
    }
    return valid;
  };

  if (form) window.ZDConversion.validateForm = validateForm;

  if (form && msg && submitBtn) {
    form.querySelectorAll('input:not([type="hidden"]), textarea').forEach(field => {
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      });
    });

    form.addEventListener('submit', async event => {
      event.preventDefault();

      if (form.dataset.submitting === 'true') return;
      if (!validateForm()) return;

      form.dataset.submitting = 'true';
      form.setAttribute('aria-busy', 'true');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Envoi en cours...';
      msg.textContent = 'Envoi en cours...';
      msg.style.color = 'var(--orange-deep)';
      msg.classList.add('show');

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          msg.textContent = 'Votre message a bien été envoyé. Nous vous répondrons dès que possible.';
          msg.style.color = 'var(--orange-deep)';
          form.reset();
          form.querySelectorAll('[aria-invalid]').forEach(field => {
            field.setAttribute('aria-invalid', 'false');
          });
          form.querySelectorAll('.field-error').forEach(error => {
            error.textContent = '';
          });
        } else {
          msg.textContent = "Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter directement sur WhatsApp.";
          msg.style.color = '#C0392B';
        }
      } catch (error) {
        msg.textContent = "Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter directement sur WhatsApp.";
        msg.style.color = '#C0392B';
      } finally {
        form.dataset.submitting = 'false';
        form.removeAttribute('aria-busy');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Envoyer le message';
        msg.classList.add('show');
      }
    });
  }
