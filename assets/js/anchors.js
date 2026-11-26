/*
 * Header anchors + slide-out sidebar TOC, injected client-side.
 * Used by the GitHub Pages custom layout; the same script works in any
 * static page. Markdown stays pure — anchors are built from the headers.
 */
(function () {
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var headings = document.querySelectorAll('main h2[id], main h3[id], article h2[id], article h3[id]');
    if (!headings.length) return;

    // 1. visible, clickable # after each header
    headings.forEach(function (h) {
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.className = 'header-anchor';
      a.textContent = '#';
      a.title = 'Copy link to this section';
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var url = location.origin + location.pathname + '#' + h.id;
        if (navigator.clipboard) navigator.clipboard.writeText(url);
        location.hash = h.id;
        a.textContent = '✓';
        setTimeout(function () { a.textContent = '#'; }, 1200);
      });
      h.appendChild(a);
    });

    // 2. sidebar TOC (☰ toggle, scroll-spy) built from the same headers
    if (document.getElementById('md-toc')) return; // already present

    var btn = document.createElement('button');
    btn.id = 'md-toc-btn';
    btn.title = 'Toggle table of contents';
    btn.innerHTML = '&#9776;';
    var nav = document.createElement('nav');
    nav.id = 'md-toc';
    var ul = document.createElement('ul');
    var lastLi = null;
    headings.forEach(function (h) {
      var li = document.createElement('li');
      li.className = h.tagName === 'H3' ? 'md-toc-h3' : 'md-toc-h2';
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent.replace(/#+$/, '').trim();
      li.appendChild(a);
      ul.appendChild(li);
      lastLi = li;
    });
    if (lastLi) lastLi.classList.add('md-toc-last');
    nav.appendChild(ul);
    document.body.appendChild(btn);
    document.body.appendChild(nav);

    var style = document.createElement('style');
    style.textContent = [
      '#md-toc-btn { position: fixed; top: 12px; left: 12px; z-index: 1001;',
      '  background: #222; color: #eee; border: 1px solid #555; border-radius: 4px;',
      '  font-size: 16px; padding: 2px 10px; cursor: pointer; }',
      '#md-toc { position: fixed; top: 0; left: 0; bottom: 0; width: 300px; max-width: 80vw;',
      '  z-index: 1000; overflow-y: auto; padding: 48px 16px 24px;',
      '  background: #161616; color: #ddd; transform: translateX(-100%);',
      '  transition: transform .2s ease; font: 14px/1.5 monospace, monospace; }',
      'body.md-toc-open #md-toc { transform: translateX(0); }',
      '#md-toc ul { list-style: none; margin: 0; padding: 0; }',
      '#md-toc .md-toc-h3 { padding-left: 18px; font-size: 13px; }',
      '#md-toc a { color: #b5d06e; text-decoration: none; display: block; padding: 3px 4px; }',
      '#md-toc a:hover { text-decoration: underline; }',
      '#md-toc a.active { background: #2a2a2a; }',
      '.header-anchor { margin-left: 8px; text-decoration: none; font-size: .8em;',
      '  opacity: .45; }',
      '.header-anchor:hover { opacity: 1; }'
    ].join('\n');
    document.head.appendChild(style);

    function open() { document.body.classList.add('md-toc-open'); try { localStorage.setItem('md-toc', '1'); } catch (e) {} }
    function close() { document.body.classList.remove('md-toc-open'); try { localStorage.setItem('md-toc', '0'); } catch (e) {} }
    btn.addEventListener('click', function () {
      document.body.classList.contains('md-toc-open') ? close() : open();
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    try { if (localStorage.getItem('md-toc') === '1') open(); } catch (e) {}

    // scroll-spy
    var links = nav.querySelectorAll('a[href^="#"]');
    var targets = [];
    links.forEach(function (link) {
      var el = document.getElementById(link.getAttribute('href').slice(1));
      if (el) targets.push({ link: link, el: el });
    });
    targets.sort(function (a, b) { return a.el.offsetTop - b.el.offsetTop; });
    function spy() {
      var pos = window.scrollY + 80, current = null;
      targets.forEach(function (t) { if (t.el.offsetTop <= pos) current = t; });
      links.forEach(function (l) { l.classList.remove('active'); });
      if (current) current.link.classList.add('active');
    }
    window.addEventListener('scroll', spy, { passive: true });
    spy();
  });
})();
