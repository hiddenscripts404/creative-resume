// Smooth scroll for any internal links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Print helper
function downloadPDF() {
  window.print();
}

// Set current year in footer dynamically
const footerYear = document.querySelector('.resume-footer p');
if (footerYear) {
  footerYear.innerHTML = footerYear.innerHTML.replace('2026', new Date().getFullYear());
}

console.log('Creative Resume loaded — Built in Termux by Warren');
