const heartsLayer = document.querySelector('.hearts-bg');
const confettiLayer = document.querySelector('.confetti-layer');
const musicBtn = document.querySelector('.music-btn');
const birthdaySong = document.getElementById('birthdaySong');
const cakeButton = document.querySelector('.cake-button');
const flames = document.querySelector('.flames');
const wishMessage = document.querySelector('.wish-message');

let audioCtx = null;
let melodyStarted = false;

function createHeartParticle() {
  const heart = document.createElement('div');
  heart.className = 'heart-particle';
  heart.textContent = ['❤', '💖', '💗', '💞'][Math.floor(Math.random() * 4)];
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${Math.random() * 16 + 18}px`;
  heart.style.animationDuration = `${Math.random() * 7 + 8}s`;
  heart.style.animationDelay = `${Math.random() * 0.5}s`;
  heartsLayer.appendChild(heart);

  setTimeout(() => heart.remove(), 9000);
}

function createConfettiBurst() {
  const colors = ['#ff85b7', '#c7a6ff', '#ffd568', '#ffb7d0', '#94f3d8', '#ffffff'];
  for (let i = 0; i < 22; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = `${Math.random() * 2 + 2.5}s`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 3200);
  }
}

function triggerFloatingHearts() {
  for (let i = 0; i < 12; i += 1) {
    setTimeout(createHeartParticle, i * 180);
  }
}

function playSoftMelody() {
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return;

  if (!audioCtx) {
    audioCtx = new AudioCtor();
  }

  const notes = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66];

  notes.forEach((freq, index) => {
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = freq;
    gainNode.gain.setValueAtTime(0.0001, audioCtx.currentTime + index * 0.15);
    gainNode.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + index * 0.15 + 0.08);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + index * 0.15 + 0.4);
    oscillator.connect(gainNode).connect(audioCtx.destination);
    oscillator.start(audioCtx.currentTime + index * 0.15);
    oscillator.stop(audioCtx.currentTime + index * 0.15 + 0.42);
  });
}

musicBtn.addEventListener('click', () => {
  const isPlaying = musicBtn.getAttribute('aria-pressed') === 'true';
  musicBtn.setAttribute('aria-pressed', String(!isPlaying));
  musicBtn.textContent = isPlaying ? '♫ Be Intehaan' : '♫ Pause';

  if (isPlaying) {
    birthdaySong.pause();
    return;
  }

  birthdaySong.play().catch(() => {
    // Some browsers block autoplay until user interaction; this click is the interaction.
  });

  if (!melodyStarted) {
    melodyStarted = true;
  }

  playSoftMelody();
  triggerFloatingHearts();
  createConfettiBurst();
});

cakeButton.addEventListener('click', () => {
  flames.classList.toggle('blown');
  const isBlown = flames.classList.contains('blown');
  wishMessage.textContent = isBlown
    ? 'The candles are out — may your wishes come true in the sweetest ways.'
    : 'May all your dreams bloom beautifully this year.';

  if (isBlown) {
    createConfettiBurst();
    triggerFloatingHearts();
  }
});

setInterval(() => {
  if (Math.random() < 0.7) {
    createHeartParticle();
  }
}, 1800);

setInterval(() => {
  if (Math.random() < 0.5) {
    createConfettiBurst();
  }
}, 5000);
