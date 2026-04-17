// Mobile menu toggle
function toggleMenu() {
  const nav = document.querySelector('.nav-links');
  nav.classList.toggle('open');
}

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('open');
  });
});

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.post-card, .cat-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// Newsletter button feedback
const btn = document.querySelector('.newsletter-form button');
const input = document.querySelector('.newsletter-form input');
if (btn && input) {
  btn.addEventListener('click', () => {
    if (input.value.includes('@')) {
      btn.textContent = '✓ Subscribed!';
      btn.style.background = '#006600';
      input.value = '';
      setTimeout(() => { btn.textContent = 'Subscribe →'; btn.style.background = ''; }, 3000);
    } else {
      input.style.borderColor = 'var(--red-bright)';
      setTimeout(() => { input.style.borderColor = ''; }, 1500);
    }
  });
}
