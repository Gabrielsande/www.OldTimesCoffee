// ====== Rolagem suave ======
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const destino = document.querySelector(link.getAttribute('href'));
    destino.scrollIntoView({ behavior: 'smooth' });
  });
});

// ====== Simulação de compra ======
document.querySelectorAll('.btn-comprar').forEach(btn => {
  btn.addEventListener('click', () => {
    alert('Produto adicionado ao carrinho 🛒');
  });
});

// ====== Menu hambúrguer lateral (mobile) ======
const menuToggle = document.getElementById('menu-toggle'); 
const nav = document.querySelector('.nav-links'); 

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
  });
});

document.addEventListener('click', (e) => {
  if (!menuToggle.contains(e.target) && !nav.contains(e.target)) {
    nav.classList.remove('active');
  }
});

// ====== Animação de scroll para seção hero ======
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  const scrollY = window.scrollY;
  if (hero) {
    hero.style.backgroundPositionY = `${scrollY * 0.5}px`;
  }
});

// ====== Animação de entrada da equipe ======
const membros = document.querySelectorAll('.membro');

const observerOptions = {
  threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, observerOptions);

membros.forEach(membro => observer.observe(membro));


const container = document.querySelector('.produtos-container');
const btnLeft = document.querySelector('.scroll-btn.left');
const btnRight = document.querySelector('.scroll-btn.right');

btnLeft.addEventListener('click', () => {
  container.scrollBy({ left: -300, behavior: 'smooth' });
});

btnRight.addEventListener('click', () => {
  container.scrollBy({ left: 300, behavior: 'smooth' });
});
