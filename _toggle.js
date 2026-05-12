/* Project convention (FaqItem.tsx): role="button" + aria-expanded + state managed in JS.
   Not using native <details> because the codebase doesn't. */
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.toggle-row');
  if (!btn) return;
  const expanded = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!expanded));
  const panelId = btn.getAttribute('aria-controls');
  const panel = document.getElementById(panelId);
  if (panel) panel.hidden = expanded;
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const btn = e.target.closest('.toggle-row');
  if (!btn) return;
  e.preventDefault();
  btn.click();
});
