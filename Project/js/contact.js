const contactForm = document.getElementById("contactForm");
const nameField = document.getElementById("nameField");
const emailField = document.getElementById("emailField");
const messageField = document.getElementById("messageField");
const formSuccess = document.getElementById("formSuccess");

function validateName() {
  const group = nameField.closest(".form-group");
  const error = document.getElementById("nameError");

  if (nameField.value.trim().length < 2) {
    group.classList.add("invalid");
    error.textContent = "Please enter your full name.";
    return false;
  }

  group.classList.remove("invalid");
  return true;
}

function validateEmail() {
  const group = emailField.closest(".form-group");
  const error = document.getElementById("emailError");
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!pattern.test(emailField.value.trim())) {
    group.classList.add("invalid");
    error.textContent = "Please enter a valid email address.";
    return false;
  }

  group.classList.remove("invalid");
  return true;
}

function validateMessage() {
  const group = messageField.closest(".form-group");
  const error = document.getElementById("messageError");

  if (messageField.value.trim().length < 10) {
    group.classList.add("invalid");
    error.textContent = "Message should be at least 10 characters.";
    return false;
  }

  group.classList.remove("invalid");
  return true;
}

nameField.addEventListener("input", validateName);
emailField.addEventListener("input", validateEmail);
messageField.addEventListener("input", validateMessage);

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isMessageValid = validateMessage();

  if (isNameValid && isEmailValid && isMessageValid) {
    formSuccess.classList.add("show");
    contactForm.reset();

    setTimeout(() => {
      formSuccess.classList.remove("show");
    }, 4000);
  }
});