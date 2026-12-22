document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const progressBar = document.querySelector(".scroll-progress");

function closeMenu() {
  menuButton.classList.remove("open");
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Ouvrir le menu");
}

menuButton.addEventListener("click", () => {
  const open = menuButton.classList.toggle("open");
  navLinks.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});

let progressFrame = false;
window.addEventListener("scroll", () => {
  if (progressFrame) return;
  progressFrame = true;
  window.requestAnimationFrame(() => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    progressFrame = false;
  });
}, { passive: true });

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projectCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const projectDialog = document.querySelector(".project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogType = document.querySelector("#dialog-type");
const dialogDescription = document.querySelector("#dialog-description");
document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => {
    dialogTitle.textContent = button.dataset.title;
    dialogType.textContent = button.dataset.type;
    dialogDescription.textContent = button.dataset.description;
    if (typeof projectDialog.showModal === "function") {
      projectDialog.showModal();
    } else {
      projectDialog.setAttribute("open", "");
      projectDialog.querySelector(".dialog-close").focus();
    }
  });
});
function closeProjectDialog() {
  if (typeof projectDialog.close === "function" && projectDialog.open) {
    projectDialog.close();
  } else {
    projectDialog.removeAttribute("open");
  }
}
projectDialog.querySelector(".dialog-close").addEventListener("click", closeProjectDialog);
projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) closeProjectDialog();
});
projectDialog.querySelector("a").addEventListener("click", () => {
  closeProjectDialog();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && projectDialog.open && typeof projectDialog.close !== "function") {
    closeProjectDialog();
  }
});

const contactEmail = "adhamlakhdar@icloud.com";
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector(".form-status");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = String(formData.get("name")).trim();
  const email = String(formData.get("email")).trim();
  const project = String(formData.get("project"));
  const message = String(formData.get("message")).trim();
  const subject = `Projet NovaCode — ${project}`;
  const body = [
    `Bonjour Adham,`,
    ``,
    message,
    ``,
    `Nom : ${name}`,
    `E-mail : ${email}`,
    `Type de projet : ${project}`,
  ].join("\n");
  formStatus.classList.remove("error");
  formStatus.textContent = "Ton application e-mail va s’ouvrir avec le message prêt à envoyer.";
  window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const copyButton = document.querySelector(".copy-email");
const copyStatus = document.querySelector(".copy-status");
copyButton.addEventListener("click", async () => {
  if (!navigator.clipboard?.writeText) {
    copyStatus.textContent = "La copie n’est pas disponible dans ce navigateur. Clique sur l’adresse e-mail pour m’écrire.";
    return;
  }
  try {
    await navigator.clipboard.writeText(contactEmail);
    copyStatus.textContent = "Adresse e-mail copiée.";
  } catch {
    copyStatus.textContent = "La copie a échoué. Clique sur l’adresse e-mail pour m’écrire.";
  }
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}
