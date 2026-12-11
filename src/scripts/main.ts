/* Родина · Стоматологія — клієнтська логіка (без залежностей) */

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

/* ---------- Шапка: стан при прокрутці + мобільна панель ---------- */
const header = $('[data-header]');
const mobileBar = $('[data-mobile-bar]');
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 8);
  mobileBar?.classList.toggle('is-visible', y > 420);
  ticking = false;
}
window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  },
  { passive: true },
);
onScroll();

/* ---------- Мега-меню ---------- */
const mega = $('[data-mega]');
const megaToggle = $<HTMLButtonElement>('[data-mega-toggle]');
if (mega && megaToggle) {
  let closeTimer: number | undefined;
  const open = () => {
    clearTimeout(closeTimer);
    mega.classList.add('is-open');
    megaToggle.setAttribute('aria-expanded', 'true');
  };
  const close = () => {
    mega.classList.remove('is-open');
    megaToggle.setAttribute('aria-expanded', 'false');
  };
  const hoverable = window.matchMedia('(hover: hover)');
  mega.addEventListener('mouseenter', () => hoverable.matches && open());
  mega.addEventListener('mouseleave', () => {
    if (hoverable.matches) closeTimer = window.setTimeout(close, 160);
  });
  megaToggle.addEventListener('click', () => (mega.classList.contains('is-open') ? close() : open()));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mega.classList.contains('is-open')) {
      close();
      megaToggle.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (!mega.contains(e.target as Node)) close();
  });
  mega.addEventListener('focusout', (e) => {
    if (!mega.contains((e as FocusEvent).relatedTarget as Node)) close();
  });
}

/* ---------- Мобільне меню ---------- */
const drawer = $('[data-drawer]');
const drawerOpenBtn = $<HTMLButtonElement>('[data-drawer-open]');
function setDrawer(open: boolean) {
  if (!drawer) return;
  drawer.classList.toggle('is-open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  drawerOpenBtn?.setAttribute('aria-expanded', String(open));
  document.documentElement.style.overflow = open ? 'hidden' : '';
  if (open) $<HTMLButtonElement>('.drawer__close', drawer)?.focus();
  else drawerOpenBtn?.focus({ preventScroll: true });
}
drawerOpenBtn?.addEventListener('click', () => setDrawer(true));
$$('[data-drawer-close]').forEach((el) => el.addEventListener('click', () => setDrawer(false)));
drawer?.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setDrawer(false);
});
$$('a', drawer ?? document.createElement('div')).forEach((a) => a.addEventListener('click', () => setDrawer(false)));

/* ---------- Маска телефону ---------- */
function formatPhone(raw: string) {
  const v = raw.trim();
  let d = v.replace(/\D/g, '');
  // Префікс країни: «+38…», «38 0…» або «80…» → залишаємо локальний номер 0XXXXXXXXX
  if (v.startsWith('+38') || /^380/.test(d)) d = d.slice(2);
  else if (/^80/.test(d)) d = d.slice(1);
  // Користувач ввів «0…» поверх автопідставленого «+38 0» → прибираємо зайвий нуль
  while (d.startsWith('00')) d = d.slice(1);
  if (d && !d.startsWith('0')) d = '0' + d;
  d = d.slice(0, 10);
  const parts = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 8), d.slice(8, 10)].filter(Boolean);
  return d ? '+38 ' + parts.join(' ') : '';
}
$$<HTMLInputElement>('[data-phone-mask]').forEach((input) => {
  const toEnd = () => {
    const n = input.value.length;
    try {
      input.setSelectionRange(n, n);
    } catch {
      /* type=tel підтримує, але про всяк випадок */
    }
  };
  input.addEventListener('focus', () => {
    if (!input.value) input.value = '+38 0';
    toEnd();
    requestAnimationFrame(toEnd);
  });
  input.addEventListener('blur', () => {
    if (input.value.replace(/\D/g, '').length <= 3) input.value = '';
  });
  input.addEventListener('input', () => {
    const atEnd = input.selectionStart === input.value.length;
    input.value = formatPhone(input.value);
    if (atEnd) toEnd();
  });
});
const phoneValid = (v: string) => /^0\d{9}$/.test(v.replace(/\D/g, '').replace(/^38/, ''));

/* ---------- Запис на прийом ---------- */
const dialog = $<HTMLDialogElement>('[data-booking]');
const form = $<HTMLFormElement>('[data-booking-form]');
const formWrap = $('[data-booking-form-wrap]');
const success = $('[data-booking-success]');
let lastTrigger: HTMLElement | null = null;

function openBooking(trigger?: HTMLElement) {
  if (!dialog || !form) return;
  lastTrigger = trigger ?? null;
  formWrap!.hidden = false;
  success!.hidden = true;
  $('[data-booking-error]', form)!.hidden = true;
  const svc = trigger?.dataset.bookService;
  const doc = trigger?.dataset.bookDoctor;
  if (svc !== undefined) (form.elements.namedItem('service') as HTMLSelectElement).value = svc;
  if (doc !== undefined) (form.elements.namedItem('doctor') as HTMLSelectElement).value = doc;
  const loc = trigger?.dataset.bookLocation;
  if (loc !== undefined) {
    const radio = $<HTMLInputElement>(`input[name="location"][value="${CSS.escape(loc)}"]`, form);
    if (radio) radio.checked = true;
  }
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  document.documentElement.style.overflow = 'hidden';
  requestAnimationFrame(() => (form.elements.namedItem('name') as HTMLInputElement)?.focus());
}
function closeBooking() {
  dialog?.close();
}
dialog?.addEventListener('close', () => {
  document.documentElement.style.overflow = '';
  lastTrigger?.focus({ preventScroll: true });
});
dialog?.addEventListener('click', (e) => {
  if (e.target === dialog) closeBooking();
});
document.addEventListener('click', (e) => {
  const t = (e.target as HTMLElement).closest<HTMLElement>('[data-book]');
  if (t) {
    e.preventDefault();
    if (drawer?.classList.contains('is-open')) setDrawer(false);
    openBooking(t);
  }
  if ((e.target as HTMLElement).closest('[data-booking-close]')) closeBooking();
});

