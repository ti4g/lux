// Typing effect for hero boot sequence
function runBootSequence() {
  const lines = document.querySelectorAll('.hero__line');
  const brand = document.getElementById('heroBrand');
  const tagline = document.getElementById('heroTagline');
  const cta = document.getElementById('heroCta');
  const charSpeed = 28;
  const lineDelay = 240;
  let totalDelay = 300;

  lines.forEach(function (line, i) {
    var text = line.getAttribute('data-text');
    if (!text) {
      totalDelay += lineDelay;
      return;
    }

    setTimeout(function () {
      line.classList.add('typed');
      typeText(line, text, charSpeed);
    }, totalDelay);

    totalDelay += text.length * charSpeed + lineDelay;
  });

  // Show brand after boot lines
  setTimeout(function () {
    brand.classList.add('visible');
  }, totalDelay);

  // Show tagline
  setTimeout(function () {
    tagline.classList.add('visible');
  }, totalDelay + 420);

  // Show CTA
  setTimeout(function () {
    cta.classList.add('visible');
  }, totalDelay + 620);
}

function typeText(element, text, speed) {
  var i = 0;
  var cursor = document.createElement('span');
  cursor.textContent = '\u2588';
  cursor.style.animation = 'blink 1s step-end infinite';
  cursor.style.color = 'var(--accent)';
  element.textContent = '';
  element.appendChild(cursor);

  function type() {
    if (i < text.length) {
      cursor.before(text.charAt(i));
      i++;
      setTimeout(type, speed);
    } else {
      cursor.remove();
    }
  }
  type();
}
