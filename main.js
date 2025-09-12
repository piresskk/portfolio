const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("nav ul");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    navToggle.classList.toggle("open");
  });
}

/* ================================
   FAQ - Acordeão
   ================================ */
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const pergunta = item.querySelector("h3");
  const resposta = item.querySelector("p");

  pergunta.addEventListener("click", () => {
    const ativo = item.classList.contains("ativo");

    // Fecha todos
    faqItems.forEach(el => {
      el.classList.remove("ativo");
      el.querySelector("p").style.display = "none";
    });

    // Abre o clicado
    if (!ativo) {
      item.classList.add("ativo");
      resposta.style.display = "block";
    }
  });
});

/* ================================
   CARROSSEL DE DEPOIMENTOS
   ================================ */
const carousel = document.querySelector(".carousel");

if (carousel) {
  let isDown = false;
  let startX;
  let scrollLeft;

  carousel.addEventListener("mousedown", e => {
    isDown = true;
    carousel.classList.add("active");
    startX = e.pageX - carousel.offsetLeft;
    scrollLeft = carousel.scrollLeft;
  });

  carousel.addEventListener("mouseleave", () => {
    isDown = false;
    carousel.classList.remove("active");
  });

  carousel.addEventListener("mouseup", () => {
    isDown = false;
    carousel.classList.remove("active");
  });

  carousel.addEventListener("mousemove", e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - carousel.offsetLeft;
    const walk = (x - startX) * 2; // velocidade
    carousel.scrollLeft = scrollLeft - walk;
  });
}

/* ================================
   BOTÃO VOLTAR AO TOPO
   ================================ */
const backToTop = document.createElement("button");
backToTop.innerText = "⬆";
backToTop.id = "backToTop";
document.body.appendChild(backToTop);

backToTop.style.position = "fixed";
backToTop.style.bottom = "20px";
backToTop.style.right = "20px";
backToTop.style.display = "none";
backToTop.style.padding = "10px 15px";
backToTop.style.borderRadius = "50%";
backToTop.style.border = "none";
backToTop.style.background = "#002060";
backToTop.style.color = "#fff";
backToTop.style.cursor = "pointer";
backToTop.style.zIndex = "1000";

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ================================
   ANIMAÇÕES AO ROLAR A PÁGINA
   ================================ */
const elements = document.querySelectorAll(
  ".card, .projeto, .depoimento, .conquista, .faq-item"
);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
      entry.target.style.transition = "all 0.8s ease-out";
    }
  });
}, { threshold: 0.2 });

elements.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(40px)";
  observer.observe(el);
});
/* ================================
   TEMA CLARO / ESCURO
   ================================ */
const themeToggle = document.createElement("button");
themeToggle.innerText = "🌙";
themeToggle.id = "themeToggle";
document.body.appendChild(themeToggle);

themeToggle.style.position = "fixed";
themeToggle.style.bottom = "20px";
themeToggle.style.left = "20px";
themeToggle.style.zIndex = "1000";
themeToggle.style.padding = "10px";
themeToggle.style.borderRadius = "50%";
themeToggle.style.border = "none";
themeToggle.style.background = "#ffce00";
themeToggle.style.cursor = "pointer";

function setTheme(mode) {
  if (mode === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.innerText = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.remove("dark-mode");
    themeToggle.innerText = "🌙";
    localStorage.setItem("theme", "light");
  }
}

// Recupera tema salvo
const savedTheme = localStorage.getItem("theme") || "light";
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const currentTheme = document.body.classList.contains("dark-mode")
    ? "dark"
    : "light";
  setTheme(currentTheme === "light" ? "dark" : "light");
});

/* ================================
   CONTADOR ANIMADO (Conquistas)
   ================================ */
const counters = document.querySelectorAll(".counter");

function animateCounter(counter) {
  const target = +counter.getAttribute("data-target");
  let count = 0;
  const increment = target / 200;

  const updateCounter = () => {
    if (count < target) {
      count += increment;
      counter.innerText = Math.ceil(count);
      requestAnimationFrame(updateCounter);
    } else {
      counter.innerText = target;
    }
  };
  updateCounter();
}

// Quando o elemento aparecer na tela
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 1 });

counters.forEach(counter => {
  counterObserver.observe(counter);
});

/* ================================
   VALIDAÇÃO DO FORMULÁRIO
   ================================ */
const form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();

    const nome = form.querySelector("input[placeholder='Nome']").value.trim();
    const email = form.querySelector("input[placeholder='Email']").value.trim();
    const msg = form.querySelector("textarea").value.trim();

    if (nome.length < 3) {
      alert("⚠️ O nome precisa ter pelo menos 3 caracteres.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      alert("⚠️ Digite um email válido.");
      return;
    }

    if (msg.length < 10) {
      alert("⚠️ A mensagem deve ter pelo menos 10 caracteres.");
      return;
    }

    alert("✅ Mensagem enviada com sucesso!");
    form.reset();
  });
}

