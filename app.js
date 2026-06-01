const form = document.querySelector("form");

const fName = document.getElementById("firstname");
const lName = document.getElementById("lastname");
const email = document.getElementById("email");
const password = document.getElementById("password");

fInput = fName.querySelector("input");
lInput = lName.querySelector("input");
eInput = email.querySelector("input");
pInput = password.querySelector("input");

// submit

fInput.addEventListener("input", () => {
  if (fInput.value.length > 0) {
    fName.classList.remove("error");
  }
});

lInput.addEventListener("input", () => {
  if (lInput.value.length > 0) {
    lName.classList.remove("error");
  }
});
eInput.addEventListener("input", () => {
  if (eInput.value.length > 0) {
    email.classList.remove("error");
  }
});
pInput.addEventListener("input", () => {
  if (pInput.value.length > 0) {
    password.classList.remove("error");
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (fInput.value.length < 1) {
    fName.classList.add("error");
  }

  if (lInput.value.length < 1) {
    lName.classList.add("error");
  }
  if (eInput.value.length < 1) {
    email.classList.add("error");
  } else if (
    !eInput.value.includes("@") ||
    !eInput.value.includes(".") ||
    eInput.value.includes("@.") ||
    eInput.value.includes(".@") ||
    eInput.value.endsWith("@") ||
    eInput.value.endsWith(".") ||
    eInput.value.startsWith("@") ||
    eInput.value.startsWith(".")
  ) {
    email.classList.remove("error");
    email.classList.add("error2");
  }

  if (pInput.value.length < 1) {
    password.classList.add("error");
  } else if (pInput.value.length < 8) {
    password.classList.remove("error");
    password.classList.add("error2");
  }
  //   const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

  //   if(regex.match(eInput)){

  //   }
});
