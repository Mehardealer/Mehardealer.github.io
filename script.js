// MEHAR DEALER — website interactions
const MAIN_WHATSAPP = "923055892035";
const EXTRA_WHATSAPP = "923710723270";
const CHANNEL_LINK = "https://whatsapp.com/channel/0029VbDO2tFJ3jv6zXvY7P3X";

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  const icon = menuToggle.querySelector("i");
  icon.className = navLinks.classList.contains("show") ? "bi bi-x-lg" : "bi bi-list";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    const icon = menuToggle?.querySelector("i");
    if (icon) icon.className = "bi bi-list";
  });
});

// Expand/collapse service details. WhatsApp is open by default.
document.querySelectorAll(".service-heading").forEach(button => {
  button.addEventListener("click", () => {
    const panel = button.closest(".service-panel");
    const content = panel.querySelector(".service-content");
    const isOpen = panel.classList.toggle("expanded");
    content.classList.toggle("open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
  });
});

document.querySelectorAll(".service-panel").forEach(panel => {
  const content = panel.querySelector(".service-content");
  const button = panel.querySelector(".service-heading");
  if (content.classList.contains("open")) {
    panel.classList.add("expanded");
    button.setAttribute("aria-expanded", "true");
  }
});

// Add the selected service name to the WhatsApp order message.
document.querySelectorAll(".text-order").forEach(link => {
  const service = link.dataset.service || "Digital Services";
  const message = `Hello MEHAR DEALER, I want to order / ask about: ${service}. Please share details.`;
  link.href = `https://wa.me/${MAIN_WHATSAPP}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener";
});

// Contact form opens WhatsApp with the customer's inquiry.
document.getElementById("contactForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const service = document.getElementById("customerService").value;
  const message = document.getElementById("customerMessage").value.trim();

  if (!name || !service || !message) {
    alert("Please complete all required fields.");
    return;
  }

  const text = `Hello MEHAR DEALER!\n\nName: ${name}\nService: ${service}\nMessage: ${message}`;
  window.open(`https://wa.me/${MAIN_WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  event.target.reset();
});

// Scroll reveal animation
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("active"));
}

// Draggable floating WhatsApp shortcut.
const floatingWhatsApp = document.getElementById("floatingWhatsApp");
let pointerActive = false;
let moved = false;
let startX = 0, startY = 0, originX = 0, originY = 0;
let activePointer = null;

floatingWhatsApp?.addEventListener("pointerdown", event => {
  if (event.button !== undefined && event.button !== 0) return;
  pointerActive = true;
  moved = false;
  activePointer = event.pointerId;
  const rect = floatingWhatsApp.getBoundingClientRect();
  originX = rect.left;
  originY = rect.top;
  startX = event.clientX;
  startY = event.clientY;
  floatingWhatsApp.style.left = `${originX}px`;
  floatingWhatsApp.style.top = `${originY}px`;
  floatingWhatsApp.style.right = "auto";
  floatingWhatsApp.style.bottom = "auto";
  floatingWhatsApp.classList.add("dragging");
  floatingWhatsApp.setPointerCapture(event.pointerId);
});

floatingWhatsApp?.addEventListener("pointermove", event => {
  if (!pointerActive || event.pointerId !== activePointer) return;
  const dx = event.clientX - startX;
  const dy = event.clientY - startY;
  if (Math.abs(dx) > 5 || Math.abs(dy) > 5) moved = true;
  if (!moved) return;
  const maxX = window.innerWidth - floatingWhatsApp.offsetWidth;
  const maxY = window.innerHeight - floatingWhatsApp.offsetHeight;
  floatingWhatsApp.style.left = `${Math.max(0, Math.min(maxX, originX + dx))}px`;
  floatingWhatsApp.style.top = `${Math.max(0, Math.min(maxY, originY + dy))}px`;
});

function finishDrag() {
  pointerActive = false;
  activePointer = null;
  floatingWhatsApp?.classList.remove("dragging");
}

floatingWhatsApp?.addEventListener("pointerup", finishDrag);
floatingWhatsApp?.addEventListener("pointercancel", finishDrag);

floatingWhatsApp?.addEventListener("click", event => {
  if (moved) {
    event.preventDefault();
    event.stopPropagation();
    moved = false;
  }
});

// Keep the floating shortcut within the screen after resize.
window.addEventListener("resize", () => {
  if (!floatingWhatsApp?.style.left) return;
  const x = parseFloat(floatingWhatsApp.style.left) || 0;
  const y = parseFloat(floatingWhatsApp.style.top) || 0;
  floatingWhatsApp.style.left = `${Math.max(0, Math.min(x, window.innerWidth - floatingWhatsApp.offsetWidth))}px`;
  floatingWhatsApp.style.top = `${Math.max(0, Math.min(y, window.innerHeight - floatingWhatsApp.offsetHeight))}px`;
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
