const productos = [
    {
      nombre: "Essentials Hoodie''",
      descripcion:" Negro, mezcla de algodón, logo estampado en la parte posterior, cuello redondo, hombros caídos y manga larga.Composición Algodón 80%, Poliéster 20% Instrucciones de lavado Lavar a mano",
      precio: "$4,907",
      imagen: "https://cdn-images.farfetch-contents.com/18/65/99/25/18659925_40518678_1000.jpg"
    },
    {
      nombre: "Anti Social Social Club sudadera con capucha Plain Sight''",
      descripcion: "Logo estampado en el pecho, logo estampado en la parte posterior, capucha con cordones, bolsillo en la parte delantera, manga larga y dobladillo recto. Material: algodón. Composición Algodón 100%",
      precio: "$2,210",
      imagen: "https://cdn-images.farfetch-contents.com/17/39/09/77/17390977_52136945_1000.jpg"
    },
    {
      nombre: "AllSaints sudadera Underground''",
      descripcion: " Características negro algodón tejido cuello redondo hombros caídos mangas largas puños de canalé logo estampado en el pecho logo estampado en la parte posterior dobladillo de canalé Composición Algodón 100%",
      precio: "$3,694",
      imagen: "https://cdn-images.farfetch-contents.com/24/93/98/02/24939802_55194003_1000.jpg"
    },
    {
      nombre: "Dolce & Gabbana suéter con logo y cuello redondo''",
      descripcion: "Hecho en Italia Características negro logo estampado cuello redondo de canalé manga larga puños de canalé dobladillo de canalé Composición Algodón 100%",
      precio: "$12,211",
      imagen: "https://cdn-images.farfetch-contents.com/31/03/41/75/31034175_60023000_1000.jpg"
    }
  ];
  
  const catalogo = document.getElementById("catalogo");
  
  productos.forEach(producto => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta");
  
    tarjeta.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <h2>${producto.nombre}</h2>
      <p>${producto.descripcion}</p>
      <p class="precio">${producto.precio}</p>
      <button class="boton">Comprar</button>
    `;
  
    catalogo.appendChild(tarjeta);
  });