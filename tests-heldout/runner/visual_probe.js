// Shared browser-side sampler. Keep dependencies inside the function for Playwright serialization.
export function measureVisual({ bindings = {}, expected = {} }) {
  const defaults = {
    content: 'main,[role="main"]',
    breadcrumb: '[aria-label="breadcrumb" i],[aria-label="面包屑"],.ant-breadcrumb',
    page_title: 'h1,[role="heading"][aria-level="1"]',
    content_card: '[data-content-card],.ant-card',
    header_nav: 'header nav,[role="banner"] nav',
    header_brand: '[data-brand]',
    header_active: '[aria-current="page"],[aria-selected="true"]',
    header_right: '[data-header-right]',
    sidebar: 'aside,[role="complementary"]',
    sidebar_group_header: '[data-sidebar-group-header]',
    sidebar_active: '[aria-current="page"],[aria-selected="true"]',
    tabs: '[role="tablist"]', tab_active: '[role="tab"][aria-selected="true"]',
    tab_inactive: '[role="tab"]:not([aria-selected="true"])',
    toolbar: '[role="toolbar"]',
    toolbar_actions: 'button,[role="button"]',
    toolbar_filters: 'input,[role="combobox"],select,[data-filter-placeholder]',
    toolbar_divider: '[role="separator"],.ant-divider-vertical',
    table: 'table,[role="table"],[role="grid"]',
    table_headers: 'thead th,[role="columnheader"]',
    table_body_cells: 'tbody td,[role="cell"],[role="gridcell"]',
    sort_control: 'button[data-sort],button[aria-label*="sort" i],button[aria-label*="排序"],.ant-table-column-sorter',
    action_column: '[data-action-column]',
    checkbox: 'input[type="checkbox"],[role="checkbox"],.ant-checkbox-inner',
    pagination: '[aria-label="pagination" i],[aria-label="分页"],.ant-pagination',
    icon: 'svg,[data-icon],[role="img"]',
    left_panel: '[data-login-panel="left"]',
    right_panel: '[data-login-panel="right"]',
    login_card: '[data-login-card]',
    login_top: '[data-login-slot="top"]',
    login_brand: '[data-login-slot="brand"]',
    login_support: '[data-login-slot="support"]',
    login_center: '[data-login-slot="center"]',
    login_badge: '[data-login-slot="badge"]',
    login_title: '[data-login-slot="title"]',
    login_version: '[data-login-slot="version"]',
    login_form: '[data-login-slot="form"],form',
    login_footer: '[data-login-slot="footer"]',
    login_agreement: '[data-login-agreement]',
    login_username: '[autocomplete="username"]',
    login_username_icon: '[data-login-username-icon]',
    login_submit: 'button[type="submit"],input[type="submit"]',
  };
  const visible = element => {
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && getComputedStyle(element).visibility === 'visible'
      && !element.closest('[hidden]') && getComputedStyle(element).opacity !== '0';
  };
  // Explicit selectors are document-relative. Fallback selectors use their semantic region.
  const all = (name, root = document) => {
    const explicit = bindings[name];
    const selector = explicit ?? defaults[name];
    return selector ? [...(explicit ? document : root).querySelectorAll(selector)].filter(visible) : [];
  };
  const one = (name, root) => all(name, root)[0];
  const within = (name, root) => bindings[name] || root ? one(name, root) : undefined;
  const normalize = value => String(value ?? '').replace(/\s+/g, ' ').trim();
  const label = element => {
    if (element.getAttribute('aria-label')) return normalize(element.getAttribute('aria-label'));
    const text = element.cloneNode(true);
    text.querySelectorAll('svg,[aria-hidden="true"]').forEach(icon => icon.remove());
    return normalize(text.textContent);
  };
  const style = (element, pseudo) => getComputedStyle(element, pseudo);
  const box = element => element.getBoundingClientRect();
  const px = value => parseFloat(value) || 0;
  const paints = element => ({
    backgroundColor: style(element).backgroundColor, backgroundImage: style(element).backgroundImage,
  });
  const solid = css => css.backgroundImage !== 'none' || !['transparent', 'rgba(0, 0, 0, 0)'].includes(css.backgroundColor);
  const border = (css, side) => px(css['border' + side + 'Width']) > 0
    && !['none', 'hidden'].includes(css['border' + side + 'Style']);
  const radii = css => ['TopLeft', 'TopRight', 'BottomLeft', 'BottomRight']
    .map(corner => px(css['border' + corner + 'Radius']));
  const eps = 1;
  const rgb = value => {
    const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    context.fillStyle = value;
    context.fillRect(0, 0, 1, 1);
    return [...context.getImageData(0, 0, 1, 1).data];
  };
  const distance = (a, b) => {
    const right = rgb(b);
    return Math.hypot(...rgb(a).map((value, i) => value - right[i]));
  };
  const ink = (element, edge) => {
    if (border(style(element), edge)) return true;
    const rect = box(element);
    return ['::before', '::after'].some(pseudo => {
      const css = style(element, pseudo);
      return !['none', 'normal'].includes(css.content) && solid(css)
        && px(css.height) > 0 && px(css.height) <= 5 && px(css.width) >= rect.width * .25
        && (px(css[edge.toLowerCase()]) === 0 && css[edge.toLowerCase()] !== 'auto');
    });
  };

  const anatomy = {}, table_chrome = {}, region_colors = {}, density = {}, toolbar_controls = {};
  const errors = [];
  const content = one('content');
  const nav = one('header_nav');
  const brand = one('header_brand');
  const header = nav?.closest('header,[role="banner"]') ?? nav?.parentElement;
  const activeNav = within('header_active', nav);
  const sidebar = one('sidebar');
  const activeSide = within('sidebar_active', sidebar);
  const tabs = one('tabs');
  const activeTab = within('tab_active', tabs);
  const inactiveTab = within('tab_inactive', tabs);
  const toolbar = one('toolbar');
  const table = one('table');
  const tableScroll = one('table_scroll');
  const pagination = one('pagination');
  const checkbox = within('checkbox', table);
  const headers = table || bindings.table_headers ? all('table_headers', table) : [];
  const cells = table || bindings.table_body_cells ? all('table_body_cells', table) : [];
  const headerNames = headers.map(item => label(item.querySelector('[data-column-label],.ant-table-column-title') ?? item));
  const actions = toolbar || bindings.toolbar_actions ? all('toolbar_actions', toolbar) : [];
  const filters = toolbar || bindings.toolbar_filters ? all('toolbar_filters', toolbar) : [];
  const headerRight = one('header_right') ?? [...(header?.querySelectorAll('button,a,[role="button"]') ?? [])]
    .filter(item => visible(item) && !nav?.contains(item) && !brand?.contains(item))
    .toSorted((a, b) => box(b).right - box(a).right)[0];
  const toolbarRight = one('toolbar_right') ?? filters.toSorted((a, b) => box(b).right - box(a).right)[0];
  const leftPanel = one('left_panel'), rightPanel = one('right_panel');
  const loginSlots = {}, loginControls = {}, layout = {};
  let layoutMode = header && sidebar && content ? 'app_shell' : undefined;
  if (leftPanel && rightPanel) {
    const left = box(leftPanel), right = box(rightPanel);
    const full = Math.abs(left.left) <= 2 && Math.abs(right.right - innerWidth) <= 2
      && Math.abs(left.right - right.left) <= 2 && Math.abs(left.top) <= 2 && Math.abs(right.top) <= 2
      && left.height >= innerHeight - 2 && right.height >= innerHeight - 2;
    const centered = Math.abs((left.left + right.right) / 2 - innerWidth / 2) <= 2
      && Math.abs((Math.min(left.top, right.top) + Math.max(left.bottom, right.bottom)) / 2 - innerHeight / 2) <= 2;
    const card = one('login_card');
    layout.left_width_ratio = left.width / innerWidth;
    layout.right_width_ratio = right.width / innerWidth;
    layout.is_floating_card = !full && centered && (card?.contains(leftPanel) && card.contains(rightPanel)
      || left.left > 2 && right.right < innerWidth - 2 && left.top > 2 && right.bottom < innerHeight - 2);
    if (full) layoutMode = 'full_viewport_split';
    else if (layout.is_floating_card) layoutMode = 'centered_card';
    if (expected.layout_mode === 'full_viewport_split') {
      const minimum = (expected.layout?.left_width_ratio ?? .60) - .05;
      if (!full) errors.push('full_viewport_split: both panels must touch the viewport edges and span viewport height');
      if (left.width + .01 < innerWidth * minimum) errors.push('full_viewport_split: left panel is narrower than its minimum ratio');
    }
  } else if (expected.layout_mode === 'full_viewport_split') {
    errors.push('full_viewport_split: both visible panels are required');
  } else if (one('login_card')) {
    const card = box(one('login_card'));
    if (card.left > 2 && card.right < innerWidth - 2 && card.top > 2 && card.bottom < innerHeight - 2
        && Math.abs(card.left + card.width / 2 - innerWidth / 2) <= 2
        && Math.abs(card.top + card.height / 2 - innerHeight / 2) <= 2) {
      layoutMode = 'centered_card';
      layout.is_floating_card = true;
    }
  }
  const loginForm = within('login_form', rightPanel);
  const loginSubmit = within('login_submit', loginForm);
  if (loginForm || rightPanel) {
    const top = within('login_top', rightPanel), center = within('login_center', rightPanel);
    const footer = within('login_footer', rightPanel);
    const slots = {
      top, brand: within('login_brand', top), support: within('login_support', top),
      center, badge: within('login_badge', center), title: within('login_title', center),
      version: within('login_version', center), form: loginForm, footer,
    };
    const parents = { brand: top, support: top, badge: center, title: center, version: center, form: center };
    for (const [name, element] of Object.entries(slots)) {
      const parent = name in parents ? parents[name] : rightPanel;
      loginSlots[name] = Boolean(element && parent?.contains(element));
    }
    if (expected.layout_mode === 'full_viewport_split' && expected.login_slots?.center && center && rightPanel) {
      const area = box(rightPanel), mid = box(center);
      if (Math.abs(mid.left + mid.width / 2 - (area.left + area.width / 2)) > Math.max(4, area.width * .04)) {
        errors.push('login_center is not horizontally centered in right_panel');
      }
      if (Math.abs(mid.top + mid.height / 2 - (area.top + area.height / 2)) > area.height * .08) {
        errors.push('login_center is not near the vertical center of right_panel');
      }
      if ((top && box(top).bottom > mid.top + 2) || (footer && box(footer).top < mid.bottom - 2)) {
        errors.push('login slots must appear in top, center, footer order without overlap');
      }
    }
    const agreementAnchor = within('login_agreement', loginForm);
    const checkboxSelector = 'input[type="checkbox"],[role="checkbox"]';
    const agreement = agreementAnchor?.matches(checkboxSelector) ? agreementAnchor : agreementAnchor?.querySelector(checkboxSelector);
    if (agreement) {
      const labelledBy = agreement.getAttribute('aria-labelledby')?.split(/\s+/)
        .map(id => document.getElementById(id)?.textContent).join(' ');
      loginControls.agreement_label = normalize(labelledBy || agreement.getAttribute('aria-label')
        || [...(agreement.labels ?? [])].map(item => label(item)).join(' ') || label(agreement));
    }
    if (loginSubmit?.matches('button,input[type="submit"],[role="button"]')) {
      loginControls.submit_label = loginSubmit instanceof HTMLInputElement ? normalize(loginSubmit.value) : label(loginSubmit);
    }
    const username = within('login_username', loginForm);
    const usernameIcon = within('login_username_icon', loginForm);
    if (username) loginControls.username_suffix_icon = Boolean(usernameIcon && box(usernameIcon).left >=
      box(username).left + box(username).width * .65);
  }

  if (content) {
    const breadcrumbs = within('breadcrumb', content);
    const titles = all('page_title', content);
    anatomy.has_breadcrumb = Boolean(breadcrumbs);
    anatomy.has_page_title = titles.some(title =>
      [tabs, toolbar, table].every(region => !region || box(title).top <= box(region).top + eps));
    const primaryRegion = toolbar ?? table ?? tabs;
    const markedCard = within('content_card', content) ?? content.closest(defaults.content_card);
    const cardLike = element => {
      const css = style(element);
      return radii(css).some(radius => radius > 0) && solid(css) &&
        (css.boxShadow !== 'none' || ['Top', 'Right', 'Bottom', 'Left'].some(edge => border(css, edge)));
    };
    anatomy.wrap_in_card = Boolean(markedCard && (!primaryRegion || markedCard.contains(primaryRegion)));
    for (let region = primaryRegion?.parentElement; region && content.contains(region); region = region.parentElement) {
      if (cardLike(region) && (!table || region.contains(table))) anatomy.wrap_in_card = true;
    }
  }
  if (nav && header) {
    const area = box(header), rect = box(nav);
    const items = [...nav.querySelectorAll('a,button,[role="menuitem"],[role="tab"]')].filter(visible);
    const range = items.length ? items.map(box) : [rect];
    const left = Math.min(...range.map(item => item.left));
    const right = Math.max(...range.map(item => item.right));
    const center = (left + right) / 2;
    const gap = Math.max(24, area.width * .035);
    if (brand && Math.abs(left - box(brand).right) <= gap) anatomy.header_nav_align = 'left_near_brand';
    else if (Math.abs(center - (area.left + area.right) / 2) <= gap) anatomy.header_nav_align = 'center';
    else if (Math.abs((headerRight ? box(headerRight).left : area.right) - right) <= gap) anatomy.header_nav_align = 'right';
    else if (!brand && Math.abs(left - area.left) <= gap) anatomy.header_nav_align = 'left_near_brand';
    anatomy.header_nav_has_icons = all('icon', nav).some(icon => nav.contains(icon));
  }
  if (activeNav) {
    const css = style(activeNav);
    const shape = radii(css).every(radius => radius > 0);
    const color = rgb(css.backgroundColor);
    const pale = Math.min(...color.slice(0, 3)) >= 200 || (color[3] > 0 && color[3] < 110);
    if (solid(css) && !pale && shape) anatomy.header_active_shape = 'solid_pill';
    else if (ink(activeNav, 'Bottom')) anatomy.header_active_shape = 'underline';
    else if (solid(css) && pale) anatomy.header_active_shape = 'pale_box';
    if (expected.primary_color && expected.anatomy?.header_active_shape === 'solid_pill'
        && distance(css.backgroundColor, expected.primary_color) > 40) {
      errors.push('header_active backgroundColor differs from primary_color');
    }
  }
  if (sidebar) {
    const group = within('sidebar_group_header', sidebar);
    anatomy.sidebar_has_group_header = Boolean(group &&
      (group.matches('[aria-expanded]') || [...group.querySelectorAll('[aria-expanded]')].some(visible)));
  }
  if (sidebar && activeSide) {
    const area = box(sidebar), rect = box(activeSide);
    const corners = radii(style(activeSide));
    if (corners.every(radius => radius === 0) && Math.abs(rect.left - area.left) <= eps
        && Math.abs(rect.right - area.right) <= eps) anatomy.sidebar_active_shape = 'full_bleed_rect';
    else if (corners.every(radius => radius > 0)) anatomy.sidebar_active_shape = 'rounded_pill';
  }
  if (activeTab && inactiveTab) {
    const activePaint = paints(activeTab), inactivePaint = paints(inactiveTab);
    const diff = distance(activePaint.backgroundColor, inactivePaint.backgroundColor);
    if (solid(activePaint) && solid(inactivePaint) && diff >= 10 && distance(activePaint.backgroundColor, '#fff') <= 12
        && (ink(activeTab, 'Top') || ink(inactiveTab, 'Bottom'))) anatomy.tabs_variant = 'card_top_accent';
    else if (ink(activeTab, 'Bottom') || bindings.tab_indicator && one('tab_indicator')) anatomy.tabs_variant = 'line';
  }
  if (actions.length) {
    const flat = actions.every(action => {
      const css = style(action);
      return !solid(css) && !['Top', 'Right', 'Bottom', 'Left'].some(edge => border(css, edge));
    });
    if (flat && within('toolbar_divider', toolbar)) anatomy.toolbar_variant = 'flat_divider_actions';
    else if (!flat) anatomy.toolbar_variant = 'button_group';
    toolbar_controls.buttons = [...new Set(actions.map(label).filter(Boolean))];
  }
  if (toolbar || bindings.toolbar_filters) {
    toolbar_controls.placeholders = [...new Set(filters.map(filter => normalize(filter.getAttribute('placeholder')
      || filter.getAttribute('data-filter-placeholder') || filter.getAttribute('aria-placeholder')
      || filter.querySelector('[placeholder],.ant-select-selection-placeholder')?.getAttribute('placeholder')
      || filter.querySelector('.ant-select-selection-placeholder')?.textContent
      || (filter instanceof HTMLSelectElement ? filter.options[0]?.textContent : ''))).filter(Boolean))];
  }
  const iconFacts = items => Object.fromEntries(items.flatMap(item => {
    const icon = [...item.querySelectorAll(bindings.icon ?? defaults.icon)].find(visible);
    if (!icon || !label(item)) return [];
    const semantic = icon.getAttribute('data-icon') || icon.getAttribute('aria-label') || icon.querySelector('title')?.textContent;
    const direction = icon.getAttribute('data-direction');
    const facts = {};
    if (semantic) facts.name = normalize(semantic);
    if (['up', 'down', 'in', 'out', 'left', 'right'].includes(direction)) facts.direction = direction;
    return Object.keys(facts).length ? [[label(item), facts]] : [];
  }));
  const icons = iconFacts(actions);
  if (Object.keys(icons).length) toolbar_controls.icons = icons;
  const navigation_icons = {};
  for (const [key, region] of Object.entries({ header: nav, sidebar })) {
    if (region) navigation_icons[key] = iconFacts(
      [...region.querySelectorAll('a,button,[role="menuitem"],[role="tab"]')].filter(visible));
  }

  const vertical = items => {
    const group = new Set(items);
    return items.some(item => {
      const next = item.nextElementSibling;
      if (!group.has(next)) return false;
      const divider = style(item, '::before');
      return border(style(next), 'Left') || border(style(item), 'Right')
        || (!['normal', 'none'].includes(divider.content) && solid(divider)
          && px(divider.width) > 0 && px(divider.width) <= 2 && px(divider.height) >= box(item).height * .35);
    });
  };
  if (headers.length) {
    anatomy.table_has_action_column = headerNames.some(name => /^(?:操作|动作|Actions?)$/i.test(name))
      || Boolean(within('action_column', table));
    const headerStyles = [...new Set(headers.map(item => Number(style(item).fontWeight)))];
    if (headerStyles.length === 1) table_chrome.header_font_weight = headerStyles[0];
    table_chrome.header_bg = paints(headers[0]);
    table_chrome.header_vertical_borders = vertical(headers);
    const sorter = bindings.sort_control ?? defaults.sort_control;
    table_chrome.sortable_columns = [...new Set(headers.filter(item => item.matches(sorter)
      || (item.tabIndex >= 0 && item.hasAttribute('aria-sort')) || [...item.querySelectorAll(sorter)].some(visible))
      .map(item => headerNames[headers.indexOf(item)]).filter(Boolean))];
    table_chrome.columns = [...new Set(headerNames.filter(Boolean))];
    density.table_header_height = box(headers[0]).height;
  }
  if (cells.length) {
    table_chrome.body_vertical_borders = vertical(cells);
    density.table_row_height = box(cells[0]).height;
  }
  if (checkbox) table_chrome.checkbox_border_radius = Math.max(...radii(style(checkbox)));
  if (table || bindings.pagination) table_chrome.pagination_visibility = pagination ? 'visible' : 'hidden';
  for (const [key, element] of Object.entries({
    header_bg: header, sidebar_bg: sidebar, menu_active_bg: activeSide,
    tabs_inactive_bg: inactiveTab, table_header_bg: headers[0],
    hero_bg_gradient: leftPanel, login_panel_bg: rightPanel, login_submit_bg: loginSubmit,
  })) if (element) region_colors[key] = paints(element);
  for (const [key, element] of Object.entries({
    header_height: header, sidebar_width: sidebar, tabs_height: tabs, toolbar_height: toolbar,
  })) if (element) density[key] = key === 'sidebar_width' ? box(element).width : box(element).height;
  const actual_fonts = [...new Map([...document.fonts].map(font => ({
    family: font.family.replace(/^["']|["']$/g, ''), status: font.status,
    style: font.style, weight: font.weight, stretch: font.stretch,
  })).map(font => [JSON.stringify(font), font])).values()];

  const bounds = { viewport_width: innerWidth, viewport_height: innerHeight,
    document_width: document.documentElement.scrollWidth };
  if (bounds.document_width > innerWidth) errors.push('document.scrollWidth exceeds viewport');
  const inside = (name, element) => {
    if (!element) return;
    const rect = box(element);
    let left = 0, right = document.documentElement.clientWidth;
    for (let parent = element.parentElement; parent && parent !== document.documentElement; parent = parent.parentElement) {
      const css = style(parent);
      if (['hidden', 'clip', 'auto', 'scroll'].includes(css.overflowX)) {
        const area = box(parent);
        left = Math.max(left, area.left + parent.clientLeft);
        right = Math.min(right, area.left + parent.clientLeft + parent.clientWidth);
      }
    }
    bounds[name] = { x: rect.x, y: rect.y, width: rect.width, height: rect.height, right: rect.right, clip_right: right };
    if (rect.left < -.01 || rect.right > innerWidth + .01
        || rect.left < left - .5 || rect.right > right + .5) errors.push(name + ' is clipped horizontally');
  };
  inside('header_right', headerRight);
  inside('toolbar_right', toolbarRight);
  filters.forEach((item, index) => {
    if (item !== toolbarRight) inside('toolbar_filter_' + index, item);
  });
  inside('pagination', pagination);
  inside('login_form', loginForm);
  inside('login_submit', loginSubmit);
  inside('left_panel', leftPanel);
  inside('right_panel', rightPanel);
  // Nested controls can overflow a wrapper whose own border box fits.
  if (pagination) {
    const controls = [...pagination.querySelectorAll('input,button,a,[role="combobox"]')].filter(visible);
    controls.forEach((item, index) => inside('pagination_control_' + index, item));
  }
  if (headerRight) {
    const controls = [...headerRight.querySelectorAll('input,button,a,[role="button"]')].filter(visible);
    controls.forEach((item, index) => inside('header_right_control_' + index, item));
  }
  if (tableScroll) {
    inside('table_scroll', tableScroll);
    if (!['auto', 'scroll'].includes(style(tableScroll).overflowX)
        || !table || !tableScroll.contains(table)) errors.push('table_scroll must contain the table and allow horizontal scrolling');
  }
  // A dedicated scrollport can clip an in-progress column. At its end the terminal
  // column must be fully reachable. Check header and body independently.
  const scrollLeft = tableScroll?.scrollLeft;
  const rtl = tableScroll && style(tableScroll).direction === 'rtl';
  if (tableScroll) tableScroll.scrollTo({ left: rtl ? -tableScroll.scrollWidth : tableScroll.scrollWidth, behavior: 'instant' });
  try {
    for (const [name, list] of [['table_last_header', headers], ['table_last_cell', cells]]) {
      const last = list.filter(item => !tableScroll || tableScroll.contains(item))
        .toSorted((a, b) => rtl ? box(a).left - box(b).left : box(b).right - box(a).right)[0];
      inside(name, last);
    }
  } finally {
    if (tableScroll) tableScroll.scrollTo({ left: scrollLeft, behavior: 'instant' });
  }
  for (const name of Object.keys(bindings)) {
    if (['table_body_cells', 'sort_control', 'action_column', 'breadcrumb', 'page_title', 'content_card',
      'sidebar_group_header', 'toolbar_divider', 'icon', 'pagination'].includes(name) || name.startsWith('login_')) continue;
    if (!one(name)) errors.push('Missing visible visual binding: ' + name);
  }

  const compare = (path, want, got) => {
    if (path.endsWith('.backgroundColor') && typeof got === 'string') {
      if (CSS.supports('background-color', want) && distance(want, got) <= 3) return;
    } else if (path.endsWith('.backgroundImage') && typeof got === 'string') {
      const sample = document.createElement('span');
      sample.style.backgroundImage = want;
      document.body.append(sample);
      const computed = style(sample).backgroundImage;
      sample.remove();
      if (sample.style.backgroundImage && computed === got) return;
    } else if (Array.isArray(want) && Array.isArray(got)) {
      const subset = path.startsWith('toolbar_controls.') || path === 'actual_fonts';
      const unordered = path === 'table_chrome.sortable_columns';
      const match = (item, value) => typeof item === 'object' && item !== null
        ? Object.entries(item).every(([key, field]) => value?.[key] === field) : item === value;
      if (subset ? want.every(item => got.some(value => match(item, value)))
        : want.length === got.length && want.every((item, i) => unordered ? got.includes(item) : match(item, got[i]))) return;
    } else if (want && typeof want === 'object' && !Array.isArray(want)) {
      for (const [key, value] of Object.entries(want)) compare(path + '.' + key, value, got?.[key]);
      return;
    } else if (path.startsWith('density.') && typeof got === 'number' && Math.abs(want - got) <= 2) {
      return;
    } else if (path.startsWith('layout.') && typeof want === 'number' &&
               typeof got === 'number' && Math.abs(want - got) <= .05 + 1e-9) {
      return;
    } else if (want === got) return;
    errors.push(path + ': expected ' + JSON.stringify(want) + ', observed ' + JSON.stringify(got));
  };
  const facts = { anatomy, table_chrome, density, region_colors, actual_fonts, toolbar_controls, navigation_icons };
  if (layoutMode) facts.layout_mode = layoutMode;
  if (Object.keys(layout).length) facts.layout = layout;
  if (Object.keys(loginSlots).length) facts.login_slots = loginSlots;
  if (Object.keys(loginControls).length) facts.login_controls = loginControls;
  for (const [key, want] of Object.entries(expected)) {
    if (key !== 'primary_color') compare(key, want, facts[key]);
  }
  return { ...facts, bounds, errors };
}
