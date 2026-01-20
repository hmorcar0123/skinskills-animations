let tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.forEach(function (tooltipTriggerEl) {
    new bootstrap.Tooltip(tooltipTriggerEl);
  });

  let popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
  popoverTriggerList.forEach(function (popoverTriggerEl) {
    new bootstrap.Popover(popoverTriggerEl);
  });


  const video=document.getElementById('tutorialVideo');
  const btnPlay=document.getElementById('btnPlay');
  const btnPause=document.getElementById('btnPause');
  const btnStop=document.getElementById('btnStop');
  const btnVolUp=document.getElementById('btnVolUp');
  const btnVolDown=document.getElementById('btnVolDown');

  btnPlay.addEventListener('click',  () => video.play());
  btnPause.addEventListener('click', () => video.pause());

  btnStop.addEventListener('click', () => {
    video.pause();
    video.currentTime = 0;
  });

  btnVolUp.addEventListener('click', () => {
    video.volume = Math.min(video.volume + 0.1, 1);
  });

  btnVolDown.addEventListener('click', () => {
    video.volume = Math.max(video.volume - 0.1, 0);
  });

  // Opcional: parar el vídeo al cerrar el modal
  const modalEl = document.getElementById('videoTutorialModal');
  modalEl.addEventListener('hidden.bs.modal', () => {
    video.pause();
    video.currentTime = 0;
  });

  
//flecha scroll hacia arriba

const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add('visible');
    // Reinicio la animación cuando se hace visible
    flechaPath.style.strokeDashoffset = '25';
    flechaPath.style.animationPlayState = 'running';
  } else {
    scrollTopBtn.classList.remove('visible');
    flechaPath.style.animationPlayState = 'paused';
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});



//HERO
document.addEventListener('DOMContentLoaded', function() {
  const canvas=document.getElementById('hero-canvas');
  const context=canvas.getContext('2d');
  
  
  
  function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const particles = [];
  const PARTICLE_COUNT = 25;

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3 + 1;
      this.speedX = (Math.random() - 0.5) * 0.7;
      this.speedY = (Math.random() - 0.5) * 0.7;
      this.alpha = Math.random() * (0.3 - 0.1)+0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.alpha += (Math.random() - 0.5) * 0.025;

      if (this.alpha < 0.1) this.alpha = 0.1;
      if (this.alpha > 0.9) this.alpha = 0.9;

      if (
        this.x < -50 || this.x > canvas.width + 50 ||
        this.y < -50 || this.y > canvas.height + 50
      ) {
        this.reset();
      }
    }
    draw() {
      const gradient = context.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.size * 4
      );
      gradient.addColorStop(0, `rgba(240, 247, 247, ${this.alpha*0.3})`);      
      gradient.addColorStop(0.8, `rgba(146, 190, 190, ${this.alpha * 0.7})`);
      gradient.addColorStop(1, 'rgba(146, 190, 190, 0.3)');

      context.fillStyle = gradient;
      context.beginPath();
      context.arc(this.x, this.y, this.size * 4, 0, Math.PI * 2);
      context.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }

  function animate() {
    context.fillStyle = 'rgba(248, 250, 252, 0.3)';
    context.fillRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
});
