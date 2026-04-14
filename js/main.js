// Main initialization
document.addEventListener('DOMContentLoaded', function () {
  // Run boot sequence
  if (typeof runBootSequence === 'function') {
    runBootSequence();
  }

  // Init GSAP animations
  if (typeof initAnimations === 'function') {
    initAnimations();
  }

  // Hamburger menu
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      var isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
      mobileMenu.hidden = isExpanded;
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      });
    });
  }

  // Smooth scroll for anchor links (native)
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Early access form
  var form = document.getElementById('earlyAccessForm');
  var status = document.getElementById('formStatus');

  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var usernameInput = document.getElementById('username');
      var username = usernameInput ? usernameInput.value : 'jogador';
      status.textContent = '> Solicitação enviada. Bem-vindo, ' + username + '.';
      form.reset();
      setTimeout(function () {
        status.textContent = '';
      }, 5000);
    });
  }
});
