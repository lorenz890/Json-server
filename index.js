const API = "http://localhost:3000/alumnos"; // se define la url como un valor unico ,
                                     //  si la url cambia solo hay que cambiar una cosa
// ─── LEER 
async function obtenerAlumnos() {
  const res = await fetch(API);     //get a /alumnos 
  const alumnos = await res.json(); //convierte respuesta a array 
  mostrarAlumnos(alumnos);          //Llama a la funcion que dibuja la tabla 
}
//Aqui si todo funciono bien te devuelve la lista de alumnos completa 
function mostrarAlumnos(alumnos) {
  const contenedor = document.getElementById("lista-alumnos");
  if (alumnos.length === 0) {
    contenedor.innerHTML = "<p>No hay alumnos cargados.</p>";
    return;
  }
  contenedor.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Nombre</th><th>Apellido</th><th>Edad</th>
          <th>Email</th><th>Comisión</th><th>Activo</th><th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        ${alumnos.map(a => `
          <tr>
            <td>${a.nombre}</td>
            <td>${a.apellido}</td>
            <td>${a.edad}</td>
            <td>${a.email}</td>
            <td>${a.comision}</td>
            <td>${a.activo ? "✅" : "❌"}</td>
            <td>
              <button class="btn-editar" onclick="cargarEdicion('${a.id}') >✏️ Editar</button>
              <button class="btn-eliminar" onclick="eliminarAlumno('${a.id}')">🗑️ Eliminar</button>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

// ─── GUARDAR (crear o editar) 
async function guardarAlumno() { // El async es un tipo de funcion ????
  const id = document.getElementById("alumno-id").value;
  const nombre = document.getElementById("nombre").value.trim();
  const apellido = document.getElementById("apellido").value.trim();
  const edad = document.getElementById("edad").value;
  const email = document.getElementById("email").value.trim();
  const comision = document.getElementById("comision").value.trim();
  const activo = document.getElementById("activo").checked;

  if (!nombre || !apellido || !email) {
    mostrarMensaje(" Nombre, apellido y email son obligatorios.", "error");
    return;
  }

  const alumno = { nombre, apellido, edad: Number(edad), email, comision, activo };

  if (id) {
    // PUT — editar existente
    await fetch(`${API}/${id}`, { // El  PUT remplaza un registro existente , necesita su id y todos los datos del body
      method: "PUT", // Si hay id -> es una edicion  -> usamos PUT 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(alumno)
    });
    mostrarMensaje(" Alumno actualizado correctamente.", "ok");
  } else {
    // POST — crear nuevo con id numérico manual
    //si no hay id -> es un alta -> usamos POST .
    //Primeros calculamos el id maximo para asignarlo manualmente 
    const resLista = await fetch(API);
    const lista = await resLista.json();
    const maxId = lista.length > 0 ? Math.max(...lista.map(a => Number(a.id))) : 0;
    alumno.id = maxId + 1;

    await fetch(API, {
      method: "POST", //El POST  Crea un registro nuevo , hay que indicar sus metodos .
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(alumno)
    });
    mostrarMensaje(" Alumno agregado correctamente.", "ok");
  }

  limpiarFormulario();
  obtenerAlumnos();
}

// ─── EDITAR 
async function cargarEdicion(id) {
  const res = await fetch(`${API}/${id}`);
  const a = await res.json();

  document.getElementById("alumno-id").value = a.id;
  document.getElementById("nombre").value = a.nombre;
  document.getElementById("apellido").value = a.apellido;
  document.getElementById("edad").value = a.edad;
  document.getElementById("email").value = a.email;
  document.getElementById("comision").value = a.comision;
  document.getElementById("activo").checked = a.activo;
  document.getElementById("titulo-form").textContent = " Editar Alumno";
  window.scrollTo(0, 0);
}

// ─── ELIMINAR 
async function eliminarAlumno(id) {
  if (!confirm("¿Estás seguro de que querés eliminar este alumno?")) return;
  await fetch(`${API}/${id}`, { method: "DELETE" });
  mostrarMensaje("🗑️ Alumno eliminado.", "ok");
  obtenerAlumnos();
}

// UTILIDADES 
function limpiarFormulario() {
  ["alumno-id","nombre","apellido","edad","email","comision"].forEach(id => {
    document.getElementById(id).value = "";
  });
  document.getElementById("activo").checked = true;
  document.getElementById("titulo-form").textContent = "Agregar Alumno";
}

function mostrarMensaje(texto, tipo) {
  const msg = document.getElementById("mensaje");
  msg.textContent = texto;
  msg.className = tipo;
  setTimeout(() => msg.textContent = "", 3000);
}

// ─── INICIO 
obtenerAlumnos();