const filtersToggle = document.querySelector('.filters-toggle');
const catalogSearch = document.getElementById('catalog-search');

if (filtersToggle) {
  filtersToggle.closest('.filters').classList.add('is-collapsible');
  filtersToggle.hidden = false;

  filtersToggle.addEventListener('click', () => {
    const expanded = filtersToggle.getAttribute('aria-expanded') === 'true';
    filtersToggle.setAttribute('aria-expanded', String(!expanded));
  });
}

function openCatalogSearch() {
  if (catalogSearch && location.hash === '#catalog-search') {
    catalogSearch.open = true;
  }
}

openCatalogSearch();
window.addEventListener('hashchange', openCatalogSearch);
