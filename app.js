(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const text = value => typeof value === 'string' ? value.trim() : '';
  const normalize = value => String(value || '').normalize('NFKC').toLowerCase();
  const baseUrl = new URL('./', document.baseURI);

  function resolveLink(value) {
    const raw = text(value);
    if (!raw || /[\u0000-\u001f\u007f\\]/.test(raw)) return null;
    const hasScheme = /^[a-z][a-z\d+.-]*:/i.test(raw);
    try {
      if (hasScheme) {
        if (!/^https?:\/\//i.test(raw)) return null;
        const url = new URL(raw);
        if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return null;
        return { href: url.href, external: true, host: url.hostname.replace(/^www\./, '') };
      }
      if (/^[/?#]/.test(raw)) return null;
      const path = decodeURIComponent(raw.split(/[?#]/)[0]);
      if (path.includes('\\') || path.split('/').includes('..')) return null;
      const url = new URL(raw, baseUrl);
      if (url.protocol !== baseUrl.protocol || url.host !== baseUrl.host || !url.pathname.startsWith(baseUrl.pathname)) return null;
      return { href: url.href, external: false, host: '站内页面' };
    } catch (_) {
      return null;
    }
  }

  function normalizeEntry(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const title = text(raw.title), destination = resolveLink(raw.url);
    if (!title || !destination) return null;
    const category = text(raw.category) || '未分类';
    const description = text(raw.description);
    const tags = Array.isArray(raw.tags) ? [...new Set(raw.tags.map(text).filter(Boolean))] : [];
    return { title, category, description, tags, destination, search: normalize([title, category, description, ...tags].join(' ')) };
  }

  const rawEntries = Array.isArray(window.WEB_HUB_LINKS) ? window.WEB_HUB_LINKS : [];
  const entries = rawEntries.map(normalizeEntry).filter(Boolean);
  const categoryCounts = new Map();
  entries.forEach(entry => categoryCounts.set(entry.category, (categoryCounts.get(entry.category) || 0) + 1));
  const state = { query: '', category: null };
  const categoryButtons = [];

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function createCard(entry) {
    const item = element('li');
    const link = element('a', 'link-card');
    link.href = entry.destination.href;
    if (entry.destination.external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    const symbol = element('span', 'link-symbol', Array.from(entry.category)[0] || '链');
    symbol.setAttribute('aria-hidden', 'true');
    const body = element('div', 'link-body');
    const meta = element('p', 'link-meta');
    meta.appendChild(element('span', 'link-category', entry.category));
    const divider = element('span', 'meta-divider', '·');
    divider.setAttribute('aria-hidden', 'true');
    meta.appendChild(divider);
    meta.appendChild(element('span', 'link-host', entry.destination.host));
    body.appendChild(meta);
    body.appendChild(element('h2', 'link-title', entry.title));
    if (entry.description) body.appendChild(element('p', 'link-description', entry.description));
    if (entry.tags.length) {
      const tags = element('div', 'link-tags');
      entry.tags.forEach(tag => tags.appendChild(element('span', 'link-tag', tag)));
      body.appendChild(tags);
    }
    const action = element('span', 'link-action');
    action.appendChild(element('span', '', entry.destination.external ? '新标签页打开' : '打开页面'));
    const arrow = element('span', 'link-arrow', entry.destination.external ? '↗' : '→');
    arrow.setAttribute('aria-hidden', 'true');
    action.appendChild(arrow);
    link.appendChild(symbol);
    link.appendChild(body);
    link.appendChild(action);
    item.appendChild(link);
    return item;
  }

  function matches(entry) {
    const terms = normalize(state.query).trim().split(/\s+/).filter(Boolean);
    return (state.category === null || entry.category === state.category) && terms.every(term => entry.search.includes(term));
  }

  function render() {
    const visible = entries.filter(matches);
    const list = $('links-list');
    list.replaceChildren();
    visible.forEach(entry => list.appendChild(createCard(entry)));
    $('links-heading').textContent = state.category === null ? '全部链接' : state.category;
    $('result-count').textContent = `${visible.length} / ${entries.length} 个链接`;
    $('empty-state').hidden = visible.length > 0;
    $('links-list').hidden = visible.length === 0;
    $('clear-search').hidden = !state.query;
    if (!entries.length) {
      $('empty-title').textContent = '暂时没有可展示的链接';
      $('empty-description').textContent = '请稍后再来看看。';
      $('reset-filters').hidden = true;
    }
    categoryButtons.forEach(({ button, category }) => button.setAttribute('aria-pressed', String(category === state.category)));
  }

  function addCategory(category, label, count) {
    const button = element('button', 'category-button');
    button.type = 'button';
    button.setAttribute('aria-pressed', String(category === state.category));
    button.appendChild(element('span', '', label));
    const badge = element('span', 'category-count', String(count));
    badge.setAttribute('aria-hidden', 'true');
    button.appendChild(badge);
    button.addEventListener('click', () => { state.category = category; render(); });
    $('category-filters').appendChild(button);
    categoryButtons.push({ button, category });
  }

  $('collection-summary').textContent = `${entries.length} 个链接 · ${categoryCounts.size} 个分类`;
  $('configuration-note').hidden = entries.length === rawEntries.length && Array.isArray(window.WEB_HUB_LINKS);
  addCategory(null, '全部', entries.length);
  categoryCounts.forEach((count, category) => addCategory(category, category, count));
  $('search-input').addEventListener('input', event => { state.query = event.target.value; render(); });
  $('clear-search').addEventListener('click', () => { state.query = ''; $('search-input').value = ''; render(); $('search-input').focus(); });
  $('reset-filters').addEventListener('click', () => { state.query = ''; state.category = null; $('search-input').value = ''; render(); $('search-input').focus(); });
  render();
})();
