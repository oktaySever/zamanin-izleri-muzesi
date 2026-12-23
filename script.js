const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  });
});

const dialog = document.querySelector("#info-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogLabel = document.querySelector("#dialog-label");
const dialogContent = document.querySelector("#dialog-content");

document.querySelectorAll("[data-detail]").forEach((button) => {
  button.addEventListener("click", () => {
    dialogLabel.textContent = "Koleksiyon";
    dialogTitle.textContent = button.dataset.detail;
    dialogContent.textContent = "Bu alan kurgusal koleksiyonun tanımını, sergi metnini ve ziyaretçi deneyimini gösterecek şekilde düzenlenebilir.";
    dialog.showModal();
  });
});

document.querySelector("#event-details").addEventListener("click", () => {
  dialogLabel.textContent = "Etkinlik";
  dialogTitle.textContent = "Etkinlik Detayları";
  dialogContent.textContent = "Afişteki etkinlik tarihi, saati, konuşmacısı ve yer bilgileri burada gösterilecektir.";
  dialog.showModal();
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const registerButton = document.querySelector("#register-button");
const registrationDialog = document.querySelector("#registration-dialog");

registerButton.addEventListener("click", (event) => {
  event.preventDefault();
  registrationDialog.showModal();
});

document.querySelector(".registration-close").addEventListener("click", () => registrationDialog.close());
registrationDialog.addEventListener("click", (event) => {
  if (event.target === registrationDialog) registrationDialog.close();
});

document.querySelector("#registration-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());
  const registrations = JSON.parse(localStorage.getItem("museumRegistrations") || "[]");
  registrations.push({ ...data, registeredAt: new Date().toISOString() });
  localStorage.setItem("museumRegistrations", JSON.stringify(registrations));
  form.querySelector(".registration-status").textContent =
    "Kaydınız bu tarayıcıda başarıyla oluşturuldu.";
  form.reset();
});

const contactForm = document.querySelector("#contact-form");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = contactForm.querySelector(".form-status");
  status.textContent = "Bu örnek form gönderildi. Gerçek iletişim bağlantısı daha sonra eklenebilir.";
  contactForm.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();
