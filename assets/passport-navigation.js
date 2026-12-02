 
(function () {
  'use strict';
  function node(tag, className, text) {
    var el = document.createElement(tag); if (className) el.className = className;
    if (text != null) el.textContent = text; return el;
  }
  function mount(host, options) {
    var root = node('details', 'passport-nav'), summary = node('summary', 'passport-nav-current');
    summary.setAttribute('aria-label', 'Passports'); root.appendChild(summary);
    var panel = node('div', 'passport-nav-panel'); root.appendChild(panel);
    var controls = node('div', 'passport-nav-controls'), search = node('input'), category = node('select');
    search.type = 'search'; search.placeholder = 'Search products'; search.setAttribute('aria-label', 'Search products');
    category.setAttribute('aria-label', 'Category'); controls.append(search, category); panel.appendChild(controls);
    var results = node('div', 'passport-nav-results'); results.setAttribute('aria-label', 'Passports'); panel.appendChild(results);
    var all = node('button', 'passport-nav-all', 'Passports'); all.type = 'button';
    all.onclick = function () { root.open = false; options.all(); }; panel.appendChild(all);
    var selectedCategory = '', initial = (options.products() || []).find(function (p) { return p.gtin === options.current(); });
    if (initial) selectedCategory = initial.category || '';
    function refresh() {
      if (!root.isConnected) return;
      var list = options.products() || [], current = list.find(function (p) { return p.gtin === options.current(); });
      function identity(p) { return p.serial || p.identifier || p.gtin; }
      function labelKey(p) { return JSON.stringify([p.name || 'Product', identity(p), p.category || '']); }
      var duplicates = {}; list.forEach(function (p) { var key = labelKey(p); duplicates[key] = (duplicates[key] || 0) + 1; });
      function identifiers(p) { return [identity(p), duplicates[labelKey(p)] > 1 && p.gtin !== identity(p) ? p.gtin : ''].filter(Boolean); }
      summary.replaceChildren(node('span', '', current && current.name || 'Passports'), node('small', '', current ? identifiers(current).join(' · ') : ''), node('span', 'passport-nav-arrow', '⌄'));
      var categories = {}, saved = category.value || selectedCategory;
      list.forEach(function (p) { if (p.category) categories[p.category] = (categories[p.category] || 0) + 1; });
      category.replaceChildren(new Option('All categories', ''));
      Object.keys(categories).sort().forEach(function (key) { category.add(new Option((options.categoryName(key) || key) + ' (' + categories[key] + ')', key)); });
      category.value = categories[saved] ? saved : ''; selectedCategory = category.value;
      var q = search.value.trim().toLocaleLowerCase();
      var matches = list.filter(function (p) {
        return (!category.value || p.category === category.value) && (!q || [p.name, p.brand, p.serial, p.identifier, p.gtin, p.batteryGtin, p.batteryUid].join(' ').toLocaleLowerCase().includes(q));
      });
      results.replaceChildren();
      if (!matches.length) results.appendChild(node('p', 'passport-nav-empty', 'No products match these filters.'));
      matches.forEach(function (p) {
        var button = node('button', 'passport-nav-option'); button.type = 'button';
        button.setAttribute('aria-current', String(p.gtin === options.current()));
        button.append(node('span', '', p.name || 'Product'), node('small', '', identifiers(p).concat(options.categoryName(p.category) || p.category).filter(Boolean).join(' · ')));
        button.onclick = function () { root.open = false; options.open(p.gtin); };
        results.appendChild(button);
      });
    }
    category.onchange = function () { selectedCategory = category.value; refresh(); };
    search.oninput = refresh;
    root.addEventListener('toggle', function () { if (root.open) { refresh(); search.focus(); } });
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape') { root.open = false; summary.focus(); e.preventDefault(); e.stopPropagation(); } });
    root.refresh = refresh; host.appendChild(root); refresh(); return root;
  }
  window.ADPassportNavigation = {mount: mount};
})();
