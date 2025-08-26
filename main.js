
"use strict";

const form = document.getElementById("signup-form");
const emailInput = form.querySelector("[name=email]");
const emailError = form.querySelector("span.error");
const dialog = document.getElementById("signup-dialog");
const dialogEmail = dialog.querySelector("strong");
const emailRegExp = /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d-]+(?:\.[a-z\d-]+)*$/i;

const emailValidity = (email, regEx) => {
  return email !== 0 && regEx.test(email);
};

const checkEmailValidity = (email) => {
  return emailValidity(email, emailRegExp);
};

const setErrorState = (isValid) => {
  if (isValid) {
    console.log("valid");
    emailError.textContent = "";
    emailInput.classList.remove("invalid");
  } else {
    console.log("invalid");
    emailError.textContent = "Valid email required";
    emailInput.classList.add("invalid");
  }
};

const showDialog = () => {
  dialogEmail.textContent = emailInput.value.trim();
  emailError.textContent = "";
  emailInput.value = "";
  dialog.showModal();
};

emailInput.addEventListener("input", () => {
  const email = emailInput.value.trim();
  const validity = checkEmailValidity(email);
  setErrorState(validity);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();
  const validity = checkEmailValidity(email);
  setErrorState(validity);
  if (validity) {
    showDialog();
  }
});
