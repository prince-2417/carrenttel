const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const bookingCard = document.querySelector(".booking-card");
if (bookingCard) {
  bookingCard.addEventListener("submit", (event) => {
    event.preventDefault();
    window.location.href = "tel:19252981016";
  });
}

// ── VEHICLE SLIDER ──
function initVehicleSlider() {
  const sliderOuter = document.querySelector(".vehicle-slider-outer");
  const slider = document.getElementById("vehicleSlider");
  const dotsWrap = document.getElementById("sliderDots");
  const prevBtn = document.getElementById("slidePrev");
  const nextBtn = document.getElementById("slideNext");
  if (!slider || !sliderOuter) return;

  const origCards = Array.from(slider.querySelectorAll(".vehicle-card"));
  const total = origCards.length;
  let current = 0;
  let dots = [];
  let allCards = [];
  let isAnimating = false;

  function getVisible() {
    return window.innerWidth <= 640 ? 1 : (window.innerWidth <= 1024 ? 2 : 4);
  }

  function setPositions(transition) {
    const visible = getVisible();
    const w = sliderOuter.offsetWidth / visible;
    allCards.forEach((c, i) => {
      c.style.transition = transition ? "transform 0.4s ease" : "none";
      c.style.transform = "translateX(" + ((i - current) * w) + "px)";
    });
    dots.forEach((d, i) => d.classList.toggle("active", i === (current % total)));
  }

  function buildDots() {
    dotsWrap.innerHTML = "";
    dots = [];
    origCards.forEach((_, i) => {
      const d = document.createElement("button");
      d.className = "slider-dot" + (i === 0 ? " active" : "");
      d.setAttribute("aria-label", "Slide " + (i + 1));
      d.addEventListener("click", () => {
        current = i;
        setPositions(true);
      });
      dotsWrap.appendChild(d);
      dots.push(d);
    });
  }

  function enable() {
    // clone cards: orig + clone at end + clone at start
    origCards.forEach(c => slider.appendChild(c.cloneNode(true)));
    origCards.forEach(c => slider.insertBefore(c.cloneNode(true), slider.firstChild));
    allCards = Array.from(slider.querySelectorAll(".vehicle-card"));

    slider.style.position = "relative";
    slider.style.overflow = "hidden";

    const visible = getVisible();
    const w = sliderOuter.offsetWidth / visible;
    allCards.forEach(c => {
      c.style.position = "absolute";
      c.style.top = "0";
      c.style.left = "0";
      c.style.width = w + "px";
    });
    slider.style.height = origCards[0].scrollHeight + "px";

    // start at first real card (after prepended clones)
    current = total;
    setPositions(false);

    buildDots();
    dotsWrap.style.display = "flex";
    prevBtn.style.display = "grid";
    nextBtn.style.display = "grid";
  }

  function resize() {
    const visible = getVisible();
    const w = sliderOuter.offsetWidth / visible;
    allCards.forEach(c => c.style.width = w + "px");
    slider.style.height = origCards[0].scrollHeight + "px";
    setPositions(false);
  }

  function slide(dir) {
    if (isAnimating) return;
    isAnimating = true;
    current += dir;
    setPositions(true);

    setTimeout(() => {
      // silent jump: if we went past end clones, jump to real cards
      if (current >= total * 2) {
        current = total;
        setPositions(false);
      } else if (current < total) {
        current = total * 2 - 1;
        setPositions(false);
      }
      isAnimating = false;
    }, 420);
  }

  prevBtn.addEventListener("click", () => slide(-1));
  nextBtn.addEventListener("click", () => slide(1));
  window.addEventListener("resize", resize);
  enable();
}

initVehicleSlider();
