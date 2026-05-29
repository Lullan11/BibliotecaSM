// Menú móvil
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if(menuToggle) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
}
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});

// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.padding = window.scrollY > 50 ? '0.5rem 0' : '1rem 0';
});

// ========== LIBROS INTERACTIVOS QUE SE ABREN ==========
const serviceBooks = document.querySelectorAll('.service-book');
serviceBooks.forEach(book => {
  const book3d = book.querySelector('.book-3d-card');
  
  // Click para abrir/cerrar
  book.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = book3d.classList.contains('open');
    // Cerrar todos primero (opcional, para que solo uno abra)
    serviceBooks.forEach(b => {
      b.querySelector('.book-3d-card')?.classList.remove('open');
    });
    if (!isOpen) {
      book3d.classList.add('open');
      // Efecto visual de página
      createPageFlipEffect(book);
    }
  });
  
  // Hover efecto de inclinación
  book.addEventListener('mouseenter', () => {
    if (!book3d.classList.contains('open')) {
      book3d.style.transform = 'rotateY(-10deg)';
    }
  });
  book.addEventListener('mouseleave', () => {
    if (!book3d.classList.contains('open')) {
      book3d.style.transform = '';
    }
  });
});

// Crear efecto de página al abrir libro
function createPageFlipEffect(element) {
  const rect = element.getBoundingClientRect();
  const pageEffect = document.createElement('div');
  pageEffect.innerHTML = '📖';
  pageEffect.style.position = 'fixed';
  pageEffect.style.left = rect.left + rect.width/2 + 'px';
  pageEffect.style.top = rect.top + rect.height/2 + 'px';
  pageEffect.style.fontSize = '3rem';
  pageEffect.style.opacity = '0.8';
  pageEffect.style.pointerEvents = 'none';
  pageEffect.style.zIndex = '10000';
  pageEffect.style.transition = 'all 0.5s ease';
  pageEffect.style.transform = 'translate(-50%, -50%) scale(0)';
  document.body.appendChild(pageEffect);
  
  setTimeout(() => {
    pageEffect.style.transform = 'translate(-50%, -50%) scale(1.5)';
    pageEffect.style.opacity = '0';
  }, 10);
  
  setTimeout(() => pageEffect.remove(), 600);
}

// ========== PARTÍCULAS DE POLVO DE LIBRO ==========
const canvas = document.getElementById('bookDustCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
for(let i = 0; i < 80; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 3 + 1,
    speedX: (Math.random() - 0.5) * 0.3,
    speedY: (Math.random() - 0.5) * 0.3 + 0.2,
    opacity: Math.random() * 0.4 + 0.1
  });
}

function animateDust() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(139, 90, 43, ${p.opacity})`;
    ctx.fill();
    p.x += p.speedX;
    p.y += p.speedY;
    if(p.x > canvas.width) p.x = 0;
    if(p.x < 0) p.x = canvas.width;
    if(p.y > canvas.height) p.y = 0;
    if(p.y < 0) p.y = canvas.height;
  });
  requestAnimationFrame(animateDust);
}
animateDust();
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// ========== SLIDER DE LOGROS ==========
const achievementsData = [
  { icon: "fas fa-trophy", title: "Reconocimiento GIZ", desc: "Deporte para el Desarrollo 2022" },
  { icon: "fas fa-chalkboard", title: "Plan Nacional de Lectura", desc: "Leo la Vida 2023" },
  { icon: "fas fa-landmark", title: "Congreso Nacional", desc: "Referente de memoria 2024" },
  { icon: "fas fa-globe", title: "Red Nacional", desc: "Bibliotecas Comunitarias 2025" }
];

const slider = document.getElementById('achievementSlider');
let currentIndex = 0;

function createSlides() {
  slider.innerHTML = '';
  achievementsData.forEach(item => {
    const slide = document.createElement('div');
    slide.classList.add('slider-card');
    slide.innerHTML = `<i class="${item.icon}"></i><h4>${item.title}</h4><p>${item.desc}</p>`;
    slider.appendChild(slide);
  });
  updatePosition();
}

function updatePosition() {
  const cardWidth = document.querySelector('.slider-card')?.offsetWidth + 32 || 332;
  slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}

function nextSlide() {
  const max = achievementsData.length - (window.innerWidth > 768 ? 2 : 1);
  currentIndex = currentIndex < max ? currentIndex + 1 : 0;
  updatePosition();
}
function prevSlide() {
  const max = achievementsData.length - (window.innerWidth > 768 ? 2 : 1);
  currentIndex = currentIndex > 0 ? currentIndex - 1 : max;
  updatePosition();
}
document.getElementById('nextBtn')?.addEventListener('click', nextSlide);
document.getElementById('prevBtn')?.addEventListener('click', prevSlide);
window.addEventListener('resize', updatePosition);
createSlides();

// ========== CONTADORES ==========
const counters = document.querySelectorAll('.stat-number');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      const counter = entry.target;
      const target = parseInt(counter.getAttribute('data-count'));
      let count = 0;
      const step = target / 45;
      const updater = setInterval(() => {
        count += step;
        if(count >= target) {
          counter.innerText = target;
          clearInterval(updater);
        } else {
          counter.innerText = Math.floor(count);
        }
      }, 20);
      observer.unobserve(counter);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => observer.observe(c));

// ========== SCROLL SUAVE ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ========== FRASE "AMBIENTE DE BIBLIOTECA" 3 VECES YA ESTÁ EN EL HTML ==========
console.log("📚 Ambiente de biblioteca activo - Libros interactivos funcionando");