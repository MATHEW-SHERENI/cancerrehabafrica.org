// Scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.animate-up').forEach(el => observer.observe(el));

  // Mobile nav
  function toggleNav() {
    document.getElementById('navLinks').classList.toggle('open');
  }

  // Read more / Read less for Cancer Care Giving card
  const caregivingCard = document.getElementById('caregiving-card');
  const caregivingFull = document.getElementById('caregiving-full');
  const caregivingBtn = document.getElementById('caregiving-read-more');
  if (caregivingCard && caregivingFull && caregivingBtn) {
    caregivingBtn.addEventListener('click', () => {
      const isExpanded = caregivingCard.classList.toggle('expanded');
      caregivingFull.setAttribute('aria-hidden', !isExpanded);
      caregivingBtn.setAttribute('aria-expanded', isExpanded);
      caregivingBtn.textContent = isExpanded ? 'Read less' : 'Read more';
    });
  }

  // Active nav on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let scrollY = window.scrollY;
    sections.forEach(s => {
      const top = s.offsetTop - 160;
      const bottom = top + s.offsetHeight;
      const id = s.getAttribute('id');
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) {
        if (scrollY >= top && scrollY < bottom) link.classList.add('active');
        else link.classList.remove('active');
      }
    });
  });