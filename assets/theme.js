(() => {
  let preference;
  try { preference = localStorage.getItem('ux-lab-theme'); } catch {}
  document.documentElement.dataset.theme = preference ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
})();
