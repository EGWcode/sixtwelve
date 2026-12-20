// Shared by the concept sites: lets the SIX TWELVE showcase scroll a preview.
addEventListener('message', (e) => {
  const d = e.data;
  if (!d || d.st !== 'scroll') return;
  const max = document.documentElement.scrollHeight - innerHeight;
  scrollTo({ top: max * Math.min(d.to, 1), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});
document.querySelectorAll('a[href="#"]').forEach((a) => a.addEventListener('click', (e) => e.preventDefault()));
