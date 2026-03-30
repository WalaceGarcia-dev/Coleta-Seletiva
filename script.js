// ===== COLETA SELETIVA — LANDING PAGE =====

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initDayNavigation();
  initFAQ();
  initScrollReveal();
  initCountUp();
  initScrollToTop();
  initSmoothScroll();
  initMobileMenu();
});

// ===== NAVBAR SCROLL EFFECT =====
function initNavbar() {
  const navbar = document.getElementById("navbar");

  function updateNavbar() {
    if (window.scrollY > 80) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", updateNavbar);
  updateNavbar();

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a[data-section]");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("data-section") === current) {
        link.classList.add("active");
      }
    });
  });
}

// ===== PAUSAR VÍDEOS =====
function pauseAllVideos() {
  const videos = document.querySelectorAll("video");

  videos.forEach((video) => {
    video.pause();
    video.currentTime = 0;
  });

  const iframes = document.querySelectorAll("iframe");

  iframes.forEach((iframe) => {
    if (iframe.src) {
      iframe.src = iframe.src;
    }
  });
}

// ===== DAY NAVIGATION =====
function initDayNavigation() {
  const dayBtns = document.querySelectorAll(".day-nav-btn");

  dayBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const day = btn.getAttribute("data-day");
      selectDay(day);
    });
  });
}

function selectDay(day) {
  const activeContent = document.querySelector(".day-content.active");

  // Evita repetir ação no mesmo dia
  if (activeContent && activeContent.id === `day-${day}`) return;

  pauseAllVideos();

  // Atualizar botões
  const dayBtns = document.querySelectorAll(".day-nav-btn");
  dayBtns.forEach((btn) => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-day") === day) {
      btn.classList.add("active");
    }
  });

  // Atualizar conteúdo
  const dayContents = document.querySelectorAll(".day-content");
  dayContents.forEach((content) => {
    content.classList.remove("active");
  });

  const newContent = document.getElementById(`day-${day}`);
  if (newContent) {
    newContent.classList.add("active");

    // Reset + animação
    const reveals = newContent.querySelectorAll(".reveal");
    reveals.forEach((el, index) => {
      el.classList.remove("visible");

      setTimeout(() => {
        el.classList.add("visible");
      }, index * 150);
    });
  }
}

// ===== FAQ =====
function initFAQ() {}

function toggleFAQ(id) {
  const card = document.getElementById(id);
  if (!card) return;

  const allCards = document.querySelectorAll(".faq-card");
  allCards.forEach((c) => {
    if (c.id !== id && c.classList.contains("open")) {
      c.classList.remove("open");
    }
  });

  card.classList.toggle("open");
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px",
    },
  );

  reveals.forEach((el) => observer.observe(el));
}

// ===== CONTAGEM =====
function initCountUp() {
  const statNumbers = document.querySelectorAll(".stat-number[data-target]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-target"));
          animateCount(el, target);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 },
  );

  statNumbers.forEach((el) => observer.observe(el));
}

function animateCount(element, target) {
  let current = 0;
  const duration = 2000;
  const increment = target / (duration / 16);

  function update() {
    current += increment;
    if (current >= target) {
      element.textContent = target.toLocaleString("pt-BR");
      return;
    }
    element.textContent = Math.floor(current).toLocaleString("pt-BR");
    requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// ===== SCROLL TOP =====
function initScrollToTop() {
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add("visible");
    } else {
      scrollTopBtn.classList.remove("visible");
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href === "#") return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({ top: offsetTop, behavior: "smooth" });
      }

      const navLinks = document.getElementById("navLinks");
      if (navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
      }
    });
  });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    const spans = menuBtn.querySelectorAll("span");
    if (navLinks.classList.contains("open")) {
      spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
    } else {
      spans[0].style.transform = "none";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "none";
    }
  });
}

// ===== QUIZ =====
let quizState = {
  correct: 0,
  wrong: 0,
  answered: 0,
  total: 6,
  answeredQuestions: {},
};

