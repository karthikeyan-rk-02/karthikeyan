// Navbar Visibility

const navbar = document.querySelector('#navbar');
const slab = document.querySelector('#slab');

window.addEventListener('scroll', () => {
  const slabPosition = slab.getBoundingClientRect();

  if(slabPosition.bottom <= 0) {
    // Slab is completely above screen - SHOW NAVBAR
    navbar.classList.remove('opacity-0', '-translate-y-10');
    navbar.classList.add('opacity-100', 'translate-y-0');
  } else {
    // Slab is visible - SHOW NAVBAR
    navbar.classList.add('opacity-0', '-translate-y-10');
    navbar.classList.remove('opacity-100', 'translate-y-0');
  }
});

// Progress bar

const progressBar = document.querySelector('#progressBar');

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    const scrollPercent = (scrollTop / docHeight) * 100;

    progressBar.style.width = scrollPercent + "%";
});

// Enabling Theme

function toggleTheme() {
  document.documentElement.classList.toggle('dark');

  if (document.documentElement.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
}

window.addEventListener('load', () => {
  const saved = localStorage.getItem('theme');

  if (saved === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
});

// Canvas

const canvas = document.querySelector('#drawCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}

window.addEventListener('load', resizeCanvas);
window.addEventListener('resize', resizeCanvas);

let drawing = false;

ctx.strokeStyle = '#333';
ctx.lineWidth = 2;
ctx.lineCap = 'round';

function startDrawing(e) {
  drawing = true;
  draw(e);
}

function stopDrawing() {
  drawing = false;
  ctx.beginPath();
}

function draw(e) {
  if (!drawing) return;

  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  ctx.lineTo(x,y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x,y);
}

// Desktop Mouse Events

canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseleave', stopDrawing);

//Mobile & Tablet Touch Events

canvas.addEventListener('touchstart', (e) => {
  e.preventDefault();
  const touch = e.touches[0];
  startDrawing(touch);
});

canvas.addEventListener('touchmove', (e) => {
  e.preventDefault();
  const touch = e.touches[0];
  draw(touch);
});

canvas.addEventListener('touchend', stopDrawing);
canvas.addEventListener('touchcancel', stopDrawing);

// Audio - Music

const audio = document.querySelector('#radioMusic');
const radio = document.querySelector('#radio');
const tooltipText = document.querySelector('#tooltipText');
const radioWaves = document.querySelector('#radioWaves');
const radioBeats = document.querySelector('#radioBeats');

function toggleMusic() {
  if (audio.paused) {
    audio.play();
    tooltipText.textContent = 'Stop Music';

    radioWaves.classList.replace('opacity-0', 'opacity-100');
    radioBeats.classList.replace('opacity-0', 'opacity-100');
  } else {
    audio.pause();
    tooltipText.textContent = 'Play Music';

    radioWaves.classList.replace('opacity-100', 'opacity-0');
    radioBeats.classList.replace('opacity-100', 'opacity-0');
  }

}

const music = document.querySelector('#music');
const musicIcon = document.querySelector('#musicIcon');

let isPlaying = false;

function playMusic() {
  if(!isPlaying) {
    music.play();
    isPlaying = true;
  } else {
    music.pause();
    isPlaying = false;
  }
}

// Each time the page refreshes

if('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

// Typewriting effect

const text = "Karthikeyan";
let index = 0;
const typingSpeed = 500; // typing Speed (ms)

function typewriter() {
  if (index < text.length) {
    document.querySelector('#name').innerHTML += text.charAt(index);
    index++;
    setTimeout(typewriter, typingSpeed);
  }
}

setTimeout(typewriter, 1000);

// Cursor Ring 

const ring = document.querySelector(".cursor-ring");
const glow = document.querySelector(".cursor-glow");

let mouseX = 0, mouseY = 0;
let posX = 0, posY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animate() {
  posX += (mouseX - posX) * 0.15;
  posY += (mouseY - posY) * 0.15;

  ring.style.left = posX + "px";
  ring.style.top = posY + "px";

  glow.style.left = posX + "px";
  glow.style.top = posY + "px";

  requestAnimationFrame(animate);
}

animate();