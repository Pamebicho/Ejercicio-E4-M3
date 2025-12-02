// Capturamos el formulario completo
const form = document.getElementById("formUsuario");

// Capturamos el contenedor donde mostraremos el resultado final
const resultado = document.getElementById("resultado");

// Escuchamos el evento "submit" del formulario
form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Capturamos los inputs del nombre y apellido
  const inputNombre = document.getElementById("nombre");
  const inputApellido = document.getElementById("apellido");

  // Obtenemos los valores escritos por el usuario (y eliminamos espacios extras)
  const nombre = inputNombre.value.trim();
  const apellido = inputApellido.value.trim();

  // VALIDACIÓN BÁSICA
  // Si alguno de los campos está vacío, marcamos los errores visualmente
  if (!nombre || !apellido) {
    // Si el nombre está vacío → se marca como inválido
    if (!nombre) {
      inputNombre.classList.add("is-invalid");
    } else {
      inputNombre.classList.remove("is-invalid");
    }

    // Si el apellido está vacío → se marca como inválido
    if (!apellido) {
      inputApellido.classList.add("is-invalid");
    } else {
      inputApellido.classList.remove("is-invalid");
    }

    // Ocultamos el resultado si está visible
    resultado.classList.add("d-none");

    // Salimos de la función, no seguimos procesando
    return;
  }

  // Si ambos campos tienen texto, limpiamos errores visuales
  inputNombre.classList.remove("is-invalid");
  inputApellido.classList.remove("is-invalid");

  // PROCESAMIENTO DE NOMBRE Y APELLIDO
  // Tomamos la primera letra del nombre y la convertimos a minúscula
  const inicialNombre = nombre.slice(0, 1).toLowerCase();

  // Tomamos las primeras 3 letras del apellido en minúscula
  const tresLetrasApellido = apellido.slice(0, 3).toLowerCase();

  // GENERAR NÚMERO ALEATORIO ENTRE 10 Y 99
  const numeroAleatorio = Math.floor(Math.random() * 90) + 10;

  // ARMAMOS EL NOMBRE DE USUARIO FINAL
  const nombreUsuario = inicialNombre + tresLetrasApellido + numeroAleatorio;

  // MOSTRAMOS EL RESULTADO EN LA PÁGINA
  resultado.textContent = "Tu nuevo nombre de usuario es: " + nombreUsuario;

  // Quitamos la clase que lo oculta
  resultado.classList.remove("d-none");

  // También lo mostramos en la consola del navegador
  console.log("Tu nuevo nombre de usuario es:", nombreUsuario);
});
