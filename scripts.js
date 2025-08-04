// Generar días del 1 al 31
const daySelect = document.getElementById("day");
for (let i = 1; i <= 31; i++) {
  const option = document.createElement("option");
  option.value = i;
  option.textContent = i;
  daySelect.appendChild(option);
}

// Generar años desde el año 1900 hasta el año actual
const yearSelect = document.getElementById("year");
const currentYear = new Date().getFullYear();
for (let y = currentYear; y >= 1900; y--) {
  const option = document.createElement("option");
  option.value = y;
  option.textContent = y;
  yearSelect.appendChild(option);
}

// Validación del formulario de registro
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Evita el envío si hay errores

  // Captura de campos
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const emailConfirm = document.getElementById("emailConfirm").value.trim();
  const password = document.getElementById("password").value.trim();
  const genderFemale = document.getElementById("female").checked;
  const genderMale = document.getElementById("male").checked;

  let errors = [];

  // Validaciones básicas
  if (firstName === "") errors.push("Primer nombre es requerido.");
  if (lastName === "") errors.push("Apellido es requerido.");
  if (!validateEmail(email))
    errors.push("Formato de correo electrónico inválido.");
  if (email !== emailConfirm)
    errors.push("Los correos electrónicos no coinciden.");
  if (password.length < 6)
    errors.push("La contraseña debe tener al menos 6 caracteres.");
  if (!genderFemale && !genderMale)
    errors.push("Por favor, selecciona un género.");

  if (errors.length > 0) {
    alert("Por favor, corrige los siguientes errores:\n\n" + errors.join("\n"));
  } else {
    alert("¡Formulario enviado con éxito!");
  }
});

// Función para validar correo electrónico
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
