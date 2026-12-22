// Фільтрація та підсвічування колонок таблиці послуг
document.addEventListener('DOMContentLoaded', function() {
  const bodyTypeItems = document.querySelectorAll('.services__body-type-item');
  const bodyTypeSelect = document.getElementById('body-type-select');
  const tableCells = document.querySelectorAll('[data-column]');
  const tableHeaders = document.querySelectorAll('.services__table-header-cell[data-column]');

  let activeBodyType = null;

  function isMobile() {
    return window.innerWidth < 480;
  }

  function highlightColumn(bodyType) {
    bodyTypeItems.forEach(item => {
      item.classList.remove('services__body-type-item--active');
    });

    tableCells.forEach(cell => {
      cell.classList.remove('services__table-price-value--highlighted');
      cell.classList.remove('services__table-price-value--mobile-visible');
    });

    tableHeaders.forEach(header => {
      header.classList.remove('services__table-price--highlighted');
      header.classList.remove('services__table-price--mobile-visible');
    });

    if (activeBodyType === bodyType && !isMobile()) {
      activeBodyType = null;
      if (bodyTypeSelect) {
        bodyTypeSelect.value = 'm';
      }
      return;
    }

    activeBodyType = bodyType;
    const clickedItem = document.querySelector(`[data-body-type="${bodyType}"]`);
    if (clickedItem) {
      clickedItem.classList.add('services__body-type-item--active');
    }

    if (bodyTypeSelect) {
      bodyTypeSelect.value = bodyType;
    }

    const cellsToHighlight = document.querySelectorAll(`[data-column="${bodyType}"]`);
    cellsToHighlight.forEach(cell => {
      cell.classList.add('services__table-price-value--highlighted');
      if (isMobile()) {
        cell.classList.add('services__table-price-value--mobile-visible');
      }
    });

    const headersToHighlight = document.querySelectorAll(`.services__table-header-cell[data-column="${bodyType}"]`);
    headersToHighlight.forEach(header => {
      header.classList.add('services__table-price--highlighted');
      if (isMobile()) {
        header.classList.add('services__table-price--mobile-visible');
      }
    });

    if (highlightColumn.shouldScroll) {
      const table = document.querySelector('.services__price-table-wrapper');
      if (table) {
        table.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
    highlightColumn.shouldScroll = true;
  }
  highlightColumn.shouldScroll = false;

  if (bodyTypeSelect) {
    bodyTypeSelect.addEventListener('change', function() {
      const selectedType = this.value;
      if (selectedType) {
        highlightColumn(selectedType);
      }
    });
  }

  bodyTypeItems.forEach(item => {
    const bodyType = item.getAttribute('data-body-type');

    item.addEventListener('click', function() {
      highlightColumn(bodyType);
    });

    item.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        highlightColumn(bodyType);
      }
    });
  });

  if (bodyTypeSelect && bodyTypeSelect.value) {
    highlightColumn(bodyTypeSelect.value);
  }

  let resizeTimer;
  let wasMobile = isMobile();
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
      const nowMobile = isMobile();

      if (wasMobile !== nowMobile && activeBodyType) {
        highlightColumn(activeBodyType);
      }
      wasMobile = nowMobile;
    }, 250);
  });
});