function setError(name: string, show: boolean) {
  const err = $(`[data-error-for="${name}"]`, form!);
  const field = err?.closest('.field') as HTMLElement | null;
  if (err) err.hidden = !show;
  if (field) field.toggleAttribute('data-invalid', show);
  const input = form!.elements.namedItem(name) as HTMLInputElement | null;
  input?.setAttribute('aria-invalid', String(show));
}

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  if (data.get('website')) return; // бот
  const name = String(data.get('name') ?? '').trim();
  const phone = String(data.get('phone') ?? '');
  const nameOk = name.length >= 2;
  const phoneOk = phoneValid(phone);
  setError('name', !nameOk);
  setError('phone', !phoneOk);
  if (!nameOk || !phoneOk) {
    (form.elements.namedItem(!nameOk ? 'name' : 'phone') as HTMLInputElement).focus();
    return;
  }

  const sel = (n: string) => form.elements.namedItem(n) as HTMLSelectElement;
  const payload = {
    name,
    phone,
    service: sel('service').selectedOptions[0]?.text ?? '',
    doctor: sel('doctor').value ? sel('doctor').selectedOptions[0]?.text : '',
    location: ($('input[name="location"]:checked', form)?.nextElementSibling?.textContent ?? '').trim(),
    time: ($('input[name="time"]:checked', form)?.nextElementSibling?.textContent ?? '').trim(),
    comment: String(data.get('comment') ?? '').trim(),
    page: location.href,
    createdAt: new Date().toISOString(),
  };

  const btn = $<HTMLButtonElement>('[data-booking-submit]', form)!;
  btn.setAttribute('aria-busy', 'true');
  $('[data-label]', btn)!.textContent = 'Надсилаємо…';
  const endpoint = form.dataset.endpoint;
  try {
    if (endpoint) {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(String(res.status));
    } else {
      console.warn('[booking] PUBLIC_BOOKING_ENDPOINT не задано — заявка не відправлена:', payload);
      await new Promise((r) => setTimeout(r, 600));
    }
    $('[data-success-text]', success!)!.textContent =
      `${name}, адміністратор зателефонує вам на ${phone} найближчим часом у робочі години.`;
    formWrap!.hidden = true;
    success!.hidden = false;
    success!.focus();
    form.reset();
  } catch {
    $('[data-booking-error]', form)!.hidden = false;
  } finally {
    btn.removeAttribute('aria-busy');
    $('[data-label]', btn)!.textContent = 'Надіслати заявку';
  }
});
form?.addEventListener('input', (e) => {
  const t = e.target as HTMLInputElement;
  if (t.getAttribute('aria-invalid') === 'true') {
    if (t.name === 'name' && t.value.trim().length >= 2) setError('name', false);
    if (t.name === 'phone' && phoneValid(t.value)) setError('phone', false);
  }
});

/* ---------- Поява при прокрутці ---------- */
const reveals = $$('.reveal');
if ('IntersectionObserver' in window && reveals.length) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-in'));
}

/* ---------- Горизонтальні каруселі ---------- */
$$('[data-carousel]').forEach((root) => {
  const track = $('[data-carousel-track]', root);
  const prev = $<HTMLButtonElement>('[data-carousel-prev]', root);
  const next = $<HTMLButtonElement>('[data-carousel-next]', root);
  if (!track) return;
  const step = () => {
    const card = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap || '16');
    return card ? card.offsetWidth + gap : track.clientWidth * 0.8;
  };
  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    if (prev) prev.disabled = track.scrollLeft <= 2;
    if (next) next.disabled = track.scrollLeft >= max;
  };
  prev?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});

/* ---------- Зміст сторінки (TOC): підсвічування активного розділу ---------- */
const tocLinks = $$<HTMLAnchorElement>('[data-toc] a[href^="#"]');
if (tocLinks.length && 'IntersectionObserver' in window) {
  const map = new Map<Element, HTMLAnchorElement>();
  tocLinks.forEach((a) => {
    const el = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (el) map.set(el, a);
  });
  const visible = new Set<Element>();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => (en.isIntersecting ? visible.add(en.target) : visible.delete(en.target)));
      const first = [...map.keys()].find((k) => visible.has(k));
      if (first) {
        tocLinks.forEach((a) => a.classList.remove('is-active'));
        map.get(first)!.classList.add('is-active');
      }
    },
    { rootMargin: '-20% 0px -65% 0px' },
  );
  map.forEach((_, el) => io.observe(el));
}

/* ---------- «Прожектор» за курсором на картках ---------- */
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.addEventListener(
    'pointermove',
    (e) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>('.spot');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    },
    { passive: true },
  );
}

/* ---------- Лічильники: число «набігає» при появі ---------- */
const counters = $$('[data-countup]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (counters.length && 'IntersectionObserver' in window && !reduceMotion) {
  const run = (el: HTMLElement) => {
    const m = (el.textContent ?? '').match(/^(\D*)(\d+)(.*)$/s);
    if (!m) return;
    const [, pre, num, post] = m;
    const target = parseInt(num, 10);
    const t0 = performance.now();
    const dur = 1400;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 4);
      el.textContent = `${pre}${Math.round(target * eased)}${post}`;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const cio = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          run(en.target as HTMLElement);
          cio.unobserve(en.target);
        }
      });
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => cio.observe(el));
}

export {};
