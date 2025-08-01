 const elementos = document.querySelectorAll(".cambiable");

 function moverCarrusel(btn, direccion) {
  const contenedor = btn.closest('.imagenes-servicio');
  const carrusel = contenedor.querySelector('.carrusel');
  const imagenes = carrusel.querySelectorAll('img');

  const total = imagenes.length;

  if (!carrusel.dataset.index) {
    carrusel.dataset.index = 0;
  }

  let index = parseInt(carrusel.dataset.index);
  index += direccion;

  if (index < 0) index = total - 1;
  if (index >= total) index = 0;

  carrusel.dataset.index = index;
  carrusel.style.transform = `translateX(-${index * 100}%)`;
}
