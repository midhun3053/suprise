// LOADER
window.onload = () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.style.display = "none";
    }, 1000);
  }, 4000);
};

// MUSIC - play on first interaction (browser autoplay policy)
const bgMusic = document.getElementById('bg-music');
document.addEventListener('click', function startMusic() {
  bgMusic.play().catch(() => {});
  document.removeEventListener('click', startMusic);
}, { once: true });

// PASSWORD CHECK
function checkPassword() {
  const pwd = document.getElementById("journey-password").value.toLowerCase().trim();
  if (pwd === "27/05/2006") {
    goToPage('page-memories');
  } else {
    alert("Wrong Password da! 😭 Hint: unoda puththunnal thiii");
  }
}

// PAGE NAVIGATION (Cinematic Transitions)
function goToPage(pageId) {
  // Hide all pages
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => {
    page.classList.remove('active');
  });

  // Scroll to top smoothly before showing new page
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Show the requested page after a tiny delay for cinematic effect
  setTimeout(() => {
    document.getElementById(pageId).classList.add('active');
    
    // Trigger confetti if it's the final page
    if (pageId === 'page-final') {
      createConfetti();
    }
  }, 300);
}

// COUNTDOWN
const birthday = new Date("May 16, 2026 00:00:00").getTime();

const timerInterval = setInterval(() => {
  const now = new Date().getTime();
  const distance = birthday - now;

  // If birthday has passed, enable the journey
  if (distance < 0) {
    clearInterval(timerInterval);
    document.getElementById("days").innerHTML = "00";
    document.getElementById("hours").innerHTML = "00";
    document.getElementById("minutes").innerHTML = "00";
    document.getElementById("seconds").innerHTML = "00";
    
    // Show password section and hide countdown
    document.getElementById("password-section").style.display = "block";
    document.getElementById("countdown-container").style.display = "none";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = days.toString().padStart(2, '0');
  document.getElementById("hours").innerHTML = hours.toString().padStart(2, '0');
  document.getElementById("minutes").innerHTML = minutes.toString().padStart(2, '0');
  document.getElementById("seconds").innerHTML = seconds.toString().padStart(2, '0');
}, 1000);

// SLIDESHOW
let slides = document.querySelectorAll('.slide');
let index = 0;

setInterval(() => {
  if(slides.length > 0) {
    slides[index].classList.remove('active');
    index = (index + 1) % slides.length;
    slides[index].classList.add('active');
  }
}, 800);

// QUIZ
function correct(){
  alert("Correct 😂💙 You really know him!");
}

function wrong(){
  alert("Wrong da 😭 Try again!");
}

// SECRET MESSAGE
function showSecret(){
  const secretMsg = document.getElementById('secret-message');
  if(secretMsg.style.display === 'block') {
    secretMsg.style.display = 'none';
  } else {
    secretMsg.style.display = 'block';
  }
}

// === BLAST FIREWORKS (Canvas-based) ===
let fireworksCanvas = null;
let fireworksCtx = null;
let fireworksAnimId = null;
let rockets = [];
let particles = [];

function createConfetti() {
  const container = document.getElementById('fireworks-container');
  container.innerHTML = '';

  // Create canvas
  fireworksCanvas = document.createElement('canvas');
  fireworksCanvas.style.width = '100%';
  fireworksCanvas.style.height = '100%';
  fireworksCanvas.style.position = 'absolute';
  fireworksCanvas.style.top = '0';
  fireworksCanvas.style.left = '0';
  container.appendChild(fireworksCanvas);

  fireworksCtx = fireworksCanvas.getContext('2d');
  resizeFireworksCanvas();
  window.addEventListener('resize', resizeFireworksCanvas);

  rockets = [];
  particles = [];

  // Launch multiple rounds of rockets
  launchRockets();
  setInterval(launchRockets, 2000);

  // Start animation loop
  if (fireworksAnimId) cancelAnimationFrame(fireworksAnimId);
  animateFireworks();
}

function resizeFireworksCanvas() {
  if (!fireworksCanvas) return;
  const container = fireworksCanvas.parentElement;
  fireworksCanvas.width = container.offsetWidth;
  fireworksCanvas.height = container.offsetHeight;
}

function launchRockets() {
  const count = Math.floor(Math.random() * 4) + 3; // 3-6 rockets per burst
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      rockets.push({
        x: Math.random() * fireworksCanvas.width,
        y: fireworksCanvas.height,
        targetY: Math.random() * (fireworksCanvas.height * 0.4) + fireworksCanvas.height * 0.1,
        speed: Math.random() * 4 + 6,
        color: `hsl(${Math.random() * 360}, 100%, 70%)`,
        trail: []
      });
    }, i * 200);
  }
}

function explode(x, y, color) {
  const particleCount = Math.floor(Math.random() * 60) + 60; // 60-120 particles
  const hue = parseInt(color.match(/\d+/)[0]);

  for (let i = 0; i < particleCount; i++) {
    const angle = (Math.PI * 2 / particleCount) * i + (Math.random() - 0.5) * 0.5;
    const speed = Math.random() * 6 + 2;
    const sparkle = Math.random() > 0.7; // some particles sparkle

    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: Math.random() * 0.015 + 0.008,
      color: `hsl(${hue + Math.random() * 40 - 20}, 100%, ${Math.random() * 30 + 55}%)`,
      size: Math.random() * 3 + 1.5,
      gravity: 0.04,
      sparkle: sparkle,
      life: 0
    });
  }

  // Add a secondary ring burst for extra blast effect
  const ringCount = 20;
  for (let i = 0; i < ringCount; i++) {
    const angle = (Math.PI * 2 / ringCount) * i;
    const speed = Math.random() * 2 + 8;
    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.025,
      color: `hsl(${hue + 180}, 100%, 75%)`,
      size: 2,
      gravity: 0.03,
      sparkle: false,
      life: 0
    });
  }
}

function animateFireworks() {
  const ctx = fireworksCtx;
  const W = fireworksCanvas.width;
  const H = fireworksCanvas.height;

  // Semi-transparent clear for trail effect
  ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
  ctx.fillRect(0, 0, W, H);

  // Update and draw rockets
  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];
    r.trail.push({ x: r.x, y: r.y });
    if (r.trail.length > 8) r.trail.shift();

    // Draw rocket trail
    for (let t = 0; t < r.trail.length; t++) {
      const alpha = t / r.trail.length * 0.6;
      ctx.beginPath();
      ctx.arc(r.trail[t].x, r.trail[t].y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 200, 100, ${alpha})`;
      ctx.fill();
    }

    // Draw rocket head
    ctx.beginPath();
    ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();

    // Move rocket upward
    r.y -= r.speed;
    r.x += (Math.random() - 0.5) * 1.5; // slight wobble

    // Explode when reaching target
    if (r.y <= r.targetY) {
      explode(r.x, r.y, r.color);
      rockets.splice(i, 1);
    }
  }

  // Update and draw particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity; // gravity pulls down
    p.vx *= 0.99; // friction
    p.alpha -= p.decay;
    p.life++;

    if (p.alpha <= 0) {
      particles.splice(i, 1);
      continue;
    }

    // Sparkle effect
    const displayAlpha = p.sparkle && Math.random() > 0.5 ? p.alpha * 0.3 : p.alpha;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color.replace(')', `, ${displayAlpha})`).replace('hsl', 'hsla');
    ctx.fill();

    // Glow effect
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
    ctx.fillStyle = p.color.replace(')', `, ${displayAlpha * 0.2})`).replace('hsl', 'hsla');
    ctx.fill();
  }

  fireworksAnimId = requestAnimationFrame(animateFireworks);
}