// Розкриття рядка послуги: опис, склад робіт і CTA
document.addEventListener('DOMContentLoaded', function () {
  const panelsRoot = document.getElementById('js-services-panels');
  if (!panelsRoot) return;

  panelsRoot.querySelectorAll('.services__service-details').forEach(function (details) {
    if (details.querySelector('.services__service-details-inner')) return;
    const inner = document.createElement('div');
    inner.className = 'services__service-details-inner';
    while (details.firstChild) inner.appendChild(details.firstChild);
    details.appendChild(inner);
    details.hidden = false;
    details.setAttribute('aria-hidden', 'true');
    details.inert = true;
  });

  function setDetailsState(block, isOpen) {
    const row = block.querySelector('.services__table-row');
    const details = block.querySelector('.services__service-details');
    block.classList.toggle('services__service-block--open', isOpen);
    if (row) row.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (!details) return;

    details.hidden = false;
    details.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    details.inert = !isOpen;
  }

  function closeAllServices(exceptBlock) {
    panelsRoot.querySelectorAll('.services__service-block--open').forEach(function (block) {
      if (block === exceptBlock) return;
      setDetailsState(block, false);
    });
  }

  function toggleService(row) {
    const block = row.closest('.services__service-block');
    if (!block) return;
    const details = block.querySelector('.services__service-details');
    if (!details) return;

    const willOpen = !block.classList.contains('services__service-block--open');
    closeAllServices(block);
    setDetailsState(block, willOpen);
  }

  panelsRoot.addEventListener('click', function (e) {
    if (e.target.closest('.js-contact-open')) return;
    const row = e.target.closest('.services__table-row');
    if (!row || !panelsRoot.contains(row)) return;
    toggleService(row);
  });

  panelsRoot.addEventListener('keydown', function (e) {
    const row = e.target.closest('.services__table-row');
    if (!row || (e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    toggleService(row);
  });

  window.tenetCloseServiceDetails = closeAllServices;
});

// Перемикання категорій: одна таблиця показується, решта приховані
document.addEventListener('DOMContentLoaded', function () {
  const tablist = document.querySelector('.services__category-tabs');
  if (!tablist) return;

  const tabs = document.querySelectorAll('.services__category-tab[data-category]');
  const panels = document.querySelectorAll('.services__category-panel[data-category]');
  if (!tabs.length || !panels.length) return;

  const categorySelect = document.getElementById('js-category-select');
  const validCategories = Array.from(tabs).map(function (tab) {
    return tab.getAttribute('data-category');
  });

  function categoryFromHash() {
    const hash = (window.location.hash || '').replace('#', '');
    return validCategories.indexOf(hash) !== -1 ? hash : null;
  }

  function syncHash(category) {
    if (!category || categoryFromHash() === category) return;
    const scrollY = window.scrollY;
    window.location.hash = category;
    window.scrollTo(0, scrollY);
  }

  function showPanel(category, updateHash) {
    tabs.forEach(function (tab) {
      const isActive = tab.getAttribute('data-category') === category;
      tab.classList.toggle('services__category-tab--active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    panels.forEach(function (panel) {
      const isActive = panel.getAttribute('data-category') === category;
      panel.classList.toggle('services__category-panel--active', isActive);
      panel.hidden = !isActive;
    });
    if (categorySelect) categorySelect.value = category;
    if (typeof window.tenetCloseServiceDetails === 'function') {
      window.tenetCloseServiceDetails();
    }
    if (updateHash) syncHash(category);
  }

  function openCategoryFromHash(shouldScroll) {
    const category = categoryFromHash();
    if (!category) return;
    showPanel(category, false);
    if (!shouldScroll) return;
    const priceSection = document.getElementById('services-price');
    const tabsAnchor = document.getElementById('js-services-tabs') || priceSection;
    if (tabsAnchor) {
      tabsAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  openCategoryFromHash(true);

  window.addEventListener('hashchange', function () {
    openCategoryFromHash(false);
  });

  window.addEventListener('pageshow', function () {
    openCategoryFromHash(false);
  });

  tablist.addEventListener('click', function (e) {
    const tab = e.target.closest('.services__category-tab[data-category]');
    if (!tab) return;
    const category = tab.getAttribute('data-category');
    if (category) showPanel(category, true);
  });

  tablist.addEventListener('keydown', function (e) {
    const tab = e.target.closest('.services__category-tab[data-category]');
    if (!tab || (e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    const category = tab.getAttribute('data-category');
    if (category) showPanel(category, true);
  });

  if (categorySelect) {
    categorySelect.addEventListener('change', function () {
      if (this.value) showPanel(this.value, true);
    });
  }
});
