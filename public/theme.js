try {
  if (localStorage.getItem('portfolio-theme') === 'light') {
    document.documentElement.dataset.theme = 'light'
  }
} catch {
  // Dark mode is the default when browser storage is unavailable.
}
