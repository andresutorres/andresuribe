function buscarProducto() {
    const busqueda = document.querySelector('input[type="text"]').value.toLowerCase();
    if (busqueda === "perfume" || busqueda === "perfumes") {
      window.location.href = "lociones.jpg";
    } else if (busqueda === "ropa" || busqueda === "vestidos")
      {window.location.href = "ropa mujer.jpg";
    }
      else if (busqueda === "mujer" || busqueda === "ropa")
      {window.location.href = "ropa mujer.jpg";
    } else if (busqueda === "bisuteria" || busqueda === "joyeria") {
      window.location.href = "bisuteria mujer.jpg";
    } else {
      window.location.href = "catalogopdf.pdf";
    }
  }

  const formulario = document.querySelector('form');
  formulario.addEventListener('submit', function(event) {
    event.preventDefault();
    buscarProducto();
  });