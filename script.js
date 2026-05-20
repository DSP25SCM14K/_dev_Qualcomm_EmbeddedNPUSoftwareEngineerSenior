const typedSignals = [
  "Hexagon-class offload patterns",
  "Linux kernel driver interfaces",
  "zero-copy shared-memory IPC",
  "C++17 lock-free hot paths",
  "Trace32 and JTAG debugging",
  "edge inference profiling"
];

const typedNode = document.querySelector("#typed-signal");
let typedIndex = 0;
let charIndex = 0;
let deleting = false;

function tickTypedText() {
  const phrase = typedSignals[typedIndex];
  const nextText = deleting ? phrase.slice(0, charIndex - 1) : phrase.slice(0, charIndex + 1);
  typedNode.textContent = nextText;
  charIndex = nextText.length;

  if (!deleting && charIndex === phrase.length) {
    deleting = true;
    window.setTimeout(tickTypedText, 1300);
    return;
  }

  if (deleting && charIndex === 0) {
    deleting = false;
    typedIndex = (typedIndex + 1) % typedSignals.length;
  }

  window.setTimeout(tickTypedText, deleting ? 38 : 58);
}

tickTypedText();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const metricObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const hasDecimal = String(el.dataset.count).includes(".");
      const start = performance.now();
      const duration = 1100;

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = hasDecimal ? value.toFixed(2) : Math.round(value).toString();
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
      metricObserver.unobserve(el);
    });
  },
  { threshold: 0.4 }
);

document.querySelectorAll("[data-count]").forEach((item) => metricObserver.observe(item));

const diagram = document.querySelector(".pipeline-diagram");
if (diagram) {
  diagram.addEventListener("pointermove", (event) => {
    const rect = diagram.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    diagram.style.setProperty("--mx", `${x}%`);
    diagram.style.setProperty("--my", `${y}%`);
  });
}

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    projectCards.forEach((card) => {
      const tags = card.dataset.tags || "";
      card.classList.toggle("is-hidden", filter !== "all" && !tags.includes(filter));
    });
  });
});
