function submitForm() {
    alert("Form submitted!");
}


// Back to Top Button functionality
const backToTopButton = document.getElementById('back-to-top');

if (backToTopButton) {
  const toggleBackToTop = () => {
    const shouldShow = window.scrollY > 200;
    backToTopButton.classList.toggle('show', shouldShow);
  };

  // initialize state in case page loads scrolled
  toggleBackToTop();

  window.addEventListener('scroll', toggleBackToTop, { passive: true });

  backToTopButton.addEventListener('click', function(){
      window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Footer year
document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});