function checkAnswer(questionId, button, isCorrect) {
  if (quizState.answeredQuestions[questionId]) return;
  quizState.answeredQuestions[questionId] = true;

  const card = document.getElementById(`quiz-${questionId}`);
  if (!card) return;

  const options = card.querySelectorAll(".quiz-option");
  const feedback = document.getElementById(`feedback-${questionId}`);
  const status = document.getElementById(`status-${questionId}`);

  options.forEach((opt) => (opt.disabled = true));

  if (isCorrect) {
    button.classList.add("correct");
    card.classList.add("answered-correct");
    status.textContent = "✅";
    quizState.correct++;
  } else {
    button.classList.add("wrong");
    card.classList.add("answered-wrong");
    status.textContent = "❌";
    quizState.wrong++;

    options.forEach((opt) => {
      const onclickStr = opt.getAttribute("onclick");
      if (onclickStr && onclickStr.includes("true")) {
        opt.classList.add("correct");
      }
    });
  }

  feedback.classList.add("show");
  quizState.answered++;
  updateScore();

  if (quizState.answered >= quizState.total) {
    setTimeout(showResult, 800);
  }
}

function updateScore() {
  document.getElementById("scoreCorrect").textContent = quizState.correct;
  document.getElementById("scoreWrong").textContent = quizState.wrong;
  document.getElementById("scoreAnswered").textContent = quizState.answered;
}

function showResult() {
  const resultDiv = document.getElementById("quizResult");
  const emoji = document.getElementById("resultEmoji");
  const title = document.getElementById("resultTitle");
  const message = document.getElementById("resultMessage");
  const score = document.getElementById("resultScore");
  const motivationEl = document.getElementById("motivationText");

  score.textContent = quizState.correct;

  const percentage = (quizState.correct / quizState.total) * 100;

  document.getElementById("tableCorrect").textContent = quizState.correct;
  document.getElementById("tableWrong").textContent = quizState.wrong;
  document.getElementById("tablePercentage").textContent =
    Math.round(percentage);

  if (percentage === 100) {
    emoji.textContent = "🏆";
    title.textContent = "Perfeito!";
    message.textContent = "Você domina coleta seletiva!";
    motivationEl.textContent =
      "🌟 Você é um verdadeiro campeão da reciclagem! Continue espalhando esse conhecimento para mais pessoas.";
  } else if (percentage >= 67) {
    emoji.textContent = "👍";
    title.textContent = "Muito bom!";
    message.textContent = "Você está no caminho certo!";
    motivationEl.textContent =
      "💪 Ótimo desempenho! Com um pouco mais de estudo, você será um especialista em coleta seletiva.";
  } else {
    emoji.textContent = "📚";
    title.textContent = "Continue aprendendo!";
    message.textContent = "Revise o conteúdo e tente novamente!";
    motivationEl.textContent =
      "📖 Não desanime! Releia o conteúdo da semana e tente novamente. Cada tentativa é um passo na direção certa!";
  }

  resultDiv.classList.add("show");
  resultDiv.scrollIntoView({ behavior: "smooth", block: "center" });
}

function resetQuiz() {
  quizState = {
    correct: 0,
    wrong: 0,
    answered: 0,
    total: 6,
    answeredQuestions: {},
  };

  for (let i = 1; i <= 6; i++) {
    const card = document.getElementById(`quiz-q${i}`);
    const feedback = document.getElementById(`feedback-q${i}`);
    const status = document.getElementById(`status-q${i}`);

    card.classList.remove("answered-correct", "answered-wrong");
    feedback.classList.remove("show");
    status.textContent = "";

    const options = card.querySelectorAll(".quiz-option");
    options.forEach((opt) => {
      opt.disabled = false;
      opt.classList.remove("correct", "wrong");
    });
  }

  updateScore();
  document.getElementById("quizResult").classList.remove("show");
  document.getElementById("quiz").scrollIntoView({ behavior: "smooth" });
}
