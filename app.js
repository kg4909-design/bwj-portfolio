(function () {
  'use strict';
  var D = window.PORTFOLIO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'class') n.className = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function pad(n) { return String(n).padStart(3, '0'); }
  function catOf(id) { return D.categories.filter(function (c) { return c.id === id; })[0] || D.categories[0]; }

  /* ---------- 인트로 ---------- */
  (function intro() {
    var box = $('#intro');
    if (!box) return;
    var done = false;
    function end() {
      if (done) return; done = true;
      box.classList.add('out');
      document.body.classList.remove('lock');
      setTimeout(function () { box.remove(); }, 520);
    }
    box.addEventListener('pointerdown', end);
    document.addEventListener('keydown', end, { once: true });
    setTimeout(end, reduce ? 900 : 2600);
  })();

  /* ---------- 링크·히어로 ---------- */
  function setHref(id, url) { var a = $(id); if (a) a.href = url; }
  setHref('#lnk-yt', D.brand.youtube); setHref('#lnk-ig', D.brand.instagram);
  setHref('#ft-yt', D.brand.youtube); setHref('#ft-ig', D.brand.instagram);
  $('#hero-lead').textContent = D.profile.intro;

  var hud = $('#hud');
  [['작품', D.works.length], ['도서', D.books.length], ['방송', D.broadcasts.length]].forEach(function (p) {
    hud.appendChild(el('li', {}, [el('span', { text: p[0] }), el('span', { class: 'n', text: String(p[1]) })]));
  });

  /* ---------- 상세 창 ---------- */
  var dlg = $('#dlg'), dlgBody = $('#dlg-body'), lastFocus = null;
  function openDlg(node, color) {
    dlgBody.replaceChildren(node);
    dlg.style.setProperty('--cat', color || 'var(--y)');
    lastFocus = document.activeElement;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    dlg.scrollTop = 0;
  }
  function closeDlg() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
  $('#dlg-close').addEventListener('click', closeDlg);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDlg(); });
  dlg.addEventListener('close', function () { if (lastFocus && lastFocus.focus) lastFocus.focus(); });

  function section(title, text) {
    if (!text) return null;
    return el('div', { class: 'dlg-sec' }, [el('h4', { text: title }), el('p', { text: text })]);
  }
  function link(text, url, cls) {
    return el('a', { class: cls, href: url, target: '_blank', rel: 'noopener', text: text });
  }

  function workDialog(w) {
    var cat = catOf(w.category);
    var kids = [];
    kids.push(el('h2', { id: 'dlg-title', text: w.title }));
    kids.push(el('p', { class: 'dlg-sub', text: w.oneLine }));
    if (w.thumb) kids.push(el('figure', { class: 'dlg-shot' }, [el('img', { src: w.thumb, alt: w.title + ' 화면', loading: 'lazy' })]));
    kids.push(el('ul', { class: 'tags' }, w.tags.map(function (t) { return el('li', { text: t }); })));
    kids.push(section(w.category === 'game' ? '어떤 게임인가요?' : '어떤 도구인가요?', w.what));
    kids.push(section('수업과 이렇게 이어져요', w.lesson));
    kids.push(section('권장학년', (w.grade || '').replace(/^권장\s*/, '')));
    if (w.draft) kids.push(el('p', { class: 'draft-note', text: '※ 수업 연계와 권장학년은 제안 초안입니다. 확인한 뒤 works.js에서 draft를 false로 바꾸면 이 안내가 사라집니다.' }));
    if (w.url) kids.push(el('div', { class: 'dlg-actions' }, [link('열어보기', w.url, 'btn btn-cat')]));
    var wrap = el('div', { class: 'dlg-body' }, kids);
    openDlg(wrap, 'var(--' + ({ red: 'r', green: 'g', blue: 'b' }[cat.color] || 'y') + ')');
  }

  function bookDialog(b) {
    var meta = el('ul', { class: 'meta' }, [
      el('li', {}, [el('b', { text: '출판사' }), document.createTextNode(b.publisher)]),
      el('li', {}, [el('b', { text: '출간일' }), document.createTextNode(b.date)])
    ]);
    if (b.genre) meta.appendChild(el('li', {}, [el('b', { text: '장르' }), document.createTextNode(b.genre)]));
    if (b.coAuthor) meta.appendChild(el('li', {}, [el('b', { text: '구분' }), document.createTextNode('공저')]));
    var info = el('div', {}, [
      el('h2', { id: 'dlg-title', text: b.title }),
      b.sub ? el('p', { class: 'dlg-sub', text: b.sub }) : null,
      meta,
      b.summary ? el('p', { text: b.summary }) : el('p', { class: 'dlg-sub', text: '책 소개는 곧 채워집니다.' }),
      b.overseas ? el('p', { class: 'overseas' }, [document.createTextNode('🌏 ' + b.overseas + ' '), b.overseasUrl ? link('대만 서점에서 보기', b.overseasUrl, 'overseas-link') : null]) : null,
      el('div', { class: 'dlg-actions' }, [link('예스24에서 보기', b.buy, 'btn btn-cat')])
    ]);
    var wrap = el('div', { class: 'dlg-body book-dlg' }, [el('img', { src: b.cover, alt: b.title + ' 표지' }), info]);
    openDlg(wrap, 'var(--y)');
  }

  function tapeDialog(t) {
    var url = t.url || D.brand.youtube;
    var info = [
      el('h2', { id: 'dlg-title', text: t.title }),
      el('p', { class: 'dlg-sub', text: t.channel }),
      t.summary ? el('p', { text: t.summary }) : null,
      el('div', { class: 'dlg-actions' }, [link(t.url ? '영상 보러 가기' : '유튜브 채널에서 보기', url, 'btn btn-cat')])
    ];
    openDlg(el('div', { class: 'dlg-body' }, info), 'var(--r)');
  }

  /* ---------- 작품 도감 ---------- */
  var grid = $('#grid'), filters = $('#filters'), current = 'all';
  function card(w, i) {
    var cat = catOf(w.category);
    var art = el('article', { class: 'card', 'data-color': cat.color });
    var thumb = el('button', { class: 'thumb', type: 'button', 'aria-label': w.title + ' 자세히 보기' });
    var no = el('span', { class: 'no', text: 'No.' + pad(w._no) });
    var kind = el('span', { class: 'kind', text: cat.label });
    var grade = w.grade ? el('span', { class: 'grade', text: w.grade }) : null;
    function decorate() { thumb.appendChild(no); thumb.appendChild(kind); if (grade) thumb.appendChild(grade); }
    function placeholder() {
      thumb.classList.add('ph');
      thumb.replaceChildren(
        el('span', { class: 'ph-letter', text: w.title.charAt(0) }),
        el('span', { class: 'ph-note', text: '스크린샷 준비 중' })
      );
      decorate();
    }
    if (w.thumb) {
      var img = el('img', { src: w.thumb, alt: '', loading: 'lazy' });
      img.addEventListener('error', placeholder);
      thumb.appendChild(img);
      decorate();
    } else placeholder();
    thumb.addEventListener('click', function () { workDialog(w); });

    var open = el('a', { class: 'btn btn-cat small', href: w.url, target: '_blank', rel: 'noopener', text: '열어보기' });
    var more = el('button', { class: 'btn btn-w small', type: 'button', text: '자세히' });
    more.addEventListener('click', function () { workDialog(w); });
    var body = el('div', { class: 'card-body' }, [
      el('h3', { text: w.title }),
      el('p', { class: 'one', text: w.oneLine }),
      el('ul', { class: 'tags' }, w.tags.map(function (t) { return el('li', { text: t }); })),
      el('div', { class: 'card-actions' }, [w.url ? open : null, more])
    ]);
    art.appendChild(thumb); art.appendChild(body);
    return art;
  }
  D.works.forEach(function (w, i) { w._no = i + 1; });
  function renderGrid() {
    var list = D.works.filter(function (w) { return current === 'all' || w.category === current; });
    grid.replaceChildren.apply(grid, list.map(card));
  }
  function renderFilters() {
    var items = [{ id: 'all', label: '전체' }].concat(D.categories);
    filters.replaceChildren.apply(filters, items.map(function (c) {
      var n = c.id === 'all' ? D.works.length : D.works.filter(function (w) { return w.category === c.id; }).length;
      var b = el('button', { type: 'button', 'aria-pressed': String(current === c.id) }, [
        document.createTextNode(c.label), el('span', { class: 'cnt', text: String(n) })
      ]);
      b.addEventListener('click', function () { current = c.id; renderFilters(); renderGrid(); });
      return b;
    }));
  }
  renderFilters(); renderGrid();

  /* ---------- 책장 ---------- */
  var booksEl = $('#books');
  /* 개인저서 먼저, 공저는 그다음. 각각 최신간이 앞. */
  D.books.slice().sort(function (a, b) {
    return (!!a.coAuthor - !!b.coAuthor) || (a.date < b.date ? 1 : a.date > b.date ? -1 : 0);
  }).forEach(function (b) {
    var cover = el('span', { class: 'cover' }, [el('img', { src: b.cover, alt: '' })]);
    var btn = el('button', { class: 'book', type: 'button', 'aria-label': b.title + ' — ' + b.publisher + ', ' + b.date }, [cover]);
    if (b.isNew) btn.appendChild(el('span', { class: 'new', text: 'NEW' }));
    btn.addEventListener('click', function () { bookDialog(b); });
    booksEl.appendChild(btn);
  });

  var tapesEl = $('#tapes');
  function tape(t, isYt) {
    var b = el('button', { class: 'tape' + (isYt ? ' yt' : ''), type: 'button', 'aria-label': t.title + ' — ' + t.channel }, [
      el('span', { class: 'tape-label' }, [el('b', { text: t.title }), el('small', { text: t.channel })]),
      el('span', { class: 'reels' }, [el('i'), el('i')])
    ]);
    b.addEventListener('click', function () {
      if (isYt) window.open(t.url, '_blank', 'noopener'); else tapeDialog(t);
    });
    return b;
  }
  D.broadcasts.forEach(function (t) { tapesEl.appendChild(tape(t, false)); });
  tapesEl.appendChild(tape({ title: '배우자교실 채널', channel: 'YouTube', url: D.brand.youtube }, true));


  /* ---------- 육각형 능력치 ---------- */
  function buildStats(host, stats) {
    if (!host || !stats || stats.length < 3) return;
    var NS = 'http://www.w3.org/2000/svg', MAX = 200, n = stats.length;
    var W = 300, H = 252, cx = W / 2, cy = 130, R = 74;
    function pt(i, r) { var a = (-90 + i * 360 / n) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
    function mk(tag, attrs, text) {
      var e = document.createElementNS(NS, tag);
      Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
      if (text != null) e.textContent = text;
      return e;
    }
    function poly(r) { return stats.map(function (_, i) { return pt(i, r).join(','); }).join(' '); }
    var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': '능력치 ' + stats.map(function (s) { return s.label + ' ' + s.value; }).join(', ') });
    [0.25, 0.5, 0.75, 1].forEach(function (f) { svg.appendChild(mk('polygon', { points: poly(R * f), class: 'st-grid' })); });
    stats.forEach(function (_, i) { var p = pt(i, R); svg.appendChild(mk('line', { x1: cx, y1: cy, x2: p[0], y2: p[1], class: 'st-grid' })); });
    svg.appendChild(mk('polygon', {
      points: stats.map(function (s, i) { return pt(i, R * Math.min(s.value, MAX) / MAX).join(','); }).join(' '), class: 'st-area'
    }));
    stats.forEach(function (s, i) {
      var p = pt(i, R * Math.min(s.value, MAX) / MAX);
      svg.appendChild(mk('circle', { cx: p[0], cy: p[1], r: 3.5, class: 'st-dot' }));
      var q = pt(i, R + 15), anchor = q[0] < cx - 4 ? 'end' : (q[0] > cx + 4 ? 'start' : 'middle');
      var t = mk('text', { x: q[0], y: q[1] - 2, 'text-anchor': anchor, class: 'st-label' }, s.label);
      var v = mk('text', { x: q[0], y: q[1] + 13, 'text-anchor': anchor, class: 'st-value' }, String(s.value));
      svg.appendChild(t); svg.appendChild(v);
    });
    host.appendChild(el('p', { class: 'st-title', text: '능력치' }));
    host.appendChild(svg);
  }

  /* ---------- 프로필 ---------- */
  $('#status-name').textContent = D.brand.name + ' · ' + D.profile.role + ' ' + D.profile.name;
  $('#status-intro').textContent = D.profile.intro;
  buildStats($('#stats'), D.profile.stats);
  var bio = $('#bio');
  D.bio.forEach(function (r) {
    bio.appendChild(el('div', { class: 'bio-row' }, [
      el('dt', { text: r.label }),
      el('dd', {}, [el('ul', {}, r.items.map(function (t) { return el('li', { text: t }); }))])
    ]));
  });
})();
