const sceneLayers = [...document.querySelectorAll("[data-depth]")];
const tiltCards = [...document.querySelectorAll(".tilt-card")];
const canvas = document.querySelector(".bee-canvas");
const context = canvas.getContext("2d");

let viewportWidth = window.innerWidth;
let viewportHeight = window.innerHeight;
let scrollProgress = 0;
let currentScroll = window.scrollY;
let targetScroll = window.scrollY;
let ticking = false;

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const bees = Array.from({ length: 9 }, (_, index) => ({
  offset: index * 0.85,
  radius: 28 + index * 7,
  size: 0.8 + (index % 3) * 0.24,
  speed: 0.5 + index * 0.035,
  verticalBand: 0.16 + (index % 5) * 0.12,
}));

function setCanvasSize() {
  const ratio = window.devicePixelRatio || 1;
  viewportWidth = window.innerWidth;
  viewportHeight = window.innerHeight;
  canvas.width = Math.floor(viewportWidth * ratio);
  canvas.height = Math.floor(viewportHeight * ratio);
  canvas.style.width = `${viewportWidth}px`;
  canvas.style.height = `${viewportHeight}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function updateScene() {
  scrollProgress = currentScroll / Math.max(document.body.scrollHeight - viewportHeight, 1);
  const centerOffsetX = (scrollProgress - 0.5) * 60;

  sceneLayers.forEach((layer) => {
    const depth = Number(layer.dataset.depth);
    const yShift = currentScroll * depth * -0.22;
    const xShift = centerOffsetX * depth * 0.8;
    const rotate = (scrollProgress * 18 - 9) * depth;
    const scale = 1 + depth * 0.08;
    layer.style.transform = `translate3d(${xShift}px, ${yShift}px, ${depth * 220}px) rotateZ(${rotate}deg) scale(${scale})`;
  });

  tiltCards.forEach((card, index) => {
    const direction = index % 2 === 0 ? 1 : -1;
    const swing = Math.sin(scrollProgress * Math.PI * 2 + index) * 8;
    card.style.transform = `perspective(1000px) rotateX(${6 - index}deg) rotateY(${direction * (10 + swing)}deg) translateY(${direction * -10}px)`;
  });
}

function drawBee(x, y, scale, angle) {
  context.save();
  context.translate(x, y);
  context.rotate(angle);
  context.scale(scale, scale);

  context.fillStyle = "#231708";
  context.beginPath();
  context.ellipse(0, 0, 16, 10, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#f7c934";
  context.fillRect(-8, -9, 4, 18);
  context.fillRect(1, -9, 4, 18);

  context.fillStyle = "rgba(220, 250, 255, 0.72)";
  context.beginPath();
  context.ellipse(-4, -12, 8, 5, -0.4, 0, Math.PI * 2);
  context.ellipse(7, -10, 8, 5, 0.45, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#231708";
  context.beginPath();
  context.arc(13, -1, 4, 0, Math.PI * 2);
  context.fill();

  context.restore();
}

function renderBees(timestamp) {
  context.clearRect(0, 0, viewportWidth, viewportHeight);

  if (prefersReducedMotion.matches) {
    return;
  }

  const time = timestamp * 0.0012;
  const intensity = 1 + scrollProgress * 2.8;

  bees.forEach((bee, index) => {
    const orbit = time * bee.speed * intensity + bee.offset + scrollProgress * 8;
    const baseX = viewportWidth * (0.15 + ((index * 0.11) % 0.7));
    const baseY = viewportHeight * bee.verticalBand;
    const x = baseX + Math.cos(orbit) * (bee.radius + scrollProgress * 90);
    const y = baseY + Math.sin(orbit * 1.4) * (30 + bee.radius * 0.8) + scrollProgress * viewportHeight * 0.48;
    const wrappedY = ((y + viewportHeight * 0.1) % (viewportHeight + 120)) - 60;
    const rotation = Math.sin(orbit) * 0.45;
    const scale = bee.size + Math.sin(orbit * 2.1) * 0.08;

    drawBee(x, wrappedY, scale, rotation);

    context.strokeStyle = "rgba(255, 215, 90, 0.12)";
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(x - 12, wrappedY + 6);
    context.quadraticCurveTo(x - 42, wrappedY + 18, x - 68, wrappedY - 8);
    context.stroke();
  });
}

function animate(timestamp) {
  currentScroll += (targetScroll - currentScroll) * 0.08;

  if (Math.abs(targetScroll - currentScroll) < 0.1) {
    currentScroll = targetScroll;
  }

  updateScene();
  renderBees(timestamp);
  window.requestAnimationFrame(animate);
}

function onScroll() {
  targetScroll = window.scrollY;

  if (!ticking) {
    window.requestAnimationFrame(() => {
      updateScene();
      ticking = false;
    });
    ticking = true;
  }
}

setCanvasSize();
updateScene();
window.addEventListener("resize", setCanvasSize);
window.addEventListener("scroll", onScroll, { passive: true });
window.requestAnimationFrame(animate);
