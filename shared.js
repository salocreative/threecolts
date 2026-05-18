// Threecolts Brand Guidelines — shared.js

// Mark the active sidebar link based on the current page filename. Also
// promotes the parent <li> chain (for future nested pages) so an active
// child can highlight its section.
(function () {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  const links = document.querySelectorAll('.nav-sections a, .nav-links a');
  links.forEach(function (a) {
    const href = (a.getAttribute('href') || '').split('#')[0];
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
      let li = a.closest('li');
      while (li) {
        li.classList.add('has-active-child');
        const parentLi = li.parentElement && li.parentElement.closest('li');
        li = parentLi;
      }
    }
  });
})();

// Mobile sidebar toggle
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  const backdrop = document.querySelector('.nav-backdrop');
  if (!toggle || !nav) return;

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
  }

  toggle.addEventListener('click', function () {
    setOpen(!nav.classList.contains('is-open'));
  });
  if (backdrop) backdrop.addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
  // Close after navigating via a sidebar link on small screens
  nav.addEventListener('click', function (e) {
    const a = e.target.closest('a');
    if (a && window.matchMedia('(max-width: 960px)').matches) setOpen(false);
  });
})();

// Context pack download — bundle all MD files
function downloadContextPack() {
  const files = [
    '01-brand-overview.md',
    '02-logo-system.md',
    '03-colour-system.md',
    '04-typography.md',
    '05-marketing-templates.md',
    '06-brand-gaps.md',
    '07-platform-ui.md'
  ];
  files.forEach(function (f, i) {
    setTimeout(function () {
      const a = document.createElement('a');
      a.href = f;
      a.download = f;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }, i * 300);
  });
}
