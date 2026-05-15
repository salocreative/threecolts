// Threecolts Brand Guidelines — shared.js

// Mark active nav link based on current page filename
(function () {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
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
    '06-brand-gaps-and-recommendations.md',
    '07-platform-ui.md'
  ];
  // If files are co-located, open each for download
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
