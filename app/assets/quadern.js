(() => {
  'use strict';

  const BASE = 'https://www.empresaiformacio.org';
  if (location.origin !== BASE || !location.pathname.startsWith('/sBid/')) return;
  if (window !== top || document.getElementById('qmbar')) return;

  const CSS = __CSS__;

  // Textos propios: en catalán si el móvil está en catalán, si no en castellano
  const LANG = /^ca\b/i.test(window.qmLang || navigator.language || '') ? 'ca' : 'es';
  const TEXT = {
    ca: {
      menu: 'Menú', mobile: 'Mòbil', saved: 'Hores desades', sent: 'Enviat',
      sentCheck: 'Enviat. Comprova el dia a l\u2019agenda',
      enter: 'Entra', title: 'Entra al teu quadern', show: 'Mostra', hide: 'Amaga',
      showPass: 'Mostra la contrasenya', hidePass: 'Amaga la contrasenya',
      note: 'App no oficial. Entres directament a empresaiformacio.org amb el teu compte de sempre.',
      details: 'Dades del dossier', hideDetails: 'Amaga les dades del dossier',
      settings: 'Configuració de l\u2019app'
    },
    es: {
      menu: 'Menú', mobile: 'Móvil', saved: 'Horas guardadas', sent: 'Enviado',
      sentCheck: 'Enviado. Comprueba el día en la agenda',
      enter: 'Entrar', title: 'Entra en tu cuaderno', show: 'Mostrar', hide: 'Ocultar',
      showPass: 'Mostrar la contraseña', hidePass: 'Ocultar la contraseña',
      note: 'App no oficial. Entras directamente en empresaiformacio.org con tu cuenta de siempre.',
      details: 'Datos del dossier', hideDetails: 'Ocultar los datos del dossier',
      settings: 'Ajustes de la app'
    }
  }[LANG];

  // qBid son iframes anidados: document > jspContainer > contentmain
  const outer = () => document.getElementById('jspContainer')?.contentDocument;
  const inner = () => outer()?.getElementById('contentmain')?.contentDocument;

  const seen = new WeakSet();
  const attached = new WeakSet();
  const edited = new WeakSet();
  const watched = new WeakSet();
  const systemDark = matchMedia('(prefers-color-scheme: dark)');

  let mobile = true;
  let dark = typeof window.qmDark === 'boolean' ? window.qmDark : systemDark.matches;
  let agendaUrl = '';

  const visible = el => el.getClientRects().length > 0;
  const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/\s+/g, ' ').trim();

  /* ---------- barra superior ---------- */

  const bar = document.createElement('div');
  bar.id = 'qmbar';
  document.body.append(bar);

  function barButton(text, action) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.onclick = action;
    bar.append(b);
    return b;
  }

  const menu = barButton('\u2630', () => outer()?.getElementById('sidebar')?.classList.toggle('qopen'));
  menu.setAttribute('aria-label', TEXT.menu);
  const title = barButton('Agenda', () => { forget(); goAgenda(); });
  title.className = 'qm-title';
  const toggle = barButton('Web', () => { forget(); mobile = !mobile; sync(); });

  function toast(text) {
    document.getElementById('qmtoast')?.remove();
    const t = document.createElement('div');
    t.id = 'qmtoast';
    t.setAttribute('role', 'status');
    t.textContent = text;
    document.body.append(t);
    setTimeout(() => t.remove(), 3500);
  }

  /* ---------- agenda ---------- */

  const agendaLink = () => [...outer()?.querySelectorAll('#sidebar a') || []]
    .find(a => /agenda$/i.test(a.textContent.trim()));

  function goAgenda() {
    const link = agendaLink();
    const frame = outer()?.getElementById('contentmain');
    if (link) link.click();
    else if (agendaUrl && frame) frame.contentWindow.location.href = agendaUrl;
    else history.back();
  }

  /* ---------- volver a la agenda al guardar ---------- */

  const SAVE = /(?:^|\s)(?:emmagatzemar|desar|guardar)$/;
  const OK = /(?:desa[td]|guarda[td]|emmagatzema[td]|registra[td]|actualitza[td]|modifica[td]|grava[td]|realitza[td]|realizad)[aeo]?s?\b/;
  const KO = /\b(?:errors?|incorrect[eao]s?|caduca(?:t|da|do)|obligatori[ao]?s?|invalid[ao]?s?|excedi[td][ao]?|supera(?:t|do|da)?|falt[ae]n?|fallo|failed)\b|\bno (?:s.ha|se ha|es pot|se puede|pot|puede)/;
  const NOTICES = '[role=alert],[role=status],[role=alertdialog],.ui-dialog,.alert,.toast,.error,.success,' +
    '.ui-state-error,.ui-state-highlight,.modal.in,.modal.show,.bootbox,.noty_text,.missatge,.message,.msg_ok,' +
    '[id*=missatge i],[id*=message i]';
  const ERRORS = '.has-error,.alert-danger,.alert-error,.ui-state-error,[aria-invalid=true]';
  const DIALOGS = '.ui-dialog,.modal.in,.modal.show,[role=alertdialog]';

  let saving = null;
  let timer = 0;

  const dayForm = d => d?.querySelector('#workingForm [id^=activitat] select');
  const hoursOf = d => [...d.querySelectorAll('[id^=activitat] select')].filter(s => s.id);
  const errorCount = d => d ? [...d.querySelectorAll(ERRORS)].filter(visible).length : 0;

  function notices() {
    const list = [];
    for (const d of [inner(), outer()]) {
      for (const el of d?.querySelectorAll(NOTICES) || []) {
        const text = visible(el) && el.innerText?.trim();
        if (text) list.push(normalize(text).slice(0, 450));
      }
    }
    return list;
  }

  function forget() {
    saving = null;
    clearInterval(timer);
  }

  function startSaving(d) {
    forget();
    saving = {
      doc: d,
      hours: hoursOf(d).map(s => [s.id, s.value]),
      notices: notices(),
      errors: errorCount(d),
      until: Date.now() + 30000,
      answered: 0,
      confirmed: false
    };
    timer = setInterval(checkSaved, 200);
  }

  function answer(ok) {
    if (!saving) return;
    if (ok) saving.answered = saving.answered || Date.now();
    else forget();
  }

  function heard(text) {
    if (!saving) return;
    const t = normalize(String(text));
    if (KO.test(t)) forget();
    else if (OK.test(t)) saving.confirmed = true;
  }

  function checkSaved() {
    if (!saving) return;
    if (Date.now() > saving.until || outer()?.getElementById('loginForm')) return forget();

    const d = inner();
    if (!d?.body || d.readyState !== 'complete' || !outer().getElementById('sidebar')) return;

    const reloaded = d !== saving.doc;
    const arrived = !!d.getElementById('monthView');
    for (const text of notices()) if (!saving.notices.includes(text)) heard(text);
    if (!saving) return;
    if (errorCount(d) > (reloaded ? 0 : saving.errors)) return forget();

    if (reloaded && !arrived && dayForm(d)) {
      // si vuelve el mismo día con otras horas es que no las ha guardado
      const now = new Map(hoursOf(d).map(s => [s.id, s.value]));
      if (saving.hours.some(([id, value]) => now.get(id) !== value)) return forget();
    }
    if (reloaded) answer(true);
    if (!saving.answered && !saving.confirmed) return;

    const dialog = [d, outer()].some(x => [...x.querySelectorAll(DIALOGS)].some(visible));
    if (dialog) return;
    if (!saving.confirmed && Date.now() - saving.answered < 700) return;

    const confirmed = saving.confirmed;
    forget();
    if (!arrived && window.qmBack === false) return toast(confirmed ? TEXT.saved : TEXT.sent);
    if (!arrived) goAgenda();
    toast(confirmed ? TEXT.saved : TEXT.sentCheck);
  }

  // Los avisos y peticiones de la propia página dicen si ha ido bien
  function listenPage(d) {
    const w = d.defaultView;
    if (!w || w.qmListening) return;
    w.qmListening = true;

    const alert = w.alert;
    w.alert = function (text) {
      heard(text);
      return alert.call(w, text);
    };
    const confirm = w.confirm;
    w.confirm = function (text) {
      const yes = confirm.call(w, text);
      if (!yes) forget();
      return yes;
    };

    const { open, send } = w.XMLHttpRequest.prototype;
    w.XMLHttpRequest.prototype.open = function (method, ...rest) {
      this.qmPost = /^post$/i.test(method);
      return open.call(this, method, ...rest);
    };
    w.XMLHttpRequest.prototype.send = function (...args) {
      if (saving && this.qmPost) {
        const current = saving;
        this.addEventListener('loadend', () => {
          if (saving !== current) return;
          let body = '';
          try { body = this.responseText; } catch { }
          const rejected = /"error"\s*:\s*"?true/i.test(body);
          answer(this.status >= 200 && this.status < 400 && !rejected);
        });
      }
      return send.apply(this, args);
    };
  }

  /* ---------- inicio de sesión ---------- */

  function improveLogin(d) {
    const form = d.getElementById('loginForm');
    if (!form || form.querySelector('.qm-eye')) return;

    const user = form.querySelector('[name=username]');
    const pass = form.querySelector('[name=password]');
    const enter = form.querySelector('button[onclick*=validarLogin]');
    if (!user || !pass || !enter) return;

    user.autocomplete = 'username';
    user.setAttribute('autocapitalize', 'none');
    user.setAttribute('autocorrect', 'off');
    user.spellcheck = false;
    user.enterKeyHint = 'next';
    pass.autocomplete = 'current-password';
    pass.enterKeyHint = 'go';
    enter.setAttribute('aria-label', TEXT.enter);
    enter.dataset.qmLabel = TEXT.enter;
    form.dataset.qmTitle = TEXT.title;

    const eye = d.createElement('button');
    eye.type = 'button';
    eye.className = 'qm-eye';
    eye.textContent = TEXT.show;
    eye.setAttribute('aria-label', TEXT.showPass);
    eye.onclick = () => {
      const show = pass.type === 'password';
      pass.type = show ? 'text' : 'password';
      eye.textContent = show ? TEXT.hide : TEXT.show;
      eye.setAttribute('aria-label', show ? TEXT.hidePass : TEXT.showPass);
    };
    pass.parentElement.classList.add('qm-pass');
    pass.after(eye);

    user.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); pass.focus(); }
    });
    pass.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); enter.click(); }
    });

    const note = d.createElement('p');
    note.className = 'qm-note';
    note.textContent = TEXT.note;
    form.append(note);
  }

  /* ---------- cada documento ---------- */

  function attach(d) {
    if (attached.has(d)) return;
    attached.add(d);
    improveLogin(d);
    if (d === inner()) listenPage(d);

    d.addEventListener('click', e => {
      if (!mobile) return;
      const b = e.target.closest?.('button,input[type=submit],input[type=button],.btn,a');
      if (!b) return;
      const text = normalize(b.textContent.trim() || b.value || '').replace(/^[^a-z]+/, '');
      const disabled = b.matches(':disabled,.disabled,[aria-disabled=true]');
      if (d === inner() && dayForm(d) && SAVE.test(text) && !disabled) startSaving(d);
      else if (!b.closest(DIALOGS) && (b.closest('#sidebar') || b.matches('a,.btn-danger'))) forget();
    }, true);

    for (const type of ['change', 'input']) {
      d.addEventListener(type, e => {
        if (!e.isTrusted) return;
        edited.add(d);
        forget();
      }, true);
    }
    d.addEventListener('invalid', forget, true);
  }

  const isCompact = () => window.qmCompact !== false;
  const CONTROLS = 'input:not([type=hidden]),select,textarea,button,.btn,.alert,img[title]';

  const MAX_HOURS = /^\s*(hores|horas)\s+m[aàá]xim/i;

  // La vista compacta empieza en «Hores màximes»: todo lo anterior se pliega
  function beforeMaxHours(d, hours) {
    const anchor = [...d.body.querySelectorAll('*')].find(el =>
      MAX_HOURS.test(el.textContent) && ![...el.children].some(c => MAX_HOURS.test(c.textContent)));
    if (!anchor || !(anchor.compareDocumentPosition(hours) & 4 || anchor.contains(hours))) return null;
    const found = [];
    for (let el = anchor; el.parentElement && el !== d.body; el = el.parentElement) {
      for (const sibling of el.parentElement.children) {
        if (sibling === el) break;
        if (!sibling.matches('script,style,.qm-expand') && sibling.innerText?.trim()) found.push(sibling);
      }
    }
    return { anchor: anchor.closest('.form-group,.row') || anchor, found };
  }

  // Bloques con datos del dossier (sin campos) que hay antes de las horas
  function dossierInfo(d, hours) {
    const found = [];
    const keep = el => /\b(data|fecha|hores|horas|total)\b/i.test(el.innerText) && el.innerText.length < 80;
    const collect = (el, depth) => {
      if (el.matches('script,style,.panel-heading,.card-header') || !el.innerText?.trim() || keep(el)) return;
      if (!el.matches(CONTROLS) && !el.querySelector(CONTROLS)) return found.push(el);
      if (depth < 3) for (const child of el.children) collect(child, depth + 1);
    };
    for (let el = hours; el && el.parentElement && el !== d.body; el = el.parentElement) {
      for (const sibling of el.parentElement.children) {
        if (sibling === el) break;
        collect(sibling, 0);
      }
    }
    return found;
  }

  function updateHours(d) {
    let minutes = 0;
    for (const select of d.querySelectorAll('#workingForm [id^=activitat] select')) {
      const text = select.selectedOptions[0]?.textContent || '';
      const time = text.match(/(\d+):(\d{2})/);
      if (time) minutes += time[1] * 60 + +time[2];
      select.closest('[id^=activitat]')?.classList.toggle('qm-filled', select.selectedIndex > 0);
    }
    const total = d.querySelector('.qm-total');
    if (total) total.textContent = `Total: ${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')} h`;
  }

  function tidyDay(d) {
    const first = dayForm(d);
    if (!first) return;
    const box = first.closest('.panel-body');
    if (box) {
      for (const el of box.children) {
        if (el.matches('.form-group') && !el.querySelector('input,select,textarea,button,a') &&
            /^\d+\.\s/.test(el.innerText.trim())) el.classList.add('qm-section');
      }
    }

    const footer = first.closest('.panel')?.querySelector('.panel-footer');
    if (footer && !footer.querySelector('.qm-total')) {
      const total = d.createElement('span');
      total.className = 'qm-total';
      footer.prepend(total);
      d.addEventListener('change', e => {
        if (e.target.closest?.('[id^=activitat]')) updateHours(d);
      });
    }
    updateHours(d);

    if (d.querySelector('.qm-expand')) return;
    const hours = first.closest('.panel') || box || first;
    const start = beforeMaxHours(d, hours);
    const extra = start ? start.found : dossierInfo(d, hours);
    if (!extra.length) return;

    const b = d.createElement('button');
    b.type = 'button';
    b.className = 'qm-expand';
    b.qmOpen = open => {
      for (const el of extra) el.classList.toggle('qm-info', !open);
      b.textContent = open ? TEXT.hideDetails : TEXT.details;
      b.setAttribute('aria-expanded', String(open));
      b.qmIsOpen = open;
    };
    b.onclick = () => b.qmOpen(!b.qmIsOpen);
    (start ? start.anchor : extra[0]).before(b);
    b.qmOpen(!isCompact());
  }

  /* ---------- agenda y modo oscuro ---------- */

  const DAY_COLORS = {
    '255,255,0': 'qm-baixa',
    '127,255,0': 'qm-festa',
    '251,196,196': 'qm-pendent',
    '220,20,60': 'qm-medica',
    '169,169,169': 'qm-info-day'
  };

  const rgba = text => (text.match(/[\d.]+/g) || [0, 0, 0, 0]).map(Number);

  function tidyLegend(d) {
    const old = d.querySelector('.my-legend:not(.qm-legend-old)');
    if (!old || !d.getElementById('monthView')) return;
    const days = [...old.querySelectorAll('*')]
      .map(el => DAY_COLORS[rgba(d.defaultView.getComputedStyle(el).backgroundColor).slice(0, 3)])
      .filter(Boolean);
    const labels = [];
    const walker = d.createTreeWalker(old, 4);
    while (walker.nextNode()) {
      const text = walker.currentNode.data.replace(/\s+/g, ' ').trim();
      if (text) labels.push(text);
    }
    if (!days.length || days.length !== labels.length) return;

    const legend = d.createElement('div');
    legend.className = 'qm-legend';
    labels.forEach((text, i) => {
      const item = d.createElement('span');
      const dot = d.createElement('i');
      dot.className = days[i];
      item.append(dot, text);
      legend.append(item);
    });
    old.classList.add('qm-legend-old');
    old.after(legend);
  }

  function luminance([r, g, b]) {
    const [x, y, z] = [r, g, b].map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
    return .2126 * x + .7152 * y + .0722 * z;
  }

  // qBid tiene muchos fondos blancos sueltos: en oscuro se buscan y se cambian uno a uno
  function darken(d) {
    const MARKS = ['qm-surface', 'qm-light-text', 'qm-dark-text'];
    for (const el of d.querySelectorAll(MARKS.map(m => '.' + m).join())) el.classList.remove(...MARKS);
    if (!mobile || !dark) return;

    const style = el => d.defaultView.getComputedStyle(el);
    const all = [...d.body.querySelectorAll('*')].filter(el =>
      !el.closest('#agendadiv,.qm-legend,.my-legend,svg,script,style') && visible(el));

    const pale = all.filter(el => {
      const [r, g, b, a = 1] = rgba(style(el).backgroundColor);
      return a > .5 && Math.min(r, g, b) > 200 && Math.max(r, g, b) - Math.min(r, g, b) < 12;
    });
    for (const el of pale) el.classList.add('qm-surface');

    const background = el => {
      for (; el; el = el.parentElement) {
        const c = rgba(style(el).backgroundColor);
        if ((c[3] ?? 1) > .5) return c;
      }
      return [15, 27, 35];
    };
    const marks = [];
    for (const el of all) {
      if (![...el.childNodes].some(n => n.nodeType === 3 && n.data.trim())) continue;
      const back = luminance(background(el));
      const text = luminance(rgba(style(el).color));
      const contrast = (Math.max(back, text) + .05) / (Math.min(back, text) + .05);
      if (contrast < 4) marks.push([el, back < .2 ? 'qm-light-text' : 'qm-dark-text']);
    }
    for (const [el, mark] of marks) el.classList.add(mark);
  }

  function watch(d) {
    if (watched.has(d)) return;
    watched.add(d);
    let wait = 0;
    new MutationObserver(() => {
      clearTimeout(wait);
      wait = setTimeout(() => { tidyLegend(d); darken(d); }, 80);
    }).observe(d.body, { childList: true, subtree: true });
  }

  function setViewport() {
    let meta = document.querySelector('meta[name=viewport]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'viewport';
      document.head.append(meta);
    }
    if (!meta.hasAttribute('data-qm')) meta.setAttribute('data-qm', meta.content || 'width=980');
    meta.content = mobile ? 'width=device-width, initial-scale=1, maximum-scale=5' : meta.getAttribute('data-qm');
  }

  function apply(d) {
    if (!d?.head || !d.body) return;
    let style = d.getElementById('qmstyle');
    if (!style) {
      style = d.createElement('style');
      style.id = 'qmstyle';
      style.textContent = CSS;
      d.head.append(style);
    }
    d.documentElement.classList.toggle('qm', mobile);
    d.documentElement.classList.toggle('qm-dark', mobile && dark);
    style.media = mobile ? 'all' : 'not all';
    attach(d);
    if (mobile) tidyDay(d);
    if (d === inner()) {
      if (mobile) tidyLegend(d);
      darken(d);
      watch(d);
    }
    for (const b of d.querySelectorAll('.qm-expand,.qm-eye,.qm-note,.qm-legend,.qm-total')) b.hidden = !mobile;
    if (d === document) setViewport();

    for (const f of d.querySelectorAll('iframe#jspContainer,iframe#contentmain')) {
      if (!seen.has(f)) {
        seen.add(f);
        f.addEventListener('load', sync);
      }
      try { apply(f.contentDocument); } catch { }
    }
  }

  function setupSidebar(side) {
    if (seen.has(side)) return;
    seen.add(side);
    const d = side.ownerDocument;
    const shade = d.createElement('div');
    shade.id = 'qmshade';
    shade.onclick = () => side.classList.remove('qopen');
    d.body.append(shade);
    for (const el of side.querySelectorAll('button,label,a,span,div')) {
      const text = el.textContent.replace(/^[^a-z]+/i, '').trim();
      if (!el.closest('#menu_items') && !el.querySelector('a,button,ul') && /^men[uú\\]/i.test(text)) {
        el.classList.add('qm-hide');
      }
    }
    const list = side.querySelector('#menu_items');
    if (window.qmApp && list) {
      const item = d.createElement('li');
      const link = d.createElement('a');
      link.href = '#';
      link.textContent = TEXT.settings;
      link.onclick = e => {
        e.preventDefault();
        location.href = 'quaderngo:configuracio';
      };
      item.append(link);
      // el último es siempre salir
      list.insertBefore(item, list.lastElementChild);
    }
    side.addEventListener('click', e => {
      if (e.target.closest('a:not([data-toggle]):not([data-bs-toggle])')) side.classList.remove('qopen');
    });
  }

  function sync() {
    const side = outer()?.getElementById('sidebar');
    if (side) setupSidebar(side);
    if (!mobile) side?.classList.remove('qopen');

    const month = !!inner()?.getElementById('monthView');
    if (month) {
      const url = inner().URL;
      if (url.startsWith(BASE + '/sBid/')) agendaUrl = url;
    }
    bar.className = mobile ? '' : 'qm-web';
    menu.hidden = !side || !mobile;
    title.hidden = !mobile;
    title.textContent = !side ? 'Quadern Go' : month ? 'Agenda' : '\u2039 Agenda';
    title.disabled = !side || month;
    toggle.textContent = mobile ? 'Web' : TEXT.mobile;
    apply(document);
    checkSaved();
  }

  // La app lo consulta antes de actualizarse
  window.qmBusy = () => !!saving || [outer(), inner()].some(d => d && edited.has(d));
  window.qmSetCompact = value => {
    window.qmCompact = value;
    for (const b of inner()?.querySelectorAll('.qm-expand') || []) b.qmOpen?.(!value);
  };
  window.qmSetDark = value => { dark = value; sync(); };
  if (typeof window.qmDark !== 'boolean') {
    systemDark.addEventListener('change', e => window.qmSetDark(e.matches));
  }

  // La barra se ve también en modo web, por eso va fuera de quadern.css
  const barStyle = document.createElement('style');
  barStyle.textContent = `
    #qmbar{position:fixed;inset:0 0 auto;height:50px;padding:0 6px;z-index:2147483647;display:flex;align-items:center;background:#10395a;color:#fff;box-sizing:border-box}
    #qmbar button{border:0;background:transparent;color:#fff;font:600 15px system-ui;padding:0 12px;height:46px;border-radius:10px}
    #qmbar button:active{background:#ffffff24}
    #qmbar button[hidden]{display:none}
    #qmbar .qm-title{flex:1;text-align:left;font-size:17px}
    #qmbar.qm-web{inset:auto 4px 4px auto;height:auto;padding:0;border-radius:12px}
    .qm-dark #qmbar{background:#0c1a24}
    #qmtoast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:13px 18px;border-radius:14px;background:#10395a;color:#fff;font:600 15px/1.35 system-ui;box-shadow:0 6px 22px #0005}
    .qm-dark #qmtoast{background:#d5efe9;color:#0a2b28}`;
  document.head.append(barStyle);

  sync();
})();
