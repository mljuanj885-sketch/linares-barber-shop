const botones = document.querySelectorAll('.boton-tab');
const secciones = document.querySelectorAll('.seccion');

botones.forEach(function (boton) {
  boton.addEventListener('click', function () {
    const id = boton.getAttribute('data-seccion');

    botones.forEach(function (b) {
      b.classList.remove('activo');
    });
    secciones.forEach(function (s) {
      s.classList.remove('activa');
    });

    boton.classList.add('activo');
    document.getElementById(id).classList.add('activa');
  });
});

function pedirProducto(nombre) {
  document.getElementById('aviso-producto').textContent =
    'Apartaste: ' + nombre;
}

let citas = JSON.parse(localStorage.getItem('citasLinares')) || [];
const listaCitas = document.getElementById('lista-citas');
const formCita = document.getElementById('form-cita');

function mostrarCitas() {
  listaCitas.innerHTML = '';

  if (citas.length === 0) {
    listaCitas.innerHTML = '<li>Todavía no hay citas apartadas.</li>';
    return;
  }

  citas.forEach(function (cita, index) {
    const li = document.createElement('li');
    li.className = 'item-cita';

    const texto = document.createElement('span');
    texto.textContent =
      cita.nombre + ' (' + cita.telefono + ') - ' + cita.servicio +
      ' | ' + cita.fecha + ' a las ' + cita.hora;

    const btn = document.createElement('button');
    btn.className = 'btn-borrar';
    btn.textContent = 'Cancelar';
    btn.onclick = function () {
      citas.splice(index, 1);
      localStorage.setItem('citasLinares', JSON.stringify(citas));
      mostrarCitas();
    };

    li.appendChild(texto);
    li.appendChild(btn);
    listaCitas.appendChild(li);
  });
}

formCita.addEventListener('submit', function (e) {
  e.preventDefault();

  const nuevaCita = {
    nombre: document.getElementById('nombre').value.trim(),
    telefono: document.getElementById('telefono').value.trim(),
    servicio: document.getElementById('servicio').value,
    fecha: document.getElementById('fecha').value,
    hora: document.getElementById('hora').value
  };

  citas.push(nuevaCita);
  localStorage.setItem('citasLinares', JSON.stringify(citas));
  formCita.reset();
  mostrarCitas();
});

mostrarCitas();