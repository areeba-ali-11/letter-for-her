// Basic page load animation
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

const themeToggle = document.getElementById('theme-toggle');
const musicToggle = document.getElementById('music-toggle');
const openButton = document.getElementById('open-letter-btn');
const readAgainButton = document.getElementById('read-again-btn');
const landingScreen = document.getElementById('landing-screen');
const letterSection = document.getElementById('letter-section');
const envelope = document.getElementById('envelope');
const typingLine = document.getElementById('typing-line');
const revealItems = Array.from(document.querySelectorAll('.reveal'));
const revealOnScroll = Array.from(document.querySelectorAll('.reveal-on-scroll'));
const heartsLayer = document.getElementById('hearts-layer');
const sparklesLayer = document.getElementById('sparkles-layer');
const bgMusic = document.getElementById('bg-music');

let isOpen = false;
let isPlaying = false;
let typingTimer;
const audioSources = ['music.mp3.mp3', 'music.mp3', 'music.wav'];
window.__musicPlaying = false;

function setTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const nextTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem('letter-theme', nextTheme);
  setTheme(nextTheme);
}

function playMusic() {
  if (!bgMusic) return;
  if (isPlaying) return;

  const trySource = (index) => {
    const source = audioSources[index];
    if (!source) {
      isPlaying = false;
      window.__musicPlaying = false;
      musicToggle.textContent = '♫';
      return;
    }

    bgMusic.src = source;
    bgMusic.load();

    const playPromise = bgMusic.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => {
        bgMusic.currentTime = 15;
        isPlaying = true;
        window.__musicPlaying = true;
        musicToggle.textContent = '⏸';
      }).catch(() => {
        trySource(index + 1);
      });
    } else {
      bgMusic.currentTime = 15;
      isPlaying = true;
      window.__musicPlaying = true;
      musicToggle.textContent = '⏸';
    }
  };

  trySource(0);
}

function pauseMusic() {
  if (!bgMusic) return;
  bgMusic.pause();
  isPlaying = false;
  window.__musicPlaying = false;
  musicToggle.textContent = '♫';
}

function toggleMusic() {
  if (isPlaying) {
    pauseMusic();
  } else {
    playMusic();
  }
}

musicToggle.addEventListener('click', (event) => {
  event.preventDefault();
  toggleMusic();
});

openButton.addEventListener('click', () => {
  playMusic();
});

function revealParagraphs() {
  revealItems.forEach((item, index) => {
    setTimeout(() => {
      item.classList.add('is-visible');
    }, 260 * (index + 1));
  });
}

function typeGreeting() {
  typingLine.textContent = '';
}

function openLetter() {
  if (isOpen) return;
  isOpen = true;
  envelope.classList.add('open');
  landingScreen.classList.add('is-open');
  letterSection.classList.add('is-visible');
  openButton.style.display = 'none';
  playMusic();
  typeGreeting();
  revealParagraphs();
}

function closeLetter() {
  if (!isOpen) return;
  isOpen = false;
  envelope.classList.remove('open');
  landingScreen.classList.remove('is-open');
  letterSection.classList.remove('is-visible');
  openButton.style.display = 'inline-flex';
  pauseMusic();
  typingLine.textContent = '';
  revealItems.forEach((item) => item.classList.remove('is-visible'));
}

function createHeart() {
  const heart = document.createElement('span');
  heart.className = 'heart';
  heart.textContent = '♥';
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.top = `${Math.random() * 100}%`;
  heart.style.animationDuration = `${5 + Math.random() * 5}s`;
  heart.style.opacity = '0';
  heartsLayer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 9000);
}

function createSparkle() {
  const sparkle = document.createElement('span');
  sparkle.className = 'sparkle';
  sparkle.textContent = '✦';
  sparkle.style.left = `${Math.random() * 100}%`;
  sparkle.style.top = `${Math.random() * 100}%`;
  sparkle.style.animationDuration = `${1.2 + Math.random() * 1.5}s`;
  sparklesLayer.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 3000);
}

function observeScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealOnScroll.forEach((item) => observer.observe(item));
}

openButton.addEventListener('click', openLetter);
readAgainButton.addEventListener('click', closeLetter);
themeToggle.addEventListener('click', toggleTheme);

const savedTheme = localStorage.getItem('letter-theme') || 'light';
setTheme(savedTheme);

setInterval(createHeart, 1200);
setInterval(createSparkle, 350);
observeScroll();

for (let i = 0; i < 16; i += 1) {
  createHeart();
}
for (let i = 0; i < 22; i += 1) {
  createSparkle();
}
