const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const navAnchors = document.querySelectorAll('.nav-links a');
const revealItems = document.querySelectorAll('.reveal');
const statNumbers = document.querySelectorAll('.stat-number');
const backToTop = document.querySelector('.back-to-top');
const progressBar = document.querySelector('.progress-bar');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
const sections = document.querySelectorAll('main section[id], footer');
const whatsappForm = document.getElementById('whatsapp-form');
const formStatus = document.querySelector('.form-status');

let currentSlide = 0;
let testimonialTimer;

function setHeaderState() {
  if (window.scrollY > 30) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  const scrollTop = window.scrollY;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;

  backToTop.classList.toggle('show', scrollTop > 600);
}

function revealOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function animateCounter(element) {
  const target = Number(element.dataset.target || 0);
  const decimals = Number(element.dataset.decimals || 0);
  const suffix = element.dataset.suffix || '';
  const duration = 1400;
  const startTime = performance.now();

  function update(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;

    element.textContent = value.toFixed(decimals) + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target.toFixed(decimals) + suffix;
    }
  }

  requestAnimationFrame(update);
}

function startCounterAnimation() {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.7 }
  );

  statNumbers.forEach((number) => counterObserver.observe(number));
}

function toggleMobileMenu(force) {
  const willOpen = typeof force === 'boolean' ? force : !navLinks.classList.contains('open');
  navLinks.classList.toggle('open', willOpen);
  navToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
}

function closeMobileMenu() {
  if (window.innerWidth <= 760) {
    toggleMobileMenu(false);
  }
}

function activateSectionOnScroll() {
  let currentId = '';

  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) {
      currentId = section.id;
    }
  });

  navAnchors.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}

function scrollToSection(event) {
  const link = event.currentTarget;
  const targetId = link.getAttribute('href');

  if (!targetId || targetId.startsWith('http')) return;

  event.preventDefault();
  const target = document.querySelector(targetId);

  if (target) {
    const top = target.getBoundingClientRect().top + window.pageYOffset - 70;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  closeMobileMenu();
}

function showTestimonial(index) {
  testimonialCards.forEach((card, cardIndex) => {
    card.classList.toggle('active', cardIndex === index);
  });
  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle('active', dotIndex === index);
  });
}

function handleWhatsAppSubmit(event) {
  event.preventDefault();

  if (!whatsappForm || !formStatus) return;

  const formData = new FormData(whatsappForm);
  const name = String(formData.get('name') || '').trim();
  const phone = String(formData.get('phone') || '').trim();
  const goal = String(formData.get('goal') || '').trim();
  const message = String(formData.get('message') || '').trim();

  const text = `Hello Sark Gym! My name is ${name || 'a fitness enthusiast'}. Phone: ${phone || 'Not provided'}. Goal: ${goal}. Message: ${message || 'Interested in joining.'}`;
  const encodedText = encodeURIComponent(text);
  const whatsappUrl = `https://wa.me/919560206136?text=${encodedText}`;

  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  formStatus.textContent = 'Opening WhatsApp…';
  whatsappForm.reset();
}

function startTestimonialCarousel() {
  if (!testimonialCards.length) return;

  clearInterval(testimonialTimer);
  testimonialTimer = setInterval(() => {
    currentSlide = (currentSlide + 1) % testimonialCards.length;
    showTestimonial(currentSlide);
  }, 5000);
}

navToggle?.addEventListener('click', () => toggleMobileMenu());
navAnchors.forEach((link) => link.addEventListener('click', scrollToSection));
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    currentSlide = index;
    showTestimonial(currentSlide);
    startTestimonialCarousel();
  });
});

whatsappForm?.addEventListener('submit', handleWhatsAppSubmit);

window.addEventListener('scroll', () => {
  setHeaderState();
  activateSectionOnScroll();
});

window.addEventListener('resize', closeMobileMenu);

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

revealOnScroll();
startCounterAnimation();
setHeaderState();
activateSectionOnScroll();
showTestimonial(0);
startTestimonialCarousel();
