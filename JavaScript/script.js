function crearTarjeta(texto) {
  const tarjeta = document.createElement('div');
  tarjeta.className = 'tarjeta';
  tarjeta.draggable = true;
  tarjeta.textContent = texto;
  tarjeta.ondragstart = () => tarjeta.classList.add('arrastrando');
  tarjeta.ondragend = () => tarjeta.classList.remove('arrastrando');
  return tarjeta;
}

function prepararColumna(columna) {
  const tareas = columna.querySelector('.tareas');
  tareas.ondragover = e => { e.preventDefault(); columna.classList.add('arrastrar-encima'); };
  tareas.ondragleave = () => columna.classList.remove('arrastrar-encima');
  tareas.ondrop = e => {
    e.preventDefault();
    columna.classList.remove('arrastrar-encima');
    const tarjeta = document.querySelector('.tarjeta.arrastrando');
    if (tarjeta) tareas.appendChild(tarjeta);
  };
  columna.querySelector('.agregar-tarea').onclick = () => {
    const texto = prompt('Escribe la actividad:');
    if (texto) tareas.appendChild(crearTarjeta(texto));
  };
}

document.querySelectorAll('.columna').forEach(prepararColumna);

document.getElementById('agregar-columna').onclick = () => {
  const tablero = document.querySelector('.tablero');
  const columna = document.createElement('div');
  columna.className = 'columna';
  columna.innerHTML = `<h3>Otra columna</h3><div class="tareas"></div><button class="agregar-tarea">Añadir tarea</button>`;
  tablero.appendChild(columna);
  prepararColumna(columna);
};