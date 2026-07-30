// ===== SLIDER PROJETS =====
const track = document.getElementById('projetsTrack');
const dotsContainer = document.getElementById('sliderDots');
const cards = track.children;
const cardsPerView = window.innerWidth <= 600 ? 1 : window.innerWidth <= 900 ? 2 : 5;
const totalSlides = Math.ceil(cards.length / cardsPerView);
let currentSlide = 0;

for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement('span');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
}

function goToSlide(index) {
  currentSlide = index;
  const offset = -(100 / totalSlides) * currentSlide * (totalSlides);
  track.style.transform = `translateX(${-(currentSlide * (track.scrollWidth / totalSlides))}px)`;
  [...dotsContainer.children].forEach((d, i) => d.classList.toggle('active', i === index));
}

// ===== TEMOIGNAGES NAV (placeholder simple) =====
document.getElementById('nextTemoignage')?.addEventListener('click', () => {
  console.log('témoignage suivant');
});
document.getElementById('prevTemoignage')?.addEventListener('click', () => {
  console.log('témoignage précédent');
});

// ===== FORMULAIRE CONTACT =====
document.getElementById('contactForm')?.addEventListener('submit', function (e) {
  e.preventDefault();
  alert('Message envoyé ! Merci de m\'avoir contacté.');
  this.reset();
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});