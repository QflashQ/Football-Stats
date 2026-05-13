// =============================
// GOAL GLOBE – script.js
// =============================

/* ── 1. SWIPER JS SLIDER ── */
const swiper = new Swiper(".mySwiper", {
  loop: true,
  centeredSlides: true,
  slidesPerView: 1.2,
  spaceBetween: 20,
  speed: 700,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    900: {
      slidesPerView: 1.4,
      spaceBetween: 30,
    },
    1200: {
      slidesPerView: 1.6,
      spaceBetween: 40,
    },
  },
});

/* ── 2. HAMBURGER MENU ── */
const hamburger = document.getElementById("hamburger");
const navLinks  = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close menu when a link is clicked
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

/* ── 3. NAVBAR SCROLL EFFECT ── */
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(5,5,5,0.98)";
  } else {
    navbar.style.background = "rgba(10,10,10,0.92)";
  }
});

/* ── 4. SCROLL REVEAL ANIMATION ── */
const revealElements = document.querySelectorAll(
  ".card, .match-row, .stat, .contact-form"
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity    = "1";
        entry.target.style.transform  = "translateY(0)";
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => {
  el.style.opacity   = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  revealObserver.observe(el);
});

/* ── 5. STATS COUNTER ANIMATION ── */
function animateCounter(el, target, duration = 1500) {
  const isDecimal = target.toString().includes(".");
  const suffix    = isNaN(parseFloat(target)) ? target.replace(/[0-9.,]/g, "") : "";
  const numTarget = parseFloat(target.toString().replace(/[^0-9.]/g, ""));

  let start     = 0;
  const step    = numTarget / (duration / 16);
  const counter = setInterval(() => {
    start += step;
    if (start >= numTarget) {
      start = numTarget;
      clearInterval(counter);
    }
    const display = isDecimal
      ? start.toFixed(1)
      : Math.floor(start).toLocaleString();
    el.textContent = display + suffix;
  }, 16);
}

const statNums = document.querySelectorAll(".stat-num");
const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const rawText = entry.target.dataset.value;
        animateCounter(entry.target, rawText);
        statObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

statNums.forEach((num) => {
  num.dataset.value = num.textContent;
  num.textContent   = "0";
  statObserver.observe(num);
});

/* ── 6. CONTACT FORM HANDLER ── */
function handleSubmit(e) {
  e.preventDefault();
  const msg = document.getElementById("formMsg");
  msg.textContent = "✔ Mesajul tău a fost trimis! Te vom contacta în curând.";
  e.target.reset();
  setTimeout(() => { msg.textContent = ""; }, 5000);
}

/* ── 7. ACTIVE NAV LINK ON SCROLL ── */
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute("id");
  });
  navAnchors.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href") === `#${current}`) a.classList.add("active");
  });
});