const header = document.querySelector("header");
const toggle = document.querySelector(".toggle");
const navLinks = [...document.querySelectorAll("nav a, .join")];
const sections = [...document.querySelectorAll("main > section")];

function setMenu(open) {
  header.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}

toggle.addEventListener("click", () => {
  const opening = !header.classList.contains("open");
  setMenu(opening);
  if (opening) navLinks[0].focus();
});
document.addEventListener("click", event => {
  if (!header.contains(event.target) || event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && header.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener("focusin", event => {
  if (!header.contains(event.target)) setMenu(false);
});
window.matchMedia("(max-width: 980px)").addEventListener("change", () => setMenu(false));

function markCurrent() {
  header.classList.toggle("scrolled", window.scrollY > 8);
  const marker = header.offsetHeight + window.innerHeight * 0.18;
  let active = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= marker) active = section;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    active = sections[sections.length - 1];
  }
  for (const link of navLinks) {
    if (link.hash === "#" + active.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", markCurrent, { passive: true });
window.addEventListener("resize", markCurrent);
markCurrent();

const form = document.querySelector("form");
const fields = form.elements;
const feedback = form.querySelector("output");
const copy = form.querySelector(".copy");
copy.hidden = false;
document.querySelectorAll("[data-topic]").forEach(link => {
  link.addEventListener("click", () => {
    fields.sujet.value = link.dataset.topic;
    feedback.textContent = "";
  });
});

function compose() {
  return fields.message.value.trim() + "\n\n" + fields.prenom.value.trim() + "\n" + fields.email.value.trim();
}

form.addEventListener("input", () => {
  fields.message.setCustomValidity("");
  feedback.textContent = "";
});
function validMessage() {
  fields.message.setCustomValidity(fields.message.value.trim() ? "" : "Écrivez votre message.");
  return form.reportValidity();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!validMessage()) return;
  const subject = encodeURIComponent(fields.sujet.value);
  const body = encodeURIComponent(compose());
  feedback.textContent = "Si votre messagerie ne s’ouvre pas, copiez le message et envoyez-le à l’adresse indiquée.";
  window.location.href = form.action + "?subject=" + subject + "&body=" + body;
});

copy.addEventListener("click", async () => {
  if (!validMessage()) return;
  const text = fields.sujet.value + "\n\n" + compose();
  try {
    await navigator.clipboard.writeText(text);
    feedback.textContent = "Message copié. Collez-le dans votre messagerie pour l’envoyer.";
  } catch {
    const draft = document.createElement("textarea");
    draft.readOnly = true;
    draft.setAttribute("aria-label", "Message à copier");
    draft.value = text;
    feedback.replaceChildren("Copiez ce texte dans votre messagerie.", draft);
    draft.select();
  }
});
