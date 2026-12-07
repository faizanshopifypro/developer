"use strict";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const navigationLinks = navigation.querySelectorAll("a");
const photoDialog = document.querySelector(".photo-dialog");
const dialogImage = photoDialog.querySelector("img");
const dialogCloseButton = photoDialog.querySelector(".dialog-close");
const inquiryForm = document.querySelector("#inquiry-form");
const formNote = document.querySelector("#form-note");

// Keep the mobile menu accessible and close it after a visitor chooses a page section.
menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isOpen);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  });
});

// Fade content in as it enters the viewport. Show everything if this feature is unsupported.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Open portfolio images in a native dialog with built-in Escape-key support.
document.querySelectorAll(".gallery-item").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    dialogImage.src = button.dataset.full;
    dialogImage.alt = image.alt;
    photoDialog.showModal();
    document.body.classList.add("dialog-open");
  });
});

function closePhotoDialog() {
  photoDialog.close();
  document.body.classList.remove("dialog-open");
}

dialogCloseButton.addEventListener("click", closePhotoDialog);
photoDialog.addEventListener("click", (event) => {
  if (event.target === photoDialog) closePhotoDialog();
});
photoDialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));

// Build a ready-to-send email. This static page does not store or submit visitor details to a server.
inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!inquiryForm.reportValidity()) return;

  const details = new FormData(inquiryForm);
  const subject = `Aruba ${details.get("session")} inquiry — ${details.get("name")}`;
  const body = [
    `Name: ${details.get("name")}`,
    `Email: ${details.get("email")}`,
    `Session: ${details.get("session")}`,
    "",
    "A little about my plans:",
    details.get("message") || "(No additional details yet.)",
  ].join("\n");
  const emailUrl = `mailto:rikandre.media@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  formNote.textContent = "Your email app should open with the inquiry ready. Review it and press Send to contact Rikandre Media.";
  window.location.href = emailUrl;
});

document.querySelector("#year").textContent = new Date().getFullYear();
