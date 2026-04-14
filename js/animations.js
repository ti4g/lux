// GSAP ScrollTrigger animations
function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Navbar scroll effect
  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: function (self) {
      var navbar = document.getElementById('navbar');
      if (self.scroll() > 80) {
        navbar.classList.add('navbar--scrolled');
      } else {
        navbar.classList.remove('navbar--scrolled');
      }
    }
  });

  // ===== HOW IT WORKS — Terminal reveal =====
  // Each step "boots up" like a terminal window opening
  gsap.utils.toArray('.step').forEach(function (step, i) {
    gsap.set(step, { opacity: 0, scale: 0.95, clipPath: 'inset(0 100% 0 0)' });

    ScrollTrigger.create({
      trigger: step,
      start: 'top 85%',
      once: true,
      onEnter: function () {
        gsap.to(step, {
          opacity: 1,
          scale: 1,
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.7,
          delay: i * 0.2,
          ease: 'power3.out'
        });

        // Type the step number after reveal
        var num = step.querySelector('.step__number');
        if (num) {
          var original = num.textContent;
          num.textContent = '';
          gsap.delayedCall(0.3 + i * 0.2, function () {
            typeInElement(num, original, 80);
          });
        }
      }
    });
  });

  // ===== LINUX POWER — Stats glitch-in =====
  gsap.utils.toArray('.stat').forEach(function (stat, i) {
    gsap.set(stat, { opacity: 0, y: 20 });

    ScrollTrigger.create({
      trigger: stat,
      start: 'top 85%',
      once: true,
      onEnter: function () {
        // Glitch flash before reveal
        var tl = gsap.timeline({ delay: i * 0.12 });

        tl.to(stat, { opacity: 0.3, y: 10, duration: 0.05 })
          .to(stat, { opacity: 0, y: 15, duration: 0.05 })
          .to(stat, { opacity: 0.6, y: 5, x: -3, duration: 0.05 })
          .to(stat, { opacity: 0, y: 12, x: 2, duration: 0.04 })
          .to(stat, { opacity: 1, y: 0, x: 0, duration: 0.3, ease: 'power2.out' });
      }
    });
  });

  // Counter animation for stats with data-target
  gsap.utils.toArray('.stat__value[data-target]').forEach(function (el) {
    var target = parseInt(el.getAttribute('data-target'));
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: function () {
        var obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          delay: 0.5,
          ease: 'power2.out',
          onUpdate: function () {
            el.textContent = Math.round(obj.val);
          }
        });
      }
    });
  });

  // ===== DEVICES — Stagger from bottom like rising from a surface =====
  gsap.utils.toArray('.device').forEach(function (device, i) {
    gsap.set(device, { opacity: 0, y: 60, rotateX: 15 });

    ScrollTrigger.create({
      trigger: '.devices__grid',
      start: 'top 80%',
      once: true,
      onEnter: function () {
        gsap.to(device, {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          delay: i * 0.15,
          ease: 'back.out(1.2)'
        });
      }
    });
  });

  // ===== GAMES — Cards flip in like loading a library =====
  gsap.utils.toArray('.game-card').forEach(function (card, i) {
    gsap.set(card, { opacity: 0, rotateY: -90, transformPerspective: 800 });

    ScrollTrigger.create({
      trigger: card,
      start: 'top 90%',
      once: true,
      onEnter: function () {
        gsap.to(card, {
          opacity: 1,
          rotateY: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: 'power3.out'
        });
      }
    });
  });

  // ===== SECTION LABELS — Scan line reveal =====
  gsap.utils.toArray('.section__label').forEach(function (label) {
    gsap.set(label, { clipPath: 'inset(0 100% 0 0)' });

    ScrollTrigger.create({
      trigger: label,
      start: 'top 90%',
      once: true,
      onEnter: function () {
        gsap.to(label, {
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.8,
          ease: 'power2.inOut'
        });
      }
    });
  });

  // ===== EARLY ACCESS — Terminal form materializes =====
  var termForm = document.querySelector('.terminal-form');
  if (termForm) {
    gsap.set(termForm, { opacity: 0, scale: 0.97, boxShadow: '0 0 0px var(--accent)' });

    ScrollTrigger.create({
      trigger: termForm,
      start: 'top 85%',
      once: true,
      onEnter: function () {
        var tl = gsap.timeline();
        tl.to(termForm, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' })
          .to(termForm, { boxShadow: '0 0 20px rgba(200, 168, 78, 0.15)', duration: 0.4 })
          .to(termForm, { boxShadow: '0 0 0px rgba(200, 168, 78, 0)', duration: 0.6 });
      }
    });
  }

  // ===== TAGLINES — Character-by-character reveal =====
  gsap.utils.toArray('.devices__tagline, .games__tagline, .early-access__msg, .linux-power__intro').forEach(function (el) {
    gsap.set(el, { opacity: 0 });

    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: function () {
        gsap.to(el, { opacity: 1, duration: 0.01 });
        typeInElement(el, el.textContent, 25);
      }
    });
  });

  // Code rain for linux-power section
  initCodeRain();
}

// Helper: type text into an element character by character
function typeInElement(el, text, speed) {
  el.textContent = '';
  var cursor = document.createElement('span');
  cursor.textContent = '\u2588';
  cursor.className = 'typing-cursor';
  cursor.style.cssText = 'animation:blink 1s step-end infinite;color:var(--accent);';
  el.appendChild(cursor);

  var i = 0;
  function type() {
    if (i < text.length) {
      cursor.before(text.charAt(i));
      i++;
      setTimeout(type, speed);
    } else {
      // Remove cursor after a short delay
      setTimeout(function () {
        cursor.remove();
      }, 1500);
    }
  }
  type();
}

function initCodeRain() {
  var container = document.getElementById('codeRain');
  if (!container) return;

  var snippets = [
    'sudo apt install mesa-vulkan',
    'export DISPLAY=:0',
    'nvidia-smi --query-gpu',
    'ffmpeg -hwaccel cuda',
    'systemctl start lux-stream',
    'ping -c 1 cloud.lux.gg',
    'cat /proc/cpuinfo | grep model',
    'vulkaninfo --summary',
    'docker run lux/gameserver',
    'echo $XDG_RUNTIME_DIR',
    'dxvk: Vulkan 1.3 OK',
    'proton: prefix ready',
    'latency: 12ms avg',
    'fps: 60 stable',
    'gpu: RTX 4090 [OK]'
  ];

  for (var i = 0; i < 12; i++) {
    var line = document.createElement('div');
    line.textContent = snippets[Math.floor(Math.random() * snippets.length)];
    line.style.cssText =
      'position:absolute;' +
      'white-space:nowrap;' +
      'font-family:var(--font-mono);' +
      'font-size:12px;' +
      'color:var(--text-muted);' +
      'top:' + (Math.random() * 100) + '%;' +
      'left:' + (Math.random() * 100) + '%;' +
      'animation:float ' + (8 + Math.random() * 12) + 's linear infinite;' +
      'animation-delay:' + (Math.random() * -10) + 's;';
    container.appendChild(line);
  }

  if (!document.getElementById('codeRainStyle')) {
    var style = document.createElement('style');
    style.id = 'codeRainStyle';
    style.textContent =
      '@keyframes float {' +
      '0% { transform: translateY(0) translateX(0); opacity: 0; }' +
      '10% { opacity: 1; }' +
      '90% { opacity: 1; }' +
      '100% { transform: translateY(-100px) translateX(50px); opacity: 0; }' +
      '}';
    document.head.appendChild(style);
  }
}
