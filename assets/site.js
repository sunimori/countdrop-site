(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('[data-header]');
  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Language data comes from i18n.js. English stays in the HTML; without i18n.js the page is simply English.
  const languages = window.SITE_LANGS;
  const languageOrder = window.SITE_LANG_ORDER;
  const has = (object, key) => Boolean(object) && Object.prototype.hasOwnProperty.call(object, key);
  let locale = 'en';
  const t = (key, fallback = '') => {
    if (has(languages?.[locale], key)) return languages[locale][key];
    if (has(languages?.en, key)) return languages.en[key];
    return fallback;
  };

  const reveals = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((item) => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach((item) => observer.observe(item));
  }

  const tabs = [...document.querySelectorAll('.world-tab')];
  const stage = document.querySelector('[data-world-stage]');
  const image = document.querySelector('[data-world-image]');
  const worldName = document.querySelector('[data-world-name]');
  const worldKicker = document.querySelector('[data-world-kicker]');
  const worldCopy = document.querySelector('[data-world-copy]');
  let worldIndex = 0;
  let worldTimer;

  const renderWorld = (tab) => {
    image.alt = t('worlds.alt', '{name} theme gameplay').replace('{name}', tab.dataset.name);
    worldName.textContent = tab.dataset.name;
    worldKicker.textContent = tab.dataset.kicker;
    worldCopy.textContent = tab.dataset.copy;
  };

  const chooseWorld = (nextIndex, userInitiated = false) => {
    const tab = tabs[nextIndex];
    if (!tab || !stage || !image) return;
    worldIndex = nextIndex;
    tabs.forEach((item, index) => {
      const active = index === nextIndex;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
    });
    stage.style.setProperty('--world-accent', tab.dataset.accent);
    stage.classList.add('is-changing');
    window.setTimeout(() => {
      image.src = tab.dataset.src;
      renderWorld(tab);
      stage.classList.remove('is-changing');
    }, reducedMotion ? 0 : 180);
    if (userInitiated) restartWorldTimer();
  };

  const restartWorldTimer = () => {
    window.clearInterval(worldTimer);
    if (!reducedMotion && tabs.length) worldTimer = window.setInterval(() => chooseWorld((worldIndex + 1) % tabs.length), 5200);
  };

  tabs.forEach((tab, index) => tab.addEventListener('click', () => chooseWorld(index, true)));
  const preloadWorlds = () => tabs.slice(1).forEach((tab) => {
    const preload = new Image();
    preload.src = tab.dataset.src;
  });
  if ('requestIdleCallback' in window) window.requestIdleCallback(preloadWorlds, { timeout: 2500 });
  else window.setTimeout(preloadWorlds, 1200);
  restartWorldTimer();

  const video = document.querySelector('video');
  if (video && !reducedMotion && 'IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: .2 });
    videoObserver.observe(video);
  }
  document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = String(new Date().getFullYear()); });

  document.querySelectorAll('[data-copy-email]').forEach((button) => {
    const englishLabel = button.textContent;
    let resetTimer;
    button.addEventListener('click', () => {
      const email = button.dataset.copyEmail;
      const fallbackCopy = () => {
        const field = document.createElement('textarea');
        field.value = email;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        document.execCommand('copy');
        field.remove();
      };
      button.textContent = t('support.copied', 'Email copied');
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(email).catch(fallbackCopy);
      else fallbackCopy();
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        button.textContent = locale === 'en' ? englishLabel : t('support.copy', englishLabel);
      }, 2200);
    });
  });

  if (!languages?.en || !Array.isArray(languageOrder)) return;

  // Language: the shared Sunimori rule. ?lang= first, then the visitor's own earlier pick, then English.
  // The browser language is deliberately never consulted.
  const STORAGE_KEY = 'sunimori.language';
  const savedChoice = (value) => {
    try {
      if (value === undefined) return localStorage.getItem(STORAGE_KEY);
      localStorage.setItem(STORAGE_KEY, value);
    } catch { /* Storage is optional: private windows and file: pages may refuse it. */ }
    return null;
  };
  const normalizeLocale = (value) => {
    const key = String(value || '').toLowerCase().replace(/_/g, '-');
    if (!key) return undefined;
    if (key.startsWith('zh')) return /tw|hk|mo|hant/.test(key) ? 'zh-Hant' : 'zh-Hans';
    if (key.startsWith('pt')) return 'pt-BR';
    const base = key.split('-')[0];
    return has(languages, base) ? base : undefined;
  };
  const queryLocale = normalizeLocale(new URL(window.location.href).searchParams.get('lang'));
  const savedLocale = normalizeLocale(savedChoice());
  locale = queryLocale || savedLocale || 'en';
  // Internal links only carry ?lang once a language has been asked for, so the default site keeps clean URLs.
  let carryLanguage = Boolean(queryLocale || savedLocale);

  const root = document.documentElement;
  const textItems = [...document.querySelectorAll('[data-i]')].map((el) => ({ el, english: el.textContent }));
  const htmlItems = [...document.querySelectorAll('[data-i-html]')].map((el) => ({ el, english: el.innerHTML }));
  const attrItems = [...document.querySelectorAll('[data-i-attr]')].flatMap((el) => el.dataset.iAttr.split(';').map((pair) => {
    const [attr, key] = pair.split(':').map((part) => part.trim());
    return { el, attr, key, english: el.getAttribute(attr) || '' };
  }));
  const internalLinks = [...document.querySelectorAll('a[href^="/"]:not([href^="//"])')].map((link) => ({ link, href: link.getAttribute('href') }));
  const translated = (key, english) => (locale !== 'en' && has(languages[locale], key) ? languages[locale][key] : english);

  // Dates in race links read naturally in the visitor's language; English keeps the link's own text.
  const formatDay = (value) => {
    const match = /^(\d{4})-?(\d{2})-?(\d{2})$/.exec(value);
    if (locale === 'en' || !match) return value;
    try {
      const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
      const format = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-u-nu-latn' : locale, { month: 'long', day: 'numeric', timeZone: 'UTC' });
      return format.format(date);
    } catch {
      return value;
    }
  };
  // Inserted values are isolated (FSI…PDI) so a Latin nickname cannot reorder an Arabic sentence.
  const fill = (template, values) => template.replace(/\{(\w+)\}/g, (match, name) => {
    if (!has(values, name)) return match;
    return `⁨${name === 'day' ? formatDay(values[name]) : values[name]}⁩`;
  });

  const switcher = document.querySelector('.locale');
  const trigger = document.getElementById('language');
  const panel = document.getElementById('languages');
  const hasSwitcher = Boolean(switcher && trigger && panel);

  const applyLanguage = () => {
    root.lang = locale;
    root.dir = locale === 'ar' ? 'rtl' : 'ltr';
    textItems.forEach(({ el, english }) => {
      const key = el.dataset.i;
      let value = translated(key, english);
      if (el.dataset.iVars) {
        let values = {};
        try { values = JSON.parse(el.dataset.iVars); } catch { /* keep the template's own text */ }
        value = fill(t(key, english), values);
      }
      el.textContent = value;
      if (el.hasAttribute('data-i-optional')) el.hidden = !value;
    });
    htmlItems.forEach(({ el, english }) => { el.innerHTML = translated(el.dataset.iHtml, english); });
    attrItems.forEach(({ el, attr, key, english }) => el.setAttribute(attr, translated(key, english)));
    internalLinks.forEach(({ link, href }) => {
      if (!carryLanguage) {
        link.setAttribute('href', href);
        return;
      }
      const target = new URL(href, 'https://countdrop.com');
      target.searchParams.set('lang', locale);
      link.setAttribute('href', target.pathname + target.search + target.hash);
    });
    if (tabs[worldIndex] && image) renderWorld(tabs[worldIndex]);
    if (hasSwitcher) {
      const word = t('language', 'Language');
      trigger.querySelector('.lang-code').textContent = t('short', 'EN');
      trigger.setAttribute('aria-label', `${word}: ${t('label', 'English')}`);
      panel.setAttribute('aria-label', word);
      [...panel.children].forEach((item) => item.setAttribute('aria-current', String(item.dataset.lang === locale)));
    }
  };

  if (hasSwitcher) {
    // Language menu: a disclosure button over a two-column list, filled top to bottom (same as sunimori.com).
    const isOpen = () => trigger.getAttribute('aria-expanded') === 'true';
    const setOpen = (open, returnFocus = false) => {
      if (open !== isOpen()) {
        trigger.setAttribute('aria-expanded', String(open));
        if (open) panel.querySelector('[aria-current="true"]')?.focus({ preventScroll: true });
      }
      if (!open && returnFocus) trigger.focus({ preventScroll: true });
    };
    const chooseLanguage = (key) => {
      locale = key;
      carryLanguage = true;
      savedChoice(key);
      applyLanguage();
      // A race page's address is pasted back into the app, so it keeps the exact link.
      if (window.location.protocol === 'file:' || /^\/race\//.test(window.location.pathname)) return;
      const next = new URL(window.location.href);
      next.searchParams.set('lang', key);
      window.history.replaceState(window.history.state, '', next);
    };

    languageOrder.filter((key) => has(languages, key)).forEach((key) => {
      const item = document.createElement('button');
      const name = document.createElement('span');
      item.type = 'button';
      item.lang = key;
      item.dataset.lang = key;
      name.dir = 'auto';
      name.textContent = languages[key].label;
      item.append(name);
      item.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>');
      item.addEventListener('click', () => {
        chooseLanguage(key);
        setOpen(false, true);
      });
      panel.append(item);
    });

    trigger.addEventListener('click', () => setOpen(!isOpen(), true));
    // Keep focus where it is on mouse/touch presses (Safari does not focus buttons on click), so
    // pressing an item or the trigger never looks like focus leaving the menu.
    switcher.addEventListener('mousedown', (event) => {
      if (event.target.closest('button')) event.preventDefault();
    });
    panel.addEventListener('keydown', (event) => {
      const items = [...panel.children];
      const index = items.indexOf(document.activeElement);
      const rows = Math.ceil(items.length / 2);
      const target = {
        ArrowDown: index + 1, ArrowUp: index - 1, ArrowRight: index + rows, ArrowLeft: index - rows, Home: 0, End: items.length - 1,
      }[event.key];
      if (target === undefined || index < 0) return;
      event.preventDefault();
      items[(target + items.length) % items.length].focus();
    });
    switcher.addEventListener('focusout', (event) => {
      if (!switcher.contains(event.relatedTarget)) setOpen(false);
    });
    document.addEventListener('click', (event) => {
      if (!switcher.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) setOpen(false, true);
    });
    switcher.hidden = false;
  }

  applyLanguage();
})();
