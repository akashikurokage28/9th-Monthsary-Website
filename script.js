// =============================================================
// SCROLL REVEAL — fade/slide elements in as they enter view
// =============================================================
function initScrollReveal(){
  const items = document.querySelectorAll('.reveal');
  if(!items.length) return;

  if(!('IntersectionObserver' in window)){
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });

  items.forEach(el => observer.observe(el));
}
initScrollReveal();

// =============================================================
// AMBIENT PETALS — soft falling petals behind everything
// =============================================================
function spawnPetals(count){
  const field = document.getElementById('petalField');
  if(!field) return;
  for(let i=0;i<count;i++){
    const petal = document.createElement('div');
    petal.className = 'petal';
    const left = Math.random()*100;
    const fallDuration = 12 + Math.random()*10;
    const swayDuration = 3 + Math.random()*3;
    const delay = Math.random()*-20;
    const size = 8 + Math.random()*6;
    petal.style.left = left + 'vw';
    petal.style.width = size + 'px';
    petal.style.height = (size*1.5) + 'px';
    petal.style.animationDuration = fallDuration + 's, ' + swayDuration + 's';
    petal.style.animationDelay = delay + 's, ' + (Math.random()*-3) + 's';
    field.appendChild(petal);
  }
}
spawnPetals(22);

// =============================================================
// GATE — pulling a petal opens the site
// =============================================================
const gate = document.getElementById('gate');
const gateDaisy = document.getElementById('gateDaisy');

function openGate(){
  if(!gate) return;
  gateDaisy.classList.add('is-plucked');
  setTimeout(() => {
    gate.classList.add('is-open');
    document.body.style.overflow = '';
  }, 500);
  // try to start music right after she opens the gate (a real click, so most browsers allow it)
  if(bgMusic && !musicToggle.classList.contains('is-playing')){
    bgMusic.play().then(() => {
      musicToggle.classList.add('is-playing');
      musicToggle.setAttribute('aria-pressed', 'true');
      musicToggle.setAttribute('aria-label', 'Pause background music');
    }).catch(() => {
      // autoplay blocked — she can still tap the music button manually
    });
  }
}

if(gateDaisy){
  gateDaisy.addEventListener('click', openGate);
  // lock scroll until opened
  document.body.style.overflow = 'hidden';
}

// =============================================================
// MUSIC TOGGLE
// =============================================================
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

if(musicToggle && bgMusic){
  musicToggle.addEventListener('click', () => {
    if(bgMusic.paused){
      bgMusic.play().catch(() => {});
      musicToggle.classList.add('is-playing');
      musicToggle.setAttribute('aria-pressed', 'true');
      musicToggle.setAttribute('aria-label', 'Pause background music');
    } else {
      bgMusic.pause();
      musicToggle.classList.remove('is-playing');
      musicToggle.setAttribute('aria-pressed', 'false');
      musicToggle.setAttribute('aria-label', 'Play background music');
    }
  });
}

// =============================================================
// LOVE CARDS — click to reveal the note
// =============================================================
const loveCards = document.querySelectorAll('.love-card');
loveCards.forEach(card => {
  card.addEventListener('click', () => {
    const isOpen = card.getAttribute('aria-expanded') === 'true';
    card.setAttribute('aria-expanded', String(!isOpen));
  });
});

// =============================================================
// FINAL DAISY — pull to reveal "she loves me"
// =============================================================
const finalDaisy = document.getElementById('finalDaisy');
const finalMessage = document.getElementById('finalMessage');

if(finalDaisy){
  finalDaisy.addEventListener('click', () => {
    finalDaisy.classList.add('is-plucked');
    setTimeout(() => {
      finalMessage.classList.add('is-visible');
    }, 350);
  }, { once: true });
}