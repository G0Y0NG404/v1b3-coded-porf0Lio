const typedRole = document.getElementById("typedRole");
const currentYear = document.getElementById("currentYear");
const copyEmailButton = document.getElementById("copyEmailButton");
const copyFeedback = document.getElementById("copyFeedback");
const revealItems = document.querySelectorAll(".reveal");

const roles = [
  "Security Analyst",
  "SOC Specialist",
  "Cloud Security Engineer",
  "Cyber Defense Consultant"
];

let roleIndex = 0;

function rotateRole() {
  if (!typedRole) {
    return;
  }

  typedRole.textContent = roles[roleIndex];
  roleIndex = (roleIndex + 1) % roles.length;
}

function setupRevealObserver() {
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.16
  });

  revealItems.forEach((item) => observer.observe(item));
}

async function copyEmail() {
  const email = copyEmailButton?.dataset.email;

  if (!email) {
    return;
  }

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(email);
    } else {
      const helperInput = document.createElement("input");
      helperInput.value = email;
      document.body.appendChild(helperInput);
      helperInput.select();
      document.execCommand("copy");
      helperInput.remove();
    }

    copyFeedback.textContent = "Email copied.";
    copyFeedback.classList.add("is-visible");
  } catch (error) {
    copyFeedback.textContent = "Copy failed. Please copy it manually.";
    copyFeedback.classList.add("is-visible");
  }

  window.setTimeout(() => {
    copyFeedback.classList.remove("is-visible");
  }, 1800);
}

rotateRole();
window.setInterval(rotateRole, 2200);
setupRevealObserver();

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (copyEmailButton) {
  copyEmailButton.addEventListener("click", copyEmail);
}
