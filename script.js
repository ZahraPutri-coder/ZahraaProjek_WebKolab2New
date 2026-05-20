// PAGE LOADER
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
    initScrollReveal();
  }, 1000);
});

// SIDEBAR
function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
}

// NAVIGATION
document.querySelectorAll(".nav-item").forEach(link => {
  link.addEventListener("click", function(e) {

    e.preventDefault();

    document.querySelectorAll(".nav-item")
      .forEach(item => item.classList.remove("active"));

    this.classList.add("active");

    const target = document.querySelector(
      this.getAttribute("href")
    );

    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }

  });
});

// SCROLL REVEAL
function initScrollReveal() {

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        const el = entry.target;
        const delay = el.dataset.delay || 0;

        setTimeout(() => {

          el.classList.add("visible");

          const circle = el.querySelector(".circle-fill");

          if (circle) {

            const pct = parseInt(circle.dataset.percent);

            const circumference = 2 * Math.PI * 32;

            const offset =
              circumference -
              (pct / 100) * circumference;

            circle.style.strokeDasharray = circumference;
            circle.style.strokeDashoffset = offset;
          }

        }, delay);
      }

    });

  }, {
    threshold: 0.2
  });

  document.querySelectorAll(".reveal")
    .forEach(el => observer.observe(el));
}

// CAROUSEL
let carouselIndex = 0;

function moveCarousel(dir) {

  const track = document.getElementById("track");

  const cards =
    track.querySelectorAll(".project-card");

  const cardWidth =
    cards[0].offsetWidth + 20;

  const maxIndex =
    cards.length - 3;

  carouselIndex = Math.max(
    0,
    Math.min(maxIndex, carouselIndex + dir)
  );

  track.style.transform =
    `translateX(-${carouselIndex * cardWidth}px)`;

}

// FORM SUBMIT
function handleSubmit(e) {

  e.preventDefault();

  const btn =
    e.target.querySelector(".submit-btn");

  btn.textContent = "✓ Sent!";
  btn.style.background =
    "linear-gradient(135deg, #27ae60, #2ecc71)";

  setTimeout(() => {

    btn.textContent = "Submit";
    btn.style.background = "";

    e.target.reset();

  }, 2000);

}

// RIPPLE EFFECT
document.querySelectorAll(".ripple")
.forEach(btn => {

  btn.addEventListener("click", function(e) {

    const rect =
      this.getBoundingClientRect();

    const ripple =
      document.createElement("span");

    const size =
      Math.max(rect.width, rect.height);

    ripple.style.cssText = `
      position:absolute;
      width:${size}px;
      height:${size}px;
      left:${e.clientX - rect.left - size / 2}px;
      top:${e.clientY - rect.top - size / 2}px;
      border-radius:50%;
      background:rgba(255,255,255,0.4);
      transform:scale(0);
      animation:ripple 0.6s linear;
      pointer-events:none;
    `;

    this.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);

  });

});

// ACTIVE NAV
const sections =
  document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(sec => {

    if (window.scrollY >= sec.offsetTop - 100) {
      current = "#" + sec.id;
    }

  });

  document.querySelectorAll(".nav-item")
  .forEach(link => {

    link.classList.toggle(
      "active",
      link.getAttribute("href") === current
    );

  });

});






// =========================
// PAGE LOADER
// =========================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hidden");
  }, 1200);
});


// =========================
// SIDEBAR TOGGLE
// =========================
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");

  sidebar.classList.toggle("open");
}


// =========================
// ACTIVE NAVBAR
// =========================
const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {
  item.addEventListener("click", () => {

    navItems.forEach(nav => nav.classList.remove("active"));

    item.classList.add("active");

    // otomatis tutup sidebar di mobile
    if (window.innerWidth <= 600) {
      document.getElementById("sidebar").classList.remove("open");
    }
  });
});


// =========================
// SKILL ANIMATION
// =========================
const circles = document.querySelectorAll(".circle-fill");

circles.forEach(circle => {

  const percent = circle.getAttribute("data-percent");

  const radius = 32;
  const circumference = 2 * Math.PI * radius;

  const offset = circumference - (percent / 100) * circumference;

  circle.style.strokeDasharray = circumference;
  circle.style.strokeDashoffset = offset;

});


// =========================
// PROJECT CAROUSEL
// =========================
const track = document.getElementById("track");

let currentSlide = 0;

function moveCarousel(direction) {

  const cards = document.querySelectorAll(".project-card");

  const cardWidth = cards[0].offsetWidth + 20;

  currentSlide += direction;

  // batas kiri
  if (currentSlide < 0) {
    currentSlide = 0;
  }

  // batas kanan
  const maxSlide = cards.length - 1;

  if (currentSlide > maxSlide) {
    currentSlide = maxSlide;
  }

  track.style.transform =
    `translateX(-${currentSlide * cardWidth}px)`;
}


// =========================
// SWIPE MOBILE PROJECT
// =========================
let startX = 0;
let endX = 0;

track.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

track.addEventListener("touchmove", (e) => {
  endX = e.touches[0].clientX;
});

track.addEventListener("touchend", () => {

  if (startX - endX > 50) {
    moveCarousel(1); // swipe kiri
  }

  if (endX - startX > 50) {
    moveCarousel(-1); // swipe kanan
  }

});


// =========================
// CONTACT FORM
// =========================
function handleSubmit(event) {
  event.preventDefault();

  alert("Message successfully sent ✨");
}



// =========================
// NAVBAR DROPDOWN
// =========================
const sidebar = document.getElementById("sidebar");
const hamburger = document.getElementById("hamburger");

function toggleSidebar() {
  sidebar.classList.toggle("open");
}


// Tutup navbar saat menu diklik
document.querySelectorAll(".nav-item").forEach(item => {

  item.addEventListener("click", () => {

    sidebar.classList.remove("open");

  });

});


// Tutup navbar jika klik luar area
document.addEventListener("click", (e) => {

  if (
    !sidebar.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    sidebar.classList.remove("open");
  }

});