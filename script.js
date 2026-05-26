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

function createConfetti() {
  const container = document.getElementById('fireworks-container');
  container.innerHTML = '';
  const colors = ['#ff5252', '#ffb74d', '#fff176', '#81c784', '#64b5f6', '#ba68c8'];
  const total = 200; // richer fireworks
  for (let i = 0; i < total; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    // start near bottom centre for fireworks style
    const startX = 50 + (Math.random() - 0.5) * 20; // 40-60vw
    const startY = 80 + Math.random() * 10; // 80-90vh
    confetti.style.left = `${startX}vw`;
    confetti.style.top = `${startY}vh`;
    // random direction and distance
    const angle = Math.random() * 360;
    const distance = Math.random() * 30 + 20; // 20-50vw
    const dx = Math.cos(angle * Math.PI / 180) * distance;
    const dy = Math.sin(angle * Math.PI / 180) * distance;
    confetti.style.setProperty('--dx', `${dx}vw`);
    confetti.style.setProperty('--dy', `${dy}vh`);
    // random size
    const size = Math.random() * 6 + 4; // 4-10px
    confetti.style.width = `${size}px`;
    confetti.style.height = `${size}px`;
    // color
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    // animation timing
    const duration = Math.random() * 1.5 + 1.5; // 1.5-3s
    confetti.style.animationDuration = `${duration}s`;
    confetti.style.animationDelay = `${Math.random() * 0.5}s`;
    container.appendChild(confetti);
  }
}
  const container = document.getElementById('fireworks-container');
  container.innerHTML = '';
  const colors = ['#ff5252', '#ffb74d', '#fff176', '#81c784', '#64b5f6', '#ba68c8'];
  const total = 200; // more particles for richness
  for (let i = 0; i < total; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    // random position within container
    const startX = Math.random() * 100;
    const startY = Math.random() * 30; // start near top
    confetti.style.left = `${startX}vw`;
    // random explosion direction
    const angle = Math.random() * 360;
    const distance = Math.random() * 40 + 20; // 20-60vw
    const dx = Math.cos(angle * Math.PI / 180) * distance;
    const dy = Math.sin(angle * Math.PI / 180) * distance;
    confetti.style.setProperty('--dx', `${dx}vw`);
    confetti.style.setProperty('--dy', `${dy}vh`);
    // random size
    const size = Math.random() * 8 + 4; // 4-12px
    confetti.style.width = `${size}px`;
    confetti.style.height = `${size}px`;
    // random color
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    // random animation delay and duration for natural feel
    confetti.style.animationDelay = `${Math.random() * 2}s`;
    confetti.style.animationDuration = `${Math.random() * 1.5 + 1.5}s`;
    container.appendChild(confetti);
  }
