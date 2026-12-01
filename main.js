// UnoClip tanıtım sitesi. Düz JS, kütüphane yok.
// - TR/EN: data-i18n (metin) ve data-i18n-html (küçük işaretli metin) anahtarları.
// - İndirme: DOWNLOADS boşken düğmeler "yakında" der; link gelince yalnızca burası değişir.
// - Açılış: 17 sn'lik örnek videonun tamamı zaman çizelgesinde; seçilen aralık döngüde oynar.
// - 16:9 → 9:16: kaydırdıkça kırpma penceresi daralır, 9:16'da TikTok / Reels / Shorts katmanları sırayla gelir.
// - Dikey kesit sekmesi: otomatik takip (çerçeve kişiyi izler) ya da elle takip (çerçeveyi sen sürüklersin).
(() => {
  'use strict';
  document.documentElement.classList.add('js');

  // Uygulama yayımlanınca buraya dosya linkleri gelir (ör. GitHub Releases).
  const DOWNLOADS = { mac: null, win: null };

  const $ = (id) => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  // Linear interpolation over [t, value] keyframes.
  const along = (keys, t) => {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      if (t <= keys[i][0]) { const [t0, v0] = keys[i - 1], [t1, v1] = keys[i]; return v0 + (v1 - v0) * (t - t0) / (t1 - t0); }
    }
    return keys[keys.length - 1][1];
  };
  const CROP = 9 / 16 / (16 / 9); // a 9:16 frame is 31.64 % of a 16:9 picture's width

  // ---------------------------------------------------------------- dil
  const EN = {
    skip: 'Skip to content',
    navFeatures: 'Features', navPrivacy: 'Privacy', navFaq: 'FAQ', navDownload: 'Download',
    pill: 'Mac and Windows · free · no account',
    strike: 'A 3-hour video',
    deco: 'You need 12 seconds of it.',
    sub: "Don't download the whole video. Pick the part, crop it, edit it; UnoClip downloads only that.",
    dlMac: 'Download for Mac', dlMacNote: 'Apple Silicon',
    dlWin: 'Download for Windows', dlWinNote: '64-bit',
    tick1: '5 MB', tick3a: 'No uploads', tick3b: '· your video never leaves your computer',
    hint: 'Drag the range below',
    picked: 'Selected', willDl: 'download', keys: '· <kbd>I</kbd> <kbd>O</kbd> and <kbd>Space</kbd> work too',
    dlPart: 'Download this part',
    sampleNote: 'Sample video: 19 seconds, 26.9 MB, AI-generated. The download size is worked out from this file.',
    gainsA: 'Not the whole thing.', gainsB: 'Just what you need.',
    gain1: 'Instead of an entire hours-long stream, only the part you picked is downloaded.',
    gain2s: '3 hours',
    gain2: 'No waiting for a full download: pick the range in the preview and cut right away.',
    gain3: 'Vertical cuts from wide video: the frame follows the person by itself.',
    morphA: 'Shoot wide.', morphB: 'Share in any ratio.',
    morphText: 'UnoClip turns a horizontal video into 1:1, 4:5 or 9:16 in one click. In vertical, you see where TikTok, Reels and Shorts put their buttons, so faces and text stay clear.',
    featEyebrow: 'Features', featA: 'More than a cut.', featB: 'It downloads ready to post.',
    fTrack: 'Vertical cut', fCaptions: 'Captions', fMontage: 'Montage', fEffects: 'Effects',
    fTrackText: 'Cut 9:16, 1:1 or 4:5 from a wide video. The phone on the right shows what you download.',
    fCaptionsText: 'Word-by-word captions in six styles, each speaker in their own colour. Coming soon with Pro.',
    fMontageText: 'Join ranges from different videos into one: here, a helicopter crash cut to a scream from another film. Coming soon with Pro.',
    fEffectsText: 'Colour isolate keeps the selected area in colour while the rest turns black and white. The drawn arrow and label point at the chosen object and follow it. Freeze and mark holds the picture for 1 second while the car is in the air. These and many more features are coming soon with Pro.',
    modeAuto: 'Auto-follow', modeHand: 'Follow by hand',
    modeAutoNote: 'The frame finds the person and follows them smoothly.',
    modeHandNote: 'Drag the frame left and right; UnoClip records the move and smooths it.',
    privEyebrow: 'Privacy', privA: 'Your video', privB: 'never leaves your computer.',
    p1t: 'No account', p1: 'No sign-up, no email, no login. Download, open, use.',
    p2t: 'No uploads', p2: 'Cutting, cropping and exporting happen on your own computer. No video goes to any server.',
    p3t: 'No cloud limits', p3: 'No minute quotas, no file size caps, no queues. As fast as your computer is.',
    faqA: 'Questions',
    q1: 'Is UnoClip free?', a1: 'Yes. Cutting, cropping, colour, sound and downloading are free. Extras such as captions, montage and effects are coming soon with Pro.',
    q2: 'Which computers does it run on?', a2: 'Apple Silicon Macs (M1 and later) and 64-bit Windows 10/11.',
    q3: 'Which videos can I open?', a3: 'Video and sound files on your computer, and links to videos on supported sites. Only use videos you own or have permission to use.',
    q4: 'Are my videos uploaded anywhere?', a4: 'No. Everything happens on your computer; your videos never reach us.',
    q5: 'I see a warning on first launch. Is it safe?', a5: "The app isn't signed with a paid certificate yet, so your system may warn you. On a Mac, right-click and choose Open; on Windows, More info › Run anyway.",
    finalA: 'Not all of it.', finalB: 'Just the part you pick.',
    legal: 'UnoClip is not affiliated with any video platform. Only use videos you own or have permission to use.',
    terms: 'Terms of Use', privacyPolicy: 'Privacy Policy', soonShort: '(coming soon)',
    credit: 'Some of the sample footage on this site is AI-generated and does not show real people.',
    creditTos: 'Tears of Steel © Blender Foundation · mango.blender.org · CC BY 3.0',
    dock: 'Only the part of the video you need.', dockBtn: 'Download free',
    soon: 'UnoClip is coming very soon. The download will be here.',
    title: 'UnoClip — Edit before you download',
    secShort: 'sec', play: 'Play', pause: 'Pause',
    cTos: 'Tears of Steel © Blender Foundation · CC BY 3.0',
    cAi: 'AI-generated sample footage',
    cBoth: 'AI-generated footage + Tears of Steel © Blender Foundation · CC BY 3.0',
  };
  const TR_UI = {
    soon: 'UnoClip çok yakında burada olacak. İndirme bağlantısı bu düğmeye gelecek.', secShort: 'sn',
    title: 'UnoClip — İndirmeden önce düzenle', play: 'Oynat', pause: 'Durdur',
    modeAutoNote: 'Çerçeve kişiyi kendisi bulur ve yumuşakça izler.',
    modeHandNote: 'Çerçeveyi sağa sola sürükle; UnoClip hareketi kaydeder ve yumuşatır.',
    cTos: 'Tears of Steel © Blender Foundation · CC BY 3.0',
    cAi: 'Yapay zekâ ile üretilmiş örnek görüntü',
    cBoth: 'Yapay zekâ görüntüsü + Tears of Steel © Blender Foundation · CC BY 3.0',
  };
  const original = new Map(); // element → Turkish text/HTML as written in the page
  let lang = 'tr';
  const t = (k) => (lang === 'en' ? EN[k] : TR_UI[k]) ?? k;

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'tr';
    document.documentElement.lang = lang;
    document.title = t('title');
    for (const el of document.querySelectorAll('[data-i18n], [data-i18n-html]')) {
      const html = el.hasAttribute('data-i18n-html');
      const key = el.getAttribute(html ? 'data-i18n-html' : 'data-i18n');
      if (!original.has(el)) original.set(el, html ? el.innerHTML : el.textContent);
      const value = lang === 'en' ? EN[key] : original.get(el);
      if (value == null) continue;
      if (html) el.innerHTML = value; else el.textContent = value;
    }
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('unoclip.site.lang', lang); } catch { /* private mode */ }
    updateCut();
    syncPlayButton();
    refreshCounts();
    syncFeature();
  }
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  // ---------------------------------------------------------------- indirme
  const os = (() => {
    const p = (navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || '').toLowerCase();
    if (p.includes('win')) return 'win';
    if (p.includes('mac')) return 'mac';
    return null;
  })();
  if (os === 'win') document.querySelectorAll('.ctas').forEach((c) => {
    const win = c.querySelector('[data-dl="win"]'), mac = c.querySelector('[data-dl="mac"]');
    if (win && mac) { win.classList.remove('btn-ghost'); mac.classList.add('btn-ghost'); c.prepend(win); }
  });
  let toastTimer;
  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3800);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-dl]');
    if (!b) return;
    const which = b.dataset.dl === 'auto' ? (os || 'mac') : b.dataset.dl;
    const url = DOWNLOADS[which];
    if (url) location.href = url; else toast(t('soon'));
  });

  // ---------------------------------------------------------------- açılış: 17 sn'lik videodan kes
  const SOURCE_MB = 26.9; // the original file the sample came from
  const tl = $('tl'), sel = $('sel'), ph = $('ph'), video = $('heroVideo'), frame = $('frame916'), playBtn = $('playBtn');
  let DUR = 19.04;
  let a = 3 / DUR * 100, b = 15 / DUR * 100, p = a, drag = null;
  let userPaused = reduce;
  const fmt = (s) => { s = Math.max(0, s); const m = Math.floor(s / 60); return `${String(m).padStart(2, '0')}:${(s - m * 60).toFixed(1).padStart(4, '0')}`; };
  const nf = (d = 0) => new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'tr-TR', { maximumFractionDigits: d, minimumFractionDigits: d });
  // Where the woman is (centre of the 9:16 frame, 0–1) as she walks, turns and gets into the car.
  const HERO_PATH = [[0, .5], [9, .5], [10.5, .62], [11.5, .66], [12, .67], [13.5, .7], [14.2, .77], [15, .75], [15.6, .6], [16.5, .55], [17.5, .5], [19.1, .5]];

  function updateCut() {
    sel.style.left = a + '%';
    sel.style.width = (b - a) + '%';
    ph.style.left = p + '%';
    const s0 = DUR * a / 100, s1 = DUR * b / 100, d = s1 - s0;
    $('selTc').textContent = `${fmt(s0)} → ${fmt(s1)}`;
    $('dur').textContent = `${nf(1).format(d)} ${t('secShort')}`;
    $('size').textContent = `≈ ${nf(d < 3 ? 1 : 0).format(SOURCE_MB * d / DUR)} MB`;
    $('tcNow').textContent = fmt(DUR * p / 100);
    $('tcAll').textContent = fmt(DUR);
    $('hl').setAttribute('aria-valuenow', String(Math.round(a)));
    $('hr').setAttribute('aria-valuenow', String(Math.round(b)));
    $('hl').setAttribute('aria-valuetext', fmt(s0));
    $('hr').setAttribute('aria-valuetext', fmt(s1));
  }
  function renderTicks() {
    const box = $('ticks');
    let html = '';
    for (let s = 0; s <= Math.floor(DUR); s += 1) {
      if (s % 5 && s !== Math.floor(DUR)) continue;
      html += `<span style="left:${(s / DUR * 100).toFixed(2)}%">${s}${lang === 'en' ? 's' : ' sn'}</span>`;
    }
    box.innerHTML = html;
  }
  const from = () => DUR * a / 100, to = () => DUR * b / 100;
  function seekIntoRange() {
    if (!video.duration) return;
    if (video.currentTime < from() || video.currentTime > to()) video.currentTime = from();
  }
  function syncPlayButton() {
    const paused = video.paused;
    playBtn.classList.toggle('paused', paused);
    playBtn.setAttribute('aria-label', t(paused ? 'play' : 'pause'));
  }
  function togglePlay() {
    if (video.paused) { userPaused = false; seekIntoRange(); video.play().catch(() => {}); }
    else { userPaused = true; video.pause(); }
  }
  playBtn.addEventListener('click', togglePlay);
  video.addEventListener('play', syncPlayButton);
  video.addEventListener('pause', syncPlayButton);

  const pct = (e) => { const r = tl.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width * 100, 0, 100); };
  const MIN = 0.5 / DUR * 100; // half a second
  tl.addEventListener('pointerdown', (e) => {
    const x = pct(e);
    if (e.target.id === 'hl') drag = 'l';
    else if (e.target.id === 'hr') drag = 'r';
    else if (x > a && x < b) drag = { m: x, a, b };
    else drag = Math.abs(x - a) < Math.abs(x - b) ? 'l' : 'r';
    tl.setPointerCapture(e.pointerId);
    document.querySelector('.hint')?.classList.add('gone');
    move(e);
  });
  function move(e) {
    if (!drag) return;
    const x = pct(e);
    if (drag === 'l') { a = Math.min(x, b - MIN); p = a; }
    else if (drag === 'r') { b = Math.max(x, a + MIN); p = b; }
    else { const w = drag.b - drag.a; a = clamp(drag.a + x - drag.m, 0, 100 - w); b = a + w; p = a; }
    updateCut();
    if (video.duration) video.currentTime = DUR * p / 100; // scrub: the picture follows the handle
  }
  tl.addEventListener('pointermove', move);
  const end = () => { if (!drag) return; drag = null; p = a; seekIntoRange(); if (video.duration) video.currentTime = from(); };
  tl.addEventListener('pointerup', end);
  tl.addEventListener('pointercancel', end);
  const arrows = (side) => (e) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const d = (e.key === 'ArrowLeft' ? -1 : 1) * (e.shiftKey ? 1 : 0.1) / DUR * 100; // 0.1 s, or 1 s with Shift
    if (side === 'l') a = clamp(a + d, 0, b - MIN); else b = clamp(b + d, a + MIN, 100);
    p = a; updateCut(); seekIntoRange();
  };
  $('hl').addEventListener('keydown', arrows('l'));
  $('hr').addEventListener('keydown', arrows('r'));
  // I / O set start / end at the playhead and Space plays / pauses, like in the app.
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input, textarea, select, button, summary, [role="slider"], [role="tab"]')) return;
    const k = e.key.toLowerCase();
    if (k === 'i') { a = Math.min(p, b - MIN); updateCut(); seekIntoRange(); }
    else if (k === 'o') { b = Math.max(p, a + MIN); updateCut(); }
    else if (e.key === ' ' && heroOnScreen) { e.preventDefault(); togglePlay(); }
  });
  function tick() {
    if (video.duration && !drag) {
      if (!video.paused && (video.currentTime >= to() || video.currentTime < from() - 0.05)) video.currentTime = from();
      p = clamp(video.currentTime / DUR * 100, 0, 100);
      ph.style.left = p + '%';
      $('tcNow').textContent = fmt(video.currentTime);
    }
    if (video.duration) frame.style.left = (clamp(along(HERO_PATH, video.currentTime) - CROP / 2, 0, 1 - CROP) * 100) + '%';
    requestAnimationFrame(tick);
  }
  video.addEventListener('loadedmetadata', () => {
    DUR = video.duration || DUR;
    a = 3 / DUR * 100; b = 15 / DUR * 100; p = a;
    renderTicks(); updateCut(); seekIntoRange();
  });
  renderTicks();
  requestAnimationFrame(tick);

  // Play the hero only while it's on screen (and not paused by the visitor).
  let heroOnScreen = true;
  const app = $('app');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => es.forEach((x) => {
      heroOnScreen = x.isIntersecting;
      if (!reduce) app.classList.toggle('on', x.intersectionRatio > 0.35);
      if (x.isIntersecting && !userPaused) video.play().catch(() => {});
      else if (!x.isIntersecting) video.pause();
    }), { threshold: [0, 0.35, 0.7] }).observe(app);
  } else if (!userPaused) video.play().catch(() => {});
  if (reduce) app.classList.add('on');

  // Sticky download bar once the hero's own buttons are off screen.
  const dock = $('dockbar');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([x]) => {
      const show = !x.isIntersecting && x.boundingClientRect.top < 0;
      dock.classList.toggle('show', show);
      dock.setAttribute('aria-hidden', String(!show));
      dock.querySelector('button').tabIndex = show ? 0 : -1;
    }).observe($('heroCtas'));
  }

  // Count up the gain numbers when they come into view (they rest at their final value).
  const counts = [...document.querySelectorAll('.count')];
  function suffix(el) { return el.dataset[lang === 'en' ? 'suffixEn' : 'suffixTr'] ?? el.dataset.suffix ?? ''; }
  function refreshCounts() { counts.forEach((el) => { el.textContent = el.dataset.to + suffix(el); }); }
  // Each number counts down from where it started ("4.300 MB" → "5 MB") once the cards are well
  // inside the screen (above the sticky download bar), and plays again each time they come back.
  const anim = new WeakMap();
  function countDown(el) {
    cancelAnimationFrame(anim.get(el));
    const target = Number(el.dataset.to), startV = Number(el.dataset.from || target * 40), t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 1600), e = 1 - Math.pow(1 - k, 4);
      el.textContent = nf().format(Math.round(startV + (target - startV) * e)) + suffix(el);
      if (k < 1) anim.set(el, requestAnimationFrame(step));
    };
    anim.set(el, requestAnimationFrame(step));
  }
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((x) => {
      if (x.isIntersecting && !x.target.dataset.shown) { x.target.dataset.shown = '1'; countDown(x.target); }
      else if (!x.isIntersecting && x.boundingClientRect.top > innerHeight * 0.5) delete x.target.dataset.shown; // left below: play again next time
    }), { rootMargin: '0px 0px -32% 0px', threshold: 0 });
    counts.forEach((el) => io.observe(el));
  }

  // ---------------------------------------------------------------- 16:9 → 9:16, sonra platform katmanları
  const morph = $('morph'), box = $('morphBox'), crop = $('morphCrop'), label = $('ratioLabel');
  const bg = box.querySelector('.morph-bg'), fg = box.querySelector('.morph-fg');
  const safe = $('safe'), safeName = $('safeName');
  const wide = matchMedia('(min-width: 861px)');
  let SAFE = null; // filled from safezone.js (the same drawings the app uses)
  import('./safezone.js').then((m) => { SAFE = m; morphStep(); }).catch(() => {});
  const PLATFORMS = ['tiktok', 'reels', 'shorts'];
  let platformIdx = -1, platformTimer = null;
  function showPlatform(i) {
    if (!SAFE) return;
    platformIdx = i % PLATFORMS.length;
    const key = PLATFORMS[platformIdx];
    safe.classList.remove('on'); safeName.classList.remove('on');
    setTimeout(() => {
      safe.innerHTML = SAFE.safeZoneSvg(key);
      safeName.textContent = SAFE.SAFE_ZONES[key].label;
      safe.classList.add('on'); safeName.classList.add('on');
    }, platformIdx === 0 && !safe.innerHTML ? 0 : 250);
  }
  function platformsOn(on) {
    if (on && !platformTimer) {
      showPlatform(0);
      if (!reduce) platformTimer = setInterval(() => showPlatform(platformIdx + 1), 2200);
    } else if (!on && platformTimer !== null) {
      clearInterval(platformTimer); platformTimer = null; platformIdx = -1;
      safe.classList.remove('on'); safeName.classList.remove('on');
    } else if (!on) { safe.classList.remove('on'); safeName.classList.remove('on'); }
  }
  // The crop ratios the app offers, widest first; the frame stops at each one for a moment.
  // w = frame width as a share of the 16:9 box.
  const STOPS = [['16:9', 16 / 9], ['1:1', 1], ['4:5', 4 / 5], ['9:16', 9 / 16]].map(([name, r]) => ({ name, w: r / (16 / 9) }));
  // Scroll plan (0–1): hold 16:9, then for each next ratio a move and a hold; the last hold runs to the end.
  const LEAD = 0.06, MOVE = 0.15, HOLD = 0.1;
  function morphAt(k) {
    if (k < LEAD) return { w: STOPS[0].w, stop: 0 };
    let t = LEAD;
    for (let i = 1; i < STOPS.length; i++) {
      if (k < t + MOVE) {
        const p = (k - t) / MOVE, e = p * p * (3 - 2 * p);
        return { w: STOPS[i - 1].w + (STOPS[i].w - STOPS[i - 1].w) * e, stop: -1, near: p < 0.5 ? i - 1 : i };
      }
      t += MOVE;
      if (i === STOPS.length - 1 || k < t + HOLD) return { w: STOPS[i].w, stop: i };
      t += HOLD;
    }
    return { w: STOPS[STOPS.length - 1].w, stop: STOPS.length - 1 };
  }
  function morphStep() {
    box.style.setProperty('--boxw', box.clientWidth + 'px');
    let m = { w: STOPS[STOPS.length - 1].w, stop: STOPS.length - 1 };
    if (wide.matches && !reduce) {
      const r = morph.getBoundingClientRect();
      const total = morph.offsetHeight - innerHeight;
      m = morphAt(clamp(-r.top / Math.max(1, total), 0, 1));
    }
    box.style.setProperty('--w', (m.w * 100) + '%');
    crop.classList.toggle('hit', m.stop >= 0); // lime while the frame sits on one of the app's ratios
    label.textContent = STOPS[m.stop >= 0 ? m.stop : m.near].name;
    label.classList.toggle('hit', m.stop >= 0);
    platformsOn(m.stop === STOPS.length - 1);
  }
  addEventListener('scroll', morphStep, { passive: true });
  addEventListener('resize', morphStep);
  morphStep();
  // Keep the sharp video inside the frame in step with the dimmed one behind it.
  bg.addEventListener('timeupdate', () => { if (Math.abs(fg.currentTime - bg.currentTime) > 0.12) fg.currentTime = bg.currentTime; });

  // ---------------------------------------------------------------- özellik sekmeleri
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const fv = $('featVideo'), stage = $('featStage'), panel = $('featPanel');
  const cutFrame = $('cutFrame'), phoneVideo = $('cutPhoneVideo'), phone = $('cutPhone');
  const TEXT_TR = {
    fTrack: 'Yatay videodan 9:16, 1:1 ya da 4:5 kesit. Sağdaki telefon, indireceğin hâli gösterir.',
    fCaptions: 'Kelime kelime altyazı, altı stil, her konuşan kendi renginde. Pro ile yakında.',
    fMontage: 'Farklı videolardaki aralıkları tek videoda birleştir: burada bir helikopter kazası, başka bir filmdeki çığlığa kesiliyor. Pro ile yakında.',
    fEffects: 'Renk ayırma seçili alanı renkli bırakır, geri kalan kısım siyah beyaz olur. Çizim ok ve etiket belirlenen nesneyi gösterir ve takip eder. Dondur ve işaretle, araba havadayken görüntüyü 1 saniye durdurur. Bunlar ve daha birçok özellik Pro ile yakında.',
  };
  const CREDIT = { tos: 'cTos', ai: 'cAi', both: 'cBoth' };
  // The man on the bridge: centre of the 9:16 frame (0–1) over the 8-second clip.
  const BRIDGE_PATH = [[0, .42], [1, .41], [1.5, .45], [2, .43], [2.5, .41], [3, .42], [4, .41], [4.5, .42], [5, .44], [5.5, .47], [6, .47], [7, .46], [8, .46]];
  let current = tabs[0], mode = 'auto', handX = .42 - CROP / 2, handDrag = null;
  function syncFeature() {
    const key = current.dataset.i18n;
    $('featName').textContent = lang === 'en' ? EN[key] : current.textContent;
    $('featText').textContent = lang === 'en' ? EN[key + 'Text'] : TEXT_TR[key];
    $('featTag').hidden = !current.dataset.pro;
    $('featCredit').textContent = t(CREDIT[current.dataset.credit] || 'cAi');
    $('modeNote').textContent = t(mode === 'auto' ? 'modeAutoNote' : 'modeHandNote');
  }
  function pick(tab, focus) {
    current = tab;
    tabs.forEach((x) => { x.setAttribute('aria-selected', String(x === tab)); x.tabIndex = x === tab ? 0 : -1; });
    panel.setAttribute('aria-labelledby', tab.id);
    const cut = tab.id === 't-track';
    stage.classList.toggle('cut', cut);
    panel.classList.toggle('is-cut', cut);
    if (fv.getAttribute('src') !== tab.dataset.src) { fv.src = tab.dataset.src; if (!reduce) fv.play().catch(() => {}); }
    syncFeature();
    if (focus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.tabIndex = i ? -1 : 0;
    tab.addEventListener('click', () => pick(tab));
    tab.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });
  // Auto-follow vs follow by hand.
  document.querySelectorAll('#cutModes button').forEach((btn) => btn.addEventListener('click', () => {
    mode = btn.dataset.mode;
    document.querySelectorAll('#cutModes button').forEach((x) => x.setAttribute('aria-pressed', String(x === btn)));
    stage.classList.toggle('hand', mode === 'hand');
    if (mode === 'hand') { handX = frameLeft(); stage.classList.remove('touched'); }
    syncFeature();
  }));
  let lastLeft = .42 - CROP / 2;
  const frameLeft = () => lastLeft;
  const stagePct = (e) => { const r = stage.getBoundingClientRect(); return (e.clientX - r.left) / r.width; };
  cutFrame.addEventListener('pointerdown', (e) => {
    if (mode !== 'hand') return;
    handDrag = { x: stagePct(e), left: handX };
    cutFrame.setPointerCapture(e.pointerId);
    stage.classList.add('dragging', 'touched');
  });
  cutFrame.addEventListener('pointermove', (e) => {
    if (!handDrag) return;
    handX = clamp(handDrag.left + stagePct(e) - handDrag.x, 0, 1 - CROP);
  });
  const handEnd = () => { handDrag = null; stage.classList.remove('dragging'); };
  cutFrame.addEventListener('pointerup', handEnd);
  cutFrame.addEventListener('pointercancel', handEnd);
  cutFrame.addEventListener('keydown', (e) => {
    if (mode !== 'hand' || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault(); handX = clamp(handX + (e.key === 'ArrowLeft' ? -0.02 : 0.02), 0, 1 - CROP); stage.classList.add('touched');
  });
  function featTick() {
    if (stage.classList.contains('cut') && fv.duration) {
      const target = mode === 'auto' ? clamp(along(BRIDGE_PATH, fv.currentTime) - CROP / 2, 0, 1 - CROP) : handX;
      lastLeft += (target - lastLeft) * (mode === 'auto' ? 0.25 : 0.35); // smoothed, like the app
      cutFrame.style.left = (lastLeft * 100) + '%';
      // The phone preview sits on the side the frame isn't on.
      const right = lastLeft + CROP / 2 > 0.56, left = lastLeft + CROP / 2 < 0.5;
      if (right) phone.classList.add('left'); else if (left) phone.classList.remove('left');
      phoneVideo.style.objectPosition = `${(lastLeft / (1 - CROP)) * 100}% 50%`;
      if (Math.abs(phoneVideo.currentTime - fv.currentTime) > 0.12) phoneVideo.currentTime = fv.currentTime;
    }
    requestAnimationFrame(featTick);
  }
  requestAnimationFrame(featTick);
  pick(tabs[0]);
  if (reduce) document.querySelectorAll('video[autoplay]').forEach((v) => { v.removeAttribute('autoplay'); v.pause(); });

  // ---------------------------------------------------------------- başlangıç
  let saved = null;
  try { saved = localStorage.getItem('unoclip.site.lang'); } catch { /* ignore */ }
  setLang(saved || ((navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en'));
})();
