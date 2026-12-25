  /* ===== 文字の正規化 ===== */
  function normJa(s) {
    s = (s || '').normalize('NFKC').toLowerCase();
    s = s.replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); });
    return s.replace(/[\s\-ー・、。,.!?！？「」『』()（）]/g, '');
  }
  function normEn(s) {
    s = (s || '').normalize('NFKC').toLowerCase().replace(/[^a-z0-9\-]+/g, ' ');
    return ' ' + s.replace(/\s+/g, ' ').trim() + ' ';
  }
  function bigrams(s) {
    var r = {};
    for (var i = 0; i < s.length - 1; i++) r[s.substr(i, 2)] = 1;
    return r;
  }
  var idx = {};
  function index(lang) {
    if (idx[lang]) return idx[lang];
    var en = lang === 'en';
    idx[lang] = QA.map(function (x) {
      var kws = (x.kw[lang] || []).map(function (k) { return en ? normEn(k).trim() + (/ $/.test(k) ? ' ' : '') : normJa(k); })
        .filter(function (k) { return k.length >= 2; });
      return { x: x, kw: kws, nq: en ? normEn(x.q[lang]) : normJa(x.q[lang]) };
    });
    return idx[lang];
  }
  function search(text, lang) {
    var en = lang === 'en';
    var t = en ? normEn(text) : normJa(text);
    if (!t.trim()) return [];
    var tb = bigrams(t);
    var res = index(lang).map(function (o) {
      var sc = 0;
      o.kw.forEach(function (k) {
        var hit = en ? t.indexOf(' ' + k) >= 0 : t.indexOf(k) >= 0;
        if (hit) sc += 2 + Math.min(k.length, 4);
      });
      var qb = bigrams(o.nq), h = 0, n = 0;
      for (var b in qb) { n++; if (tb[b]) h++; }
      if (n) sc += (h / n) * (en ? 4 : 6);
      return { x: o.x, s: sc };
    }).filter(function (r) { return r.s >= 3; });
    res.sort(function (a, b) { return b.s - a.s; });
    return res.slice(0, 3);
  }

  /* ===== 状態 ===== */
  var MODE = (function () {
    var m = (document.currentScript && document.currentScript.getAttribute('data-mode')) || '';
    if (!m) { try { m = new URLSearchParams(location.search).get('mode') || ''; } catch (e) {} }
    return m === 'tablet' ? 'tablet' : 'site';
  })();
  var TAB = MODE === 'tablet';
  var IDLE_MS = 120000; /* タブレット：操作がないと最初の画面に戻るまでの時間 */

  function readyLang(id) { return LANGS.some(function (l) { return l.id === id && l.ready; }); }
  function detectLang() {
    try { var saved = localStorage.getItem('oneChatLang'); if (saved && readyLang(saved)) return saved; } catch (e) {}
    var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || 'ja').toLowerCase();
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('zh') === 0 && readyLang('zh')) return 'zh';
    if (nav.indexOf('ko') === 0 && readyLang('ko')) return 'ko';
    return 'en';
  }
  var L = TAB ? 'ja' : detectLang();
  function U(key) { return (UI[L] && UI[L][key] !== undefined) ? UI[L][key] : UI.en[key]; }
  function fill(s) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) { return CONF[k] !== undefined ? CONF[k] : m; });
  }

  /* ===== 画面 ===== */
  var host = document.createElement('div');
  host.id = 'one-chatbot';
  document.body.appendChild(host);
  var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
  var T = CONF.teal, B = CONF.brown;

  var css = '' +
    ':host{all:initial}' +
    '*{box-sizing:border-box;font-family:"Hiragino Maru Gothic ProN","Hiragino Sans","Noto Sans JP","Noto Sans TC","Noto Sans KR","Yu Gothic",Meiryo,sans-serif;letter-spacing:.02em}' +
    'button{font:inherit}' +
    /* 右下の「チャットで相談」ボタン */
    '.btn{position:fixed;right:20px;bottom:24px;z-index:2147483000;display:flex;align-items:center;gap:10px;height:66px;padding:0 22px 0 8px;border:0;border-radius:64px;background:' + T + ';color:#fff;cursor:pointer;box-shadow:0 6px 18px rgba(48,34,34,.22);transition:transform .2s}' +
    '.btn::after{content:"";position:absolute;right:34px;bottom:-11px;border-style:solid;border-width:12px 0 0 14px;border-color:' + T + ' transparent transparent transparent}' +
    '.btn:hover{transform:translateY(-2px)}' +
    '.btn .av{width:52px;height:52px;border:3px solid #fff}' +
    '.bt{display:flex;flex-direction:column;align-items:flex-start;line-height:1.25;text-shadow:0 1px 2px rgba(0,0,0,.18)}' +
    '.bt b{font-size:17px;font-weight:700}' +
    '.bt small{font-size:11.5px;font-weight:400;letter-spacing:.03em;margin-top:2px;display:flex;align-items:center;gap:4px}' +
    '.gl{width:13px;height:13px;flex:none}.cv{width:12px;height:12px;flex:none}' +
    '.btn.hide{display:none}' +
    'button:focus-visible{outline:3px solid ' + B + ';outline-offset:2px}' +
    /* ウィンドウ */
    '.win{position:fixed;right:20px;bottom:24px;z-index:2147483001;width:370px;height:min(620px,calc(100vh - 48px));background:#fdf9f3;border-radius:16px;box-shadow:0 12px 40px rgba(48,34,34,.28);display:none;flex-direction:column;overflow:hidden}' +
    '.win.open{display:flex}' +
    '.hd{background:' + T + ';color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px}' +
    '.hd .tt{font-size:16px;flex:1;font-weight:700;line-height:1.3;min-width:0}' +
    '.hd .tt span,.hd small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.hd small{font-size:11.5px;font-weight:400;opacity:.95}' +
    '.hd .av{width:42px;height:42px}' +
    '.ib{background:rgba(255,255,255,.18);border:0;color:#fff;border-radius:64px;padding:0 10px;height:34px;font-size:12.5px;font-weight:700;cursor:pointer;white-space:nowrap;display:flex;align-items:center;gap:4px;flex:none}' +
    '.ib .gl{width:15px;height:15px}' +
    '.ib:hover{background:rgba(255,255,255,.3)}' +
    '.ib:focus-visible,.x:focus-visible{outline:3px solid #fff;outline-offset:1px}' +
    '.x{background:none;border:0;color:#fff;font-size:26px;line-height:1;cursor:pointer;width:40px;height:40px;margin:-8px -6px -8px 0}' +
    '.log{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:10px}' +
    '.av{flex:none;width:38px;height:38px;border-radius:50%;overflow:hidden;background:' + CONF.beige + ';color:' + B + ';display:flex;align-items:center;justify-content:center;font-weight:700;border:2px solid #fff;box-shadow:0 1px 3px rgba(48,34,34,.15)}' +
    '.av img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.av.hide{visibility:hidden;height:0}' +
    '.row{display:flex;gap:8px;align-items:flex-start;align-self:flex-start;max-width:92%}' +
    '.nm{font-size:11.5px;color:#7a6a62;margin:0 0 2px 2px}' +
    '.m{padding:10px 13px;border-radius:8px;font-size:14.5px;line-height:1.7;white-space:pre-wrap;word-break:break-word;color:' + CONF.ink + '}' +
    '.bot{background:#fff;border:1px solid #efe3d2;border-top-left-radius:2px}' +
    '.me{background:' + T + ';color:#fff;align-self:flex-end;max-width:86%;border-top-right-radius:2px}' +
    '.bot a{color:#1f8f90;font-weight:700}' +
    '.chips{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;margin-left:46px;max-width:calc(96% - 46px)}' +
    '.chip{border:1.5px solid ' + T + ';background:#fff;color:' + B + ';border-radius:64px;padding:8px 14px;font-size:13.5px;cursor:pointer;text-align:left;min-height:38px}' +
    '.chip:not(:disabled):hover{background:' + T + ';color:#fff}' +
    '.chip.sub{border-color:#cdbfae;color:#6b5d55}' +
    '.chip:disabled{opacity:.45;cursor:default}' +
    '.typing{display:flex;gap:5px;align-items:center;padding:14px 16px}' +
    '.typing i{width:7px;height:7px;border-radius:50%;background:' + T + ';opacity:.35;display:block}' +
    '@media(prefers-reduced-motion:no-preference){.typing i{animation:dot 1s infinite}.typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}.m,.chips{animation:fi .25s ease}}' +
    '@keyframes dot{0%,60%,100%{opacity:.35;transform:none}30%{opacity:1;transform:translateY(-3px)}}' +
    '@keyframes fi{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}' +
    '.ft{display:flex;gap:8px;padding:10px;background:#fff;border-top:1px solid #efe3d2}' +
    '.nt{margin:0;padding:0 12px 9px;background:#fff;font-size:11px;line-height:1.5;color:#7d8a91}.nt:empty{display:none}.tab .nt{font-size:13px;padding:0 max(24px,calc((100% - 860px)/2)) 12px}' +
    '.in{flex:1;border:1.5px solid #ddd0bf;border-radius:8px;padding:10px 12px;font-size:16px;outline:none;min-width:0;color:' + CONF.ink + '}' +
    '.in:focus{border-color:' + T + '}' +
    '.send{border:0;background:' + T + ';color:#fff;border-radius:64px;padding:0 18px;font-size:14px;font-weight:700;cursor:pointer;min-height:44px}' +
    /* 言語選択画面 */
    '.lang{position:absolute;inset:0;background:#fdf9f3;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;z-index:2}' +
    '.lang.show{display:flex}' +
    '.lang .av{width:96px;height:96px;border-width:4px}' +
    '.lang h2{margin:4px 0 0;font-size:24px;color:' + B + ';line-height:1.3}' +
    '.lang p{margin:0 0 6px;color:#6b5d55;font-size:14px;line-height:1.6}' +
    '.lgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:420px}' +
    '.lb{border:2px solid ' + T + ';background:#fff;color:' + B + ';border-radius:14px;padding:14px 10px;font-size:17px;font-weight:700;cursor:pointer;min-height:64px}' +
    '.lb:not(:disabled):hover,.lb.cur{background:' + T + ';color:#fff}' +
    '.lb small{display:block;font-size:11.5px;font-weight:400;margin-top:2px}' +
    '.lb:disabled{border-color:#ddd0bf;color:#a99a90;cursor:default}' +
    '.lx{position:absolute;top:10px;right:10px;background:none;border:0;font-size:26px;color:#6b5d55;cursor:pointer;width:44px;height:44px}' +
    '.win{position:fixed}' +
    '.body{position:relative;flex:1;display:flex;flex-direction:column;min-height:0}' +
    '@media(max-width:520px){.win{right:0;bottom:0;width:100%;height:100%;border-radius:0}.btn{right:12px;bottom:16px;height:58px;padding:0 16px 0 6px}.btn .av{width:46px;height:46px}.bt b{font-size:15px}.bt small{font-size:11px}}' +
    /* タブレット用（全画面・大きい文字） */
    '.tab .win{inset:0;width:100%;height:100%;border-radius:0;box-shadow:none}' +
    '.tab .hd{padding:16px 24px}' +
    '.tab .hd .tt{font-size:21px}.tab .hd small{font-size:13.5px}.tab .hd .av{width:52px;height:52px}' +
    '.tab .ib{height:42px;font-size:15px;padding:0 16px}' +
    '.tab .log{padding:22px max(24px,calc((100% - 860px)/2));gap:14px}' +
    '.tab .m{font-size:18px;padding:14px 18px}.tab .nm{font-size:13.5px}' +
    '.tab .av{width:48px;height:48px}' +
    '.tab .chips{margin-left:58px;gap:10px}' +
    '.tab .chip{font-size:17px;padding:12px 20px;min-height:52px}' +
    '.tab .ft{padding:14px max(24px,calc((100% - 860px)/2))}' +
    '.tab .in{font-size:18px;padding:14px 16px}.tab .send{font-size:17px;padding:0 26px;min-height:54px}' +
    '.tab .lang .av{width:130px;height:130px}.tab .lang h2{font-size:32px}.tab .lang p{font-size:17px}' +
    '.tab .lgrid{max-width:560px;gap:14px}.tab .lb{font-size:22px;min-height:84px}';

  var GLOBE = '<svg class="gl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>';
  var CHEV = '<svg class="cv" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

  function avHtml() {
    var safe = String(CONF.avatar).replace(/["<>]/g, '');
    return '<span class="av">' + (safe ? '<img src="' + safe + '" alt="">' : 'ち') + '</span>';
  }

  root.innerHTML = '<style>' + css + '</style><div class="wrap' + (TAB ? ' tab' : '') + '">' +
    (TAB ? '' : '<button class="btn" type="button">' + avHtml() + '<span class="bt"><b class="bl"></b><small class="bs"></small></span></button>') +
    '<div class="win" role="dialog">' +
    '<div class="hd">' + avHtml() + '<div class="tt"><span class="t1"></span><small class="t2"></small></div>' +
    '<button class="ib lbtn" type="button"></button>' +
    (TAB ? '<button class="ib hbtn" type="button"></button>' : '<button class="x" type="button">×</button>') +
    '</div>' +
    '<div class="body"><div class="log" aria-live="polite"></div>' +
    '<form class="ft"><input class="in" type="text"><button class="send" type="submit"></button></form><p class="nt"></p>' +
    '<div class="lang">' + (TAB ? '' : '<button class="lx" type="button">×</button>') + avHtml() +
    '<h2 class="lh"></h2><p class="lp"></p><div class="lgrid"></div></div></div>' +
    '</div></div>';

  var $ = function (s) { return root.querySelector(s); };
  var wrap = $('.wrap'), win = $('.win'), log = $('.log'), inp = $('.in'), btn = $('.btn'), langEl = $('.lang');
  var started = false, lastWho = '', gen = 0;

  function applyText() {
    if (btn) {
      /* 今の言語以外で使える言語を、その言語の文字で並べる（例：日本語の画面なら「English OK」） */
      var others = LANGS.filter(function (l) { return l.ready && l.id !== L; }).map(function (l) { return l.label; });
      var hint = others.length === 1 ? others[0] + ' OK' : others.join('・');
      btn.setAttribute('aria-label', U('launcher') + ' (' + hint + ')');
      $('.bl').textContent = U('launcher');
      $('.bs').innerHTML = GLOBE + '<span></span>';
      $('.bs span').textContent = hint;
    }
    win.setAttribute('aria-label', U('title'));
    $('.t1').textContent = U('title');
    $('.t2').textContent = U('sub');
    var cur = LANGS.filter(function (l) { return l.id === L; })[0];
    $('.lbtn').innerHTML = GLOBE + '<span></span>' + CHEV;
    $('.lbtn span').textContent = cur ? cur.label : U('lang');
    $('.lbtn').setAttribute('aria-label', U('lang') + ': ' + (cur ? cur.label : ''));
    if (TAB) $('.hbtn').textContent = U('home'); else $('.x').setAttribute('aria-label', U('close'));
    inp.placeholder = U('placeholder');
    $('.nt').textContent = U('logNote') || '';
    inp.setAttribute('aria-label', U('placeholder'));
    $('.send').textContent = U('send');
    var ready = LANGS.filter(function (l) { return l.ready; });
    $('.lh').textContent = TAB ? ready.map(function (l) { return l.welcome; }).join(' / ') : U('welcome');
    $('.lp').textContent = TAB ? ready.map(function (l) { return l.choose; }).join('\n') : U('chooseLang');
    $('.lp').style.whiteSpace = 'pre-line';
    var grid = $('.lgrid');
    grid.innerHTML = '';
    ready.forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'lb' + (l.id === L && !TAB ? ' cur' : '');
      b.textContent = l.label;
      b.onclick = function () { setLang(l.id); };
      grid.appendChild(b);
    });
  }

  function showLang(on) {
    langEl.classList.toggle('show', on);
    if (TAB) root.querySelectorAll('.hd .ib').forEach(function (b) { b.style.visibility = on ? 'hidden' : ''; });
  }

  function setLang(id) {
    track('lang', (LANGS.filter(function (l) { return l.id === id; })[0] || {}).label || id);
    L = id;
    if (!TAB) { try { localStorage.setItem('oneChatLang', id); } catch (e) {} }
    applyText();
    showLang(false);
    restart();
  }

  function restart() {
    gen++;
    queue = Promise.resolve();
    log.innerHTML = '';
    lastWho = '';
    home();
  }

  function scroll() {
    try { log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' }); } catch (e) { log.scrollTop = log.scrollHeight; }
  }

  /* 表示の順番待ち：ボットの発言は「入力中…」を挟んで1つずつ出す */
  var queue = Promise.resolve();
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function later(fn) {
    var g = gen;
    queue = queue.then(function () { if (g === gen) return fn(); }).catch(function () {});
  }

  function renderText(el, text) {
    text = fill(text);
    var re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, last = 0, m;
    while ((m = re.exec(text))) {
      el.appendChild(document.createTextNode(text.slice(last, m.index)));
      var a = document.createElement('a');
      a.href = m[2]; a.target = '_blank'; a.rel = 'noopener'; a.textContent = m[1];
      el.appendChild(a);
      last = re.lastIndex;
    }
    el.appendChild(document.createTextNode(text.slice(last)));
  }

  function botRow(withName) {
    var el = document.createElement('div');
    el.className = 'row';
    var first = lastWho !== 'bot';
    var tmp = document.createElement('span');
    tmp.innerHTML = avHtml();
    var av = tmp.firstChild;
    if (!first) av.className += ' hide';
    el.appendChild(av);
    var col = document.createElement('div');
    if (first && withName) {
      var nm = document.createElement('div');
      nm.className = 'nm';
      nm.textContent = U('name');
      col.appendChild(nm);
    }
    el.appendChild(col);
    return { el: el, col: col };
  }

  function render(text, who) {
    if (who === 'me') log.querySelectorAll('.chip').forEach(function (x) { x.disabled = true; });
    var d = document.createElement('div');
    d.className = 'm ' + who;
    renderText(d, text);
    if (who === 'bot') {
      var row = botRow(true);
      row.col.appendChild(d);
      log.appendChild(row.el);
    } else {
      log.appendChild(d);
    }
    lastWho = who;
    scroll();
  }

  function say(text, who) {
    who = who || 'bot';
    if (who === 'me') { render(text, 'me'); return; }
    later(function () {
      var row = botRow(false);
      var dots = document.createElement('div');
      dots.className = 'm bot typing';
      dots.innerHTML = '<i></i><i></i><i></i>';
      row.col.appendChild(dots);
      log.appendChild(row.el);
      scroll();
      return wait(550 + Math.min(text.length * 6, 650)).then(function () {
        row.el.remove();
        render(text, 'bot');
      });
    });
  }

  function chips(list) {
    later(function () { return wait(200).then(function () { showChips(list); }); });
  }
  function showChips(list) {
    var w = document.createElement('div');
    w.className = 'chips';
    list.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (c.sub ? ' sub' : '');
      b.textContent = c.label;
      b.onclick = c.go;
      w.appendChild(b);
    });
    log.appendChild(w);
    lastWho = 'chips';
    scroll();
  }

  /* ===== 利用ログ（Googleスプレッドシートへ記録） =====
     CONF.logUrl が空のときは何も送りません。
     電話番号・メールアドレス・長い数字は送る前に「＊＊＊」に置き換えます。 */
  var LOG_MAX = 80, logCount = 0;
  var SID = (function () {
    var s = '';
    try { s = sessionStorage.getItem('scSid') || ''; } catch (e) {}
    if (!s) {
      s = Date.now().toString(36).slice(-5) + Math.random().toString(36).slice(2, 7);
      try { sessionStorage.setItem('scSid', s); } catch (e) {}
    }
    return s;
  })();
  function mask(s) {
    return String(s == null ? '' : s)
      .replace(/[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}/g, '＊＊＊')
      .replace(/[0-9０-９][0-9０-９\-－ー‐ 　()（）]{8,}[0-9０-９]/g, '＊＊＊')
      .replace(/[0-9０-９]{7,}/g, '＊＊＊')
      .slice(0, 200);
  }
  function qLabel(id) {
    var x = QA.filter(function (o) { return o.id === id; })[0];
    return x ? id + '｜' + (x.q.ja || x.q.en) : id;
  }
  function track(type, data, result) {
    if (!CONF.logUrl || logCount >= LOG_MAX) return;
    logCount++;
    var demo = /github\.io$|localhost|127\.0\.0\.1/.test(location.hostname);
    var p = {
      site: CONF.siteId || '', place: TAB ? 'タブレット' : (demo ? 'テスト' : 'Webサイト'),   /* タブレット用の画面は、GitHubのページでも「タブレット」として記録する */
      lang: L, sid: SID, type: type, data: mask(data), result: mask(result || ''),
      page: location.hostname + location.pathname
    };
    try {
      fetch(CONF.logUrl, { method: 'POST', mode: 'no-cors', keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(p) }).catch(function () {});
    } catch (e) {}
  }

  function q(x) { return x.q[L] || x.q.en; }
  function a(x) { return x.a[L] || x.a.en; }
  function qChip(x) { return { label: q(x), go: function () { answer(x); } }; }
  function backChip() { return { label: U('back'), sub: true, go: function () { say(U('back'), 'me'); home(); } }; }

  function menu() {
    chips(CAT_IDS.map(function (id) {
      var label = U('cats')[id];
      return { label: label, go: function () { say(label, 'me'); showCat(id); } };
    }));
  }

  function showCat(id) {
    track('cat', (UI.ja.cats && UI.ja.cats[id]) || id);
    say(U('pick'));
    var inCat = QA.filter(function (x) { return x.cat === id; });
    var list = inCat.filter(function (x) { return x.top; }).map(qChip);
    var rest = inCat.filter(function (x) { return !x.top; });
    if (rest.length) {
      list.push({ label: U('more'), sub: true, go: function () {
        say(U('more'), 'me');
        say(U('morePick'));
        chips(rest.map(qChip).concat([backChip()]));
      } });
    }
    list.push(backChip());
    chips(list);
  }

  function answer(x, silent) {
    if (!silent) say(q(x), 'me');
    if (!silent) track('answer', qLabel(x.id));
    say(a(x));
    say(U('solved'));
    chips([
      { label: U('yes'), go: function () { say(U('yes'), 'me'); track('yes', qLabel(x.id)); say(U('thanks')); menu(); } },
      { label: U('no'), sub: true, go: function () { say(U('no'), 'me'); track('no', qLabel(x.id)); contact(); } }
    ]);
  }

  function contact() {
    say(TAB ? U('contactTablet') : U('contactWeb'));
    menu();
  }

  function home() {
    say(U('greet'));
    menu();
  }

  /* あいさつ・お礼だけの入力には、検索せずに返事をする */
  var GREET_RE = /^(こんにちは|こんにちわ|こんばんは|こんばんわ|おはよう(ございます)?|はじめまして|よろしく(おねがいします|お願いします|おねがいいたします|お願いいたします)?|もしもし|はいさい|hello|hi|hey|hiya|goodmorning|goodafternoon|goodevening)$/;
  var THANKS_RE = /^(ありがとう(ございます|ございました)?|ありがと|どうも(ありがとう(ございます|ございました)?)?|thanks?(alot|so much|somuch)?|thankyou(verymuch|somuch)?|thx|ty)$/;
  function smallTalk(text) {
    var t = normJa(text).replace(/[~〜♪☆★…]+/g, '').replace(/(さん|ちゃん|さま|様)$/, '');
    if (GREET_RE.test(t)) return 'greet';
    if (THANKS_RE.test(t)) return 'thanks';
    return '';
  }
  /* 入力した言葉が、1つの回答のキーワードとまったく同じなら、その回答を返す */
  function exactKw(text, lang) {
    var en = lang === 'en';
    var t = en ? normEn(text).trim() : normJa(text);
    if (!t) return null;
    var hit = index(lang).filter(function (o) { return o.kw.some(function (k) { return k.trim() === t; }); });
    return hit.length === 1 ? hit[0].x : null;
  }

  function ask(text) {
    say(text, 'me');
    var st = smallTalk(text);
    if (st) {
      track('free', text, st === 'greet' ? 'あいさつ' : 'お礼');
      say(U(st === 'greet' ? 'greetReply' : 'thanksReply'));
      menu();
      return;
    }
    var ex = exactKw(text, L);
    if (ex) {
      track('free', text, '回答：' + qLabel(ex.id));
      answer(ex, true);
      return;
    }
    var r = search(text, L);
    /* 今の言語で見つからないときは、ほかの言語の言葉でも探す（英語画面で日本語を入力した場合など） */
    if (!r.length) {
      LANGS.forEach(function (l) { if (!r.length && l.ready && l.id !== L) r = search(text, l.id); });
    }
    if (r.length && (r.length === 1 || r[0].s >= r[1].s * 1.5) && r[0].s >= 6) {
      track('free', text, '回答：' + qLabel(r[0].x.id));
      answer(r[0].x, true);
    } else if (r.length) {
      track('free', text, '候補：' + r.map(function (o) { return o.x.id; }).join(', '));
      say(U('maybe'));
      var list = r.map(function (o) { return qChip(o.x); });
      list.push({ label: U('none'), sub: true, go: function () { say(U('none'), 'me'); track('nohit', text, '候補に該当なし'); contact(); } });
      chips(list);
    } else {
      track('free', text, '答えられなかった');
      say(U('nohit'));
      chips([{ label: U('askStaff'), sub: true, go: function () { say(U('askStaff'), 'me'); contact(); } }]);
      menu();
    }
  }

  function toggle(open) {
    win.classList.toggle('open', open);
    if (btn) btn.classList.toggle('hide', open);
    if (open && !started) { started = true; track('open', ''); home(); }
    if (open && !TAB) setTimeout(function () { inp.focus(); }, 50);
    if (!open && btn) btn.focus();
  }

  /* タブレット：一定時間さわらないと言語選択画面に戻る */
  var idleTimer = null;
  function touch() {
    if (!TAB) return;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () {
      gen++; queue = Promise.resolve(); log.innerHTML = ''; lastWho = ''; inp.value = '';
      showLang(true);
    }, IDLE_MS);
  }

  if (btn) btn.onclick = function () { toggle(true); };
  if (!TAB) {
    $('.x').onclick = function () { toggle(false); };
    $('.lx').onclick = function () { showLang(false); };
    win.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
  } else {
    $('.hbtn').onclick = function () { touch(); restart(); };
  }
  $('.lbtn').onclick = function () { touch(); applyText(); showLang(true); };
  $('.ft').onsubmit = function (e) {
    e.preventDefault();
    touch();
    var v = inp.value.trim();
    if (!v) return;
    inp.value = '';
    ask(v);
  };
  ['pointerdown', 'keydown'].forEach(function (ev) { root.addEventListener(ev, touch, true); });

  applyText();
  if (TAB) {
    win.classList.add('open');
    started = true;
    showLang(true);
  }

  /* デモページ用 */
  window.ONEChatbot = {
    open: function () { toggle(true); }, data: QA, cats: CAT_IDS, ui: UI, langs: LANGS,
    search: function (t, l) { return search(t, l || L); }, setLang: setLang, mode: MODE, fill: fill
  };
