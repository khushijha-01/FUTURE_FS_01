// ============================================================
//  PORTFOLIO – script.js
// ============================================================

/* ── 1. NAVBAR: shrink on scroll + active link highlight ── */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Shrink navbar
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Highlight active nav link
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = 'var(--accent)';
    }
  });
});

/* ── 2. HAMBURGER MENU (mobile) ── */
const hamburger = document.getElementById('hamburger');
const navLinksMenu = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinksMenu.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinksMenu.classList.remove('open');
  });
});

/* ── 3. FADE-IN ON SCROLL (Intersection Observer) ── */
const fadeElements = document.querySelectorAll(
  '.hero-content, .hero-image, .about-text, .about-cards, ' +
  '.skill-category, .project-card, .contact-info, .contact-form, ' +
  '.info-card, .section-header'
);

// Add fade-in class to all target elements
fadeElements.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger the animations slightly
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 60);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeElements.forEach(el => observer.observe(el));

/* ── 4. SKILL BARS animation ── */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const width = fill.getAttribute('data-width');
      fill.style.width = width + '%';
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));

/* ── 5. CONTACT FORM handling ── */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = contactForm.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  // Simulate sending (replace with real EmailJS / Formspree / API call)
  setTimeout(() => {
    btn.textContent = 'Send Message ✉️';
    btn.disabled = false;
    contactForm.reset();
    formSuccess.style.display = 'block';

    setTimeout(() => {
      formSuccess.style.display = 'none';
    }, 5000);
  }, 1500);
});

/* ── 6. SMOOTH SCROLL for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ── 7. TYPING EFFECT for hero title ── */
const titleEl = document.querySelector('.hero-title');
if (titleEl) {
  const titles = [
    'Full Stack Web Developer',
    'React + Node.js Developer',
    'MERN Stack Developer',
    'GBU Student 🎓 | Future Interns 🚀'
  ];
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeTitle() {
    const current = titles[titleIndex];

    if (!isDeleting) {
      titleEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(typeTitle, 2000); // pause before deleting
        return;
      }
    } else {
      titleEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
      }
    }
    setTimeout(typeTitle, isDeleting ? 60 : 100);
  }

  // Start after a short delay
  setTimeout(typeTitle, 1200);
}

/* ── 8. CURSOR GLOW effect (desktop only) ── */
if (window.innerWidth > 768) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 300px; height: 300px; border-radius: 50%;
    background: radial-gradient(circle, rgba(200,255,0,0.06) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}

console.log('%c👋 Portfolio by Future Interns – FUTURE_FS_01', 'color:#c8ff00; font-size:14px; font-weight:bold;');
