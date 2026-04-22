// Menú móvil
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Cerrar menú al hacer click en enlace
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Navbar scroll efecto
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.padding = '0.5rem 0';
    navbar.style.background = 'rgba(252, 248, 240, 0.98)';
  } else {
    navbar.style.padding = '1rem 0';
    navbar.style.background = 'rgba(252, 248, 240, 0.92)';
  }
});

// Slider de logros (dinámico)
const achievementsData = [
  { icon: "fas fa-trophy", title: "Reconocimiento GIZ", desc: "Programa Deporte para el Desarrollo 2022, embajadora juvenil en Latinoamérica." },
  { icon: "fas fa-chalkboard", title: "Plan Nacional de Lectura", desc: "Participación en 'Leo la Vida' 2023, aporte a políticas públicas." },
  { icon: "fas fa-landmark", title: "Congreso Nacional de Bibliotecas", desc: "Visibilizados como referente de memoria y paz (2024)." },
  { icon: "fas fa-globe", title: "Red Nacional", desc: "Integrantes de la Red de Bibliotecas Comunitarias y Populares 2025." },
  { icon: "fas fa-hand-peace", title: "Cátedra de Paz", desc: "Pioneros en pedagogía de la memoria y construcción de paz regional." }
];

const slider = document.getElementById('achievementSlider');
let currentIndex = 0;

function createSlides() {
  slider.innerHTML = '';
  achievementsData.forEach(item => {
    const slide = document.createElement('div');
    slide.classList.add('slider-card');
    slide.innerHTML = `
      <i class="${item.icon}"></i>
      <h4>${item.title}</h4>
      <p>${item.desc}</p>
    `;
    slider.appendChild(slide);
  });
  updateSliderPosition();
}

function updateSliderPosition() {
  const cardWidth = document.querySelector('.slider-card')?.offsetWidth + 32 || 340;
  slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}

function nextSlide() {
  const maxIndex = achievementsData.length - (window.innerWidth > 768 ? 2 : 1);
  if (currentIndex < maxIndex) currentIndex++;
  else currentIndex = 0;
  updateSliderPosition();
}

function prevSlide() {
  const maxIndex = achievementsData.length - (window.innerWidth > 768 ? 2 : 1);
  if (currentIndex > 0) currentIndex--;
  else currentIndex = maxIndex;
  updateSliderPosition();
}

document.getElementById('nextBtn')?.addEventListener('click', nextSlide);
document.getElementById('prevBtn')?.addEventListener('click', prevSlide);
window.addEventListener('resize', () => { updateSliderPosition(); });
createSlides();

// Contador animado con Intersection Observer
const counters = document.querySelectorAll('.stat-number');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counter = entry.target;
      const target = parseInt(counter.getAttribute('data-count'));
      let count = 0;
      const increment = target / 50;
      const updateCounter = () => {
        count += increment;
        if (count < target) {
          counter.innerText = Math.ceil(count);
          requestAnimationFrame(updateCounter);
        } else {
          counter.innerText = target;
        }
      };
      updateCounter();
      observer.unobserve(counter);
    }
  });
}, { threshold: 0.5 });
counters.forEach(counter => observer.observe(counter));

// Scroll suave para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Añadir un pequeño efecto de revelado al hacer scroll (clases fade)
const fadeElements = document.querySelectorAll('.service-item, .project-item, .mission-card, .vision-card');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
fadeElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});