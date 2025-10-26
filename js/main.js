// Función para renderizar propiedades
function renderizarPropiedades(lista, contenedor, limite = null) {
  const div = document.getElementById(contenedor);
  div.innerHTML = ""; // Limpiar contenido

  const propiedades = limite ? lista.slice(0, limite) : lista;

  for (const propiedad of propiedades) {
    div.innerHTML += `
      <div class="card">
        <img src="${propiedad.src}" alt="${propiedad.nombre}" />
        <h3>${propiedad.nombre}</h3>
        <p>${propiedad.descripcion}</p>
        <p><strong>Ubicación:</strong> ${propiedad.ubicacion}</p>
        <p><strong>Habitaciones:</strong> ${propiedad.habitaciones}</p>
        <p><strong>Precio:</strong> $${propiedad.costo.toLocaleString()}</p>
        <p class="${propiedad.smoke ? 'permitido' : 'prohibido'}">
          <i class="fa-solid ${propiedad.smoke ? 'fa-smoking' : 'fa-ban'}"></i> 
          ${propiedad.smoke ? 'Permitido fumar' : 'No se permite fumar'}
        </p>
        <p class="${propiedad.pets ? 'permitido' : 'prohibido'}">
          <i class="fa-solid ${propiedad.pets ? 'fa-paw' : 'fa-ban'}"></i>
          ${propiedad.pets ? 'Mascotas permitidas' : 'No se permiten mascotas'}
        </p>
      </div>
    `;
  }
}

// Renderizar en index.html (máx. 3)
if (document.getElementById("venta-container")) {
  renderizarPropiedades(propiedades_venta, "venta-container", 3);
}

if (document.getElementById("alquiler-container")) {
  renderizarPropiedades(propiedades_alquiler, "alquiler-container", 3);
}

// Renderizar todas en páginas específicas
if (document.getElementById("todas-venta")) {
  renderizarPropiedades(propiedades_venta, "todas-venta");
}

if (document.getElementById("todas-alquiler")) {
  renderizarPropiedades(propiedades_alquiler, "todas-alquiler");
}