/* ================================
   ANIMAÇÃO DE TEXTO (Typing Effect Dinâmico)
   ================================ */
const dynamicText = document.createElement("h3");
dynamicText.id = "dynamicText";
document.querySelector(".hero").appendChild(dynamicText);

const phrases = [
  "Estudante do 7º ano do Colégio da Polícia Militar 📚",
  "Apaixonado por tecnologia 💻",
  "Buscando sempre evoluir 🚀",
  "Criador deste portfólio ✨"
];

let i = 0;
let j = 0;
let currentPhrase = [];
let isDeleting = false;

function loop() {
  dynamicText.innerHTML = currentPhrase.join("");

  if (i < phrases.length) {
    if (!isDeleting && j <= phrases[i].length) {
      currentPhrase.push(phrases[i][j]);
      j++;
    }

    if (isDeleting && j <= phrases[i].length) {
      currentPhrase.pop(phrases[i][j]);
      j--;
    }

    if (j === phrases[i].length) {
      isDeleting = true;
    }

    if (isDeleting && j === 0) {
      currentPhrase = [];
      isDeleting = false;
      i++;
      if (i === phrases.length) {
        i = 0;
      }
    }
  }

  setTimeout(loop, isDeleting ? 80 : 150);
}

loop();

/* ================================
   PARTÍCULAS DE FUNDO
   ================================ */
const canvas = document.createElement("canvas");
document.body.appendChild(canvas);

canvas.style.position = "fixed";
canvas.style.top = 0;
canvas.style.left = 0;
canvas.style.zIndex = "-1";
canvas.style.width = "100%";
canvas.style.height = "100%";

const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.radius = Math.random() * 3 + 1;
    this.dx = (Math.random() - 0.5) * 1;
    this.dy = (Math.random() - 0.5) * 1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    ctx.fillStyle = "rgba(255, 206, 0, 0.6)";
    ctx.fill();
  }

  update() {
    this.x += this.dx;
    this.y += this.dy;

    if (this.x < 0 || this.x > canvas.width) this.dx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.dy *= -1;

    this.draw();
  }
}

for (let i = 0; i < 120; i++) {
  particles.push(new Particle());
}

function animateParticles() {
  requestAnimationFrame(animateParticles);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => p.update());
}

animateParticles();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
/* ================================
   PRELOADER (Tela de carregamento)
   ================================ */
const preloader = document.createElement("div");
preloader.id = "preloader";
preloader.innerHTML = `
  <div class="spinner"></div>
  <p>Carregando seu portfólio...</p>
`;
document.body.appendChild(preloader);

const preloaderStyle = document.createElement("style");
preloaderStyle.innerHTML = `
  #preloader {
    position: fixed;
    top:0; left:0;
    width:100%; height:100%;
    background:#002060;
    display:flex;
    justify-content:center;
    align-items:center;
    flex-direction:column;
    color:white;
    font-size:20px;
    z-index:2000;
  }
  #preloader .spinner {
    width:50px; height:50px;
    border:6px solid rgba(255,255,255,0.3);
    border-top:6px solid #ffce00;
    border-radius:50%;
    animation: spin 1s linear infinite;
    margin-bottom:20px;
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(preloaderStyle);

window.addEventListener("load", () => {
  setTimeout(() => {
    preloader.style.opacity = "0";
    preloader.style.transition = "opacity 0.8s ease";
    setTimeout(() => preloader.remove(), 800);
  }, 1500);
});

/* ================================
   TRANSIÇÃO SUAVE ENTRE SEÇÕES
   ================================ */
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: "smooth"
      });
      localStorage.setItem("lastSection", targetId);
    }
  });
});

/* ================================
   VOLTAR PARA ÚLTIMA SEÇÃO VISITADA
   ================================ */
window.addEventListener("DOMContentLoaded", () => {
  const lastSection = localStorage.getItem("lastSection");
  if (lastSection) {
    const target = document.getElementById(lastSection);
    if (target) {
      setTimeout(() => {
        window.scrollTo({
          top: target.offsetTop - 60,
          behavior: "smooth"
        });
      }, 500);
    }
  }
});

/* ================================
   KONAMI CODE (Easter Egg)
   ↑ ↑ ↓ ↓ ← → ← → B A
   ================================ */
const konamiCode = [
  "ArrowUp","ArrowUp","ArrowDown","ArrowDown",
  "ArrowLeft","ArrowRight","ArrowLeft","ArrowRight",
  "b","a"
];
let konamiPosition = 0;

document.addEventListener("keydown", e => {
  if (e.key === konamiCode[konamiPosition]) {
    konamiPosition++;
    if (konamiPosition === konamiCode.length) {
      activateKonami();
      konamiPosition = 0;
    }
  } else {
    konamiPosition = 0;
  }
});

function activateKonami() {
  alert("🎉 Você desbloqueou o modo secreto!");
  document.body.style.background = "linear-gradient(45deg, #ffce00, #002060)";
  document.body.style.color = "#fff";
}
