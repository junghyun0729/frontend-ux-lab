const themeButton = document.querySelector('.theme-button');
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeButton.textContent = dark ? '☼' : '☾';
  themeButton.setAttribute('aria-label', dark ? '라이트 모드 켜기' : '다크 모드 켜기');
}
updateThemeButton();
themeButton.addEventListener('click', () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('ux-lab-theme', root.dataset.theme); } catch {}
  updateThemeButton();
});

const catalog = document.querySelector('#catalog');
if (catalog) {
  const sketches = [
    ['',''], ['',''], ['',''], ['','¤',''], ['','',''], ['','●'],
    ['','●'], ['✓','✓'], ['160','600'], ['!','!'], ['',''], ['○','✓'],
    ['＋','●'], ['＋','＋'], ['A','B','C'], ['123','456','789'],
    ['…','✓'], ['010','010–'], ['⌕','검색'], ['≡','보관','이동']
  ];
  const groups = ['Animation', 'Usability'];
  catalog.innerHTML = groups.map(group => {
    const items = labCatalog.filter(item => item.group === group);
    return `<section class="${group.toLowerCase()}" data-group="${group}" aria-labelledby="group-${group}">
      <div class="group-heading ${group.toLowerCase()}"><span class="group-indicator" aria-hidden="true"></span><h3 id="group-${group}">${group === 'Animation' ? 'Animation Principles' : 'UX & Usability Principles'}</h3><span class="count">${items.length}</span></div>
      <div class="card-grid">${items.map(item => `<a class="catalog-card" href="examples/${item.id}-${item.slug}/index.html">
        <div class="card-preview" aria-hidden="true"><span class="card-number">${item.id}</span><div class="sketch art-${item.id}">${sketches[Number(item.id)-1].map(shape => `<i><span>${shape}</span></i>`).join('')}</div></div>
        <div class="card-text"><h4><span class="visually-hidden">${item.id} </span>${item.ko}</h4><p class="english" lang="en">${item.en}</p><p class="description">${item.description}</p></div></a>`).join('')}</div>
    </section>`;
  }).join('');
  const filters = [...document.querySelectorAll('[data-filter]')];
  for (const button of filters) {
    button.addEventListener('click', () => {
      const group = button.dataset.filter;
      filters.forEach(item => item.setAttribute('aria-pressed', item === button));
      for (const section of catalog.children) {
        section.hidden = group !== 'All' && group !== section.dataset.group;
      }
      const total = labCatalog.filter(item => group === 'All' || group === item.group).length;
      document.querySelector('#filter-status').textContent = `${total}개의 실습 표시`;
    });
  }
}
