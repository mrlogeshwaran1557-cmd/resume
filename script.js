/* =====================================================
   LOGESHWARAN R – Resume Website JavaScript
   ===================================================== */

// ── Navbar scroll effect ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Smooth active nav link highlight ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? '#fff' : '';
    link.style.background = link.getAttribute('href') === `#${current}` ? 'rgba(108,99,255,.18)' : '';
  });
}
window.addEventListener('scroll', updateActiveLink);

// ── Intersection Observer for AOS ──
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('aos-active');
          // Animate progress bars inside cards
          const fills = entry.target.querySelectorAll('.prog-fill');
          fills.forEach(f => f.classList.add('animated'));
        }, i * 100);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));

// ── Progress bar animation on scroll ──
const progObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.prog-fill').forEach(f => f.classList.add('animated'));
        progObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);
document.querySelectorAll('.timeline-card').forEach(card => progObserver.observe(card));

// ── Typing effect for hero title ──
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  const text = heroTitle.textContent;
  heroTitle.textContent = '';
  let i = 0;
  function typeChar() {
    if (i < text.length) {
      heroTitle.textContent += text[i++];
      setTimeout(typeChar, 55);
    }
  }
  setTimeout(typeChar, 800);
}

// ── Particle cursor trail ──
const canvas = document.createElement('canvas');
canvas.id = 'trail-canvas';
Object.assign(canvas.style, {
  position: 'fixed', top: 0, left: 0, pointerEvents: 'none',
  zIndex: 9999, width: '100%', height: '100%'
});
document.body.appendChild(canvas);
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const particles = [];
let mouse = { x: -999, y: -999 };

window.addEventListener('mousemove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  for (let i = 0; i < 2; i++) {
    particles.push({
      x: mouse.x + (Math.random() - .5) * 8,
      y: mouse.y + (Math.random() - .5) * 8,
      vx: (Math.random() - .5) * 1.5,
      vy: (Math.random() - .5) * 1.5 - 1,
      life: 1,
      size: Math.random() * 4 + 1,
      hue: Math.random() * 60 + 240  // purple-blue range
    });
  }
});

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy;
    p.life -= 0.025;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.life * 0.6})`;
    ctx.fill();
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ── Stagger skill cards on load ──
window.addEventListener('load', () => {
  document.querySelectorAll('.skill-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 80}ms`;
  });
});

// ── Counter animation for hero stats ──
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const step = target / 40;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current) + suffix;
    }
  }, 40);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      const targets = [2, 3, 3];
      const suffixes = ['+', '+', '×'];
      nums.forEach((num, i) => animateCounter(num, targets[i], suffixes[i]));
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ── Mobile nav toggle (hamburger) ──
const navInner = document.querySelector('.nav-inner');
const hamburger = document.createElement('button');
hamburger.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
  <line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/>
</svg>`;
Object.assign(hamburger.style, {
  display: 'none', background: 'rgba(108,99,255,.15)', border: '1px solid rgba(108,99,255,.3)',
  color: '#fff', padding: '8px', borderRadius: '8px', cursor: 'pointer',
  marginLeft: 'auto'
});
navInner.appendChild(hamburger);

// Mobile menu drawer
const drawer = document.createElement('div');
drawer.innerHTML = `<ul style="list-style:none;padding:16px;display:flex;flex-direction:column;gap:4px;">
  ${['about','education','skills','projects','certifications','contact'].map(s =>
    `<li><a href="#${s}" style="display:block;padding:12px 16px;color:#e2e8f0;text-decoration:none;font-weight:500;border-radius:8px;transition:.2s;" 
      onmouseover="this.style.background='rgba(108,99,255,.15)'" onmouseout="this.style.background=''">${s.charAt(0).toUpperCase()+s.slice(1)}</a></li>`
  ).join('')}
</ul>`;
Object.assign(drawer.style, {
  display: 'none', position: 'fixed', top: '70px', left: 0, right: 0,
  background: 'rgba(10,10,20,.97)', backdropFilter: 'blur(20px)',
  borderBottom: '1px solid rgba(108,99,255,.18)', zIndex: 99,
  animation: 'fadeDown .25s ease'
});
document.body.appendChild(drawer);

const style = document.createElement('style');
style.textContent = `@keyframes fadeDown { from{ opacity:0; transform:translateY(-10px); } to{ opacity:1; transform:translateY(0); } }`;
document.head.appendChild(style);

function checkMobile() {
  if (window.innerWidth <= 900) {
    hamburger.style.display = 'flex';
  } else {
    hamburger.style.display = 'none';
    drawer.style.display = 'none';
  }
}
checkMobile();
window.addEventListener('resize', checkMobile);

hamburger.addEventListener('click', () => {
  const open = drawer.style.display === 'block';
  drawer.style.display = open ? 'none' : 'block';
});

drawer.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => { drawer.style.display = 'none'; });
});

console.log('%c⚡ Logeshwaran R – Resume Website', 'color:#6c63ff;font-size:18px;font-weight:800;');
console.log('%c Built with passion. Designed to impress.', 'color:#94a3b8;font-size:13px;');
