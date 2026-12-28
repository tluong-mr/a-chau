// A Chau — Interactive Carousel, Menu Filtering, and Mobile Navigation

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------
  // 1. Hero Feature Slider (K Sandwiches style)
  // ------------------------------------------------------------------
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dots = Array.from(document.querySelectorAll('.slider-dot'));
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  const sliderEl = document.querySelector('.hero-slider');

  let currentSlide = 0;
  let autoTimer = null;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentSlide);
    });
    dots.forEach((dot, i) => {
      const isActive = i === currentSlide;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-selected', String(isActive));
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoTimer = window.setInterval(() => showSlide(currentSlide + 1), 6000);
  }

  function stopAutoSlide() {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  if (prevBtn && nextBtn && slides.length > 1) {
    prevBtn.addEventListener('click', () => {
      showSlide(currentSlide - 1);
      startAutoSlide();
    });
    nextBtn.addEventListener('click', () => {
      showSlide(currentSlide + 1);
      startAutoSlide();
    });
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        showSlide(Number(dot.dataset.goto));
        startAutoSlide();
      });
    });

    if (sliderEl) {
      sliderEl.addEventListener('mouseenter', stopAutoSlide);
      sliderEl.addEventListener('mouseleave', startAutoSlide);
    }

    startAutoSlide();
  }

  // ------------------------------------------------------------------
  // 2. Live HTML Menu Category Filtering
  // ------------------------------------------------------------------
  const menuTabs = Array.from(document.querySelectorAll('.menu-tab'));
  const menuItems = Array.from(document.querySelectorAll('.menu-item'));

  function filterMenu(category) {
    menuTabs.forEach((tab) => {
      const isActive = tab.dataset.filter === category;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    menuItems.forEach((item) => {
      const cats = (item.dataset.category || '').split(/\s+/);
      const visible = category === 'all' || cats.includes(category);
      item.classList.toggle('hidden', !visible);
    });
  }

  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => filterMenu(tab.dataset.filter));
  });

  // Featured tiles & hero images can jump directly to a filtered menu category
  document.querySelectorAll('[data-filter-link]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetCategory = link.dataset.filterLink;
      if (targetCategory) {
        filterMenu(targetCategory);
      }
    });
  });

  // ------------------------------------------------------------------
  // 3. Mobile Navigation Drawer Toggle
  // ------------------------------------------------------------------
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
});
