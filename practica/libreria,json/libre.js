const API2 = "http://localhost:3000/libros" ;


async function obtenerLibros() {
    const res = await fetch(API2) ;
    const Libros = await res.json();
    mostrarLibros(Libros);    
}


function mostrarLibros(Libros) {
    const contenedor = document.getElementById("lista-libros") ;
    if (Libros.length === 0) {
       contenedor.innerHTML = "<p>No hay libros cargados aun. <p>";
       return;
    }
  contenedor.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Nombre</th><th>Genero</th><th>Edicion</th>
        </tr>
      </thead>
      <tbody>
        ${Libros.map(a => `
          <tr>
            <td>${a.nombre}</td>
            <td>${a.genero}</td>
            <td>${a.edicion}</td>
            <td>
              <button class="btn-editar" onclick="cargarEdicion('${a.id}')">✏️ Editar</button>
              <button class="btn-eliminar" onclick="eliminarLibro('${a.id}')">🗑️ Eliminar</button>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}


async function guardarLibro() {
    const id = document.getElementById("Libro-id").value;
    const nombre = document.getElementById("nombre").value;
    const edicion = document.getElementById("edicion").value;
    const genero = document.getElementById("genero").values;
if (!nombre || !genero ) {
mostrarLibros(" Nombre , apellido")

}



}


















function mostrarMensaje(texto, tipo) {
  const msg = document.getElementById("mensaje");
  msg.textContent = texto;
  msg.className = tipo;
  setTimeout(() => msg.textContent = "", 3000);
}







