// Global function for chapter switching
function showChapter(id) {
  document.querySelectorAll('.chapter').forEach(c => c.classList.remove('active'));
  document.querySelectorAll('.ch-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  event.target.classList.add('active');
  window.scrollTo({top: 0, behavior: 'smooth'});
}

// Initialize all interactive features when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Progress bar on scroll
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = (scrollTop / docHeight) * 100;
    document.getElementById('progress').style.width = pct + '%';
  });

  // Accordion functionality
  document.querySelectorAll('.acc-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      item.classList.toggle('open');
    });
  });

  // Generate floating particles
  const particleContainer = document.getElementById('particles');
  for(let i = 0; i < 15; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (8 + Math.random() * 15) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.width = p.style.height = (1 + Math.random() * 3) + 'px';
    const colors = ['rgba(124,58,237,0.5)','rgba(6,182,212,0.5)','rgba(16,185,129,0.5)'];
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    particleContainer.appendChild(p);
  }

  // Scroll reveal observer
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
  }, {threshold: 0.1});
  document.querySelectorAll('.card, .highlight-box, .formula').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
});