// Declaramos los unicos horarios dispobibles 
const DIAS_SEMANA = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
const HORAS_DISPONIBLES = [9, 10, 11, 14, 15, 16];

//Variables principales
let reservas = [];        // Lista de reservas
let usuario = null;       // Usuario registrado: { nombre, apellido }

// ====== FUNCIONES ======

// Registrar usuario
function registrarUsuario() {
  let nombre = "";
  let apellido = "";

  // Pedir nombre
  do {
    nombre = prompt("Por Favor Ingresa tu nombre:");
    if (!nombre) alert("Debes ingresar un nombre válido.");
  } while (!nombre);  //usamos este ciclo para recibir correctamente un nombre

  // Pedir apellido
  do {
    apellido = prompt("Ingresa tu apellido:");
    if (!apellido) alert("Debes ingresar un apellido válido.");
  } while (!apellido);  // usamos este ciclo para repetir hasta recibir correctamente el apellido como el nombre.

  usuario = { nombre: nombre.trim(), apellido: apellido.trim() }; // se lo asignamso a la variable global que ya llamamos arriba

  alert("Bienvenido " + usuario.nombre + " " + usuario.apellido + "!");
  console.log("Usuario registrado:", usuario);
}

// Crear reserva
function crearReserva() {
  if (!usuario) {
    alert("Debes registrarte primero.");
    return;
  }   //validamos que el usuario exista por seguridad

  // Pedir día (1..DIAS_SEMANA.length)
  let dia = parseInt(  //paseInt para convertir a numero y obtener el dia de la reserva 
    prompt("Elige un día:\n1=Lunes\n2=Martes\n3=Miércoles\n4=Jueves\n5=Viernes"),
    10, // en base a 10 para asegurar que devuelva decimal
  );
  // Si el usuario escribe algo que no se puede convertir a número, parseInt devuelve NaN.
  while (isNaN(dia) || dia < 1 || dia > DIAS_SEMANA.length) { // repetimos mientras una de estas condiciones sea true y usamos el length para medir la longitud del array
    alert("Debes ingresar un número entre 1 y " + DIAS_SEMANA.length + ".");
    dia = parseInt(
      prompt("Elige un día:\n1=Lunes\n2=Martes\n3=Miércoles\n4=Jueves\n5=Viernes"),
      10
    );
  }

  // Pedir hora 
  let hora = parseInt(
    prompt("Elige una hora disponible: " + HORAS_DISPONIBLES.join(", ")), // agregamos espacio con coma para una vista visual mas amigable
    10 //igualmente que arriba para numero entero
  );
  while (!HORAS_DISPONIBLES.includes(hora)) { // validamos si lo que escribio el usuario esta en el array por que si no esta repetimos el alert siguente
    alert("Hora inválida. Debe ser: " + HORAS_DISPONIBLES.join(", "));
    hora = parseInt(
      prompt("Elige una hora disponible: " + HORAS_DISPONIBLES.join(", ")),
      10
    );
  }

  //  evitar doble reserva en el mismo día/hora
  let ocupada = reservas.some(r => r.dia === dia && r.hora === hora); // usaremos some apra validar dia y hora, se las pasamos como parametros
  if (ocupada) {
    alert("❌ Ya existe una reserva el " + DIAS_SEMANA[dia - 1] + " a las " + hora + ":00."); // le colocamos el -1 para que coincida con el indice que ya que empiza con cero el array  pero el usuario no sabe eso
    console.log("Intento de reserva duplicada:", { dia, hora });
    return;
  }

  // Guardar reserva creando un nuevo objeto
  let nuevaReserva = {
    nombre: usuario.nombre,
    apellido: usuario.apellido,
    dia: dia,   
    hora: hora    
  };
  reservas.push(nuevaReserva); //metemos este  neuvo elemento al final del array de reservas

  alert(`✅ Reserva creada para ${usuario.nombre} ${usuario.apellido} el ${DIAS_SEMANA[dia - 1]} a las ${hora}:00 hs.`);

// mostramos en la consola
  console.log("Reserva creada:", nuevaReserva);
  console.log("Lista completa de reservas:", reservas);
}

// Ver reservas
function verReservas() {
  if (reservas.length === 0) {
    alert("No hay reservas registradas.");
    console.log("No hay reservas.");
    return;
  }  //mensaje directo si no hay nada

  let listado = " RESERVAS \n";  //recorremos todas las reservas registradas
  for (let i = 0; i < reservas.length; i++) {
    let r = reservas[i];
    listado +=
      (i + 1) + ". " + r.nombre + " " + r.apellido +
      " — " + DIAS_SEMANA[r.dia - 1] +
      " " + r.hora + ":00 hs.\n";
  } // le damos un fomato bonito para mostrar con saltos de linea sy espacios

  alert(listado);
  console.log("Listado de reservas:", reservas);
}

// Menú principal donde ejecutaremos todo lo anterior
function mostrarMenu() {
  let opcion = "";
  do {
    opcion = prompt(
      "¿Qué deseas hacer?\n" +
      "1) Crear reserva\n" +
      "2) Ver reservas\n" +
      "3) Salir"
    );

    if (opcion === "1") {
      crearReserva();
    } else if (opcion === "2") {
      verReservas();
    } else if (opcion !== "3") {
      alert("Opción no válida. Intenta de nuevo.");
    }
  } while (opcion !== "3");

  alert("Gracias por usar el simulador de reservas. ¡Adiós! y vuelve pronto");
  console.log("Programa finalizado.");
}

// ====== PROGRAMA PRINCIPAL ======
registrarUsuario();
mostrarMenu();
