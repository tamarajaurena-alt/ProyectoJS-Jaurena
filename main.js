
alert("Bienvenida/o al Avellaneda Online");
console.log();


// ARRAYS
let productos = ["Remera", "Calza", "Buzo"];
let precios = [8000, 15000, 22000];

console.log("Productos disponibles:", productos);
console.log("Precios:", precios);

// Variables del carrito
let carritoNombres = [];
let carritoCantidades = [];
let carritoSubtotales = [];

let seguir = true;

while (seguir) {
  // Menú con FOR
  let menu = "Elegí un producto:\n";
  for (let i = 0; i < productos.length; i++) {
    menu += (i + 1) + " - " + productos[i] + " ($" + precios[i] + ")\n";
  }
  menu += "0 - Salir";

  let opcion = prompt(menu);
  console.log("Opción ingresada:", opcion);

  if (opcion === null || opcion === "") {
    alert("No ingresaste ninguna opción");
    console.log("El usuario no ingresó opción");
    continue;
  }

  // SWITCH
  let indexProducto = -1;

  switch (opcion) {
    case "1":
      indexProducto = 0;
      break;
    case "2":
      indexProducto = 1;
      break;
    case "3":
      indexProducto = 2;
      break;
    case "0":
      seguir = false;
      console.log("El usuario eligió salir");
      break;
    default:
      alert("Opción inválida");
      console.log("Opción inválida ingresada");
      indexProducto = -1;
      break;
  }

  if (!seguir) break;
  if (indexProducto === -1) continue;

  console.log("Producto seleccionado:", productos[indexProducto]);

  // Cantidad
  let cantidad = Number(
    prompt("Cuántas unidades de " + productos[indexProducto] + " querés?")
  );

  while (isNaN(cantidad) || cantidad <= 0) {
    console.log("Cantidad inválida:", cantidad);
    cantidad = Number(
      prompt("Cantidad inválida. Ingresá un número mayor a 0:")
    );
  }

  console.log("Cantidad válida ingresada:", cantidad);

  // Subtotal
  let subtotal = precios[indexProducto] * cantidad;
  console.log("Subtotal calculado:", subtotal);

  // Guardar en arrays
  carritoNombres.push(productos[indexProducto]);
  carritoCantidades.push(cantidad);
  carritoSubtotales.push(subtotal);

  console.log("Carrito nombres:", carritoNombres);
  console.log("Carrito cantidades:", carritoCantidades);
  console.log("Carrito subtotales:", carritoSubtotales);

  alert(
    "Agregaste " +
      productos[indexProducto] +
      " x" +
      cantidad +
      "\nSubtotal: $" +
      subtotal
  );

  // CONFIRM
  seguir = confirm("Querés agregar otro producto?");
  console.log("El usuario desea continuar?", seguir);
}

// Resumen final
if (carritoNombres.length === 0) {
  alert("No se realizó ninguna compra");
  console.log("El usuario no compró productos");
} else {
  let resumen = "🧾 Resumen de compra:\n";
  let total = 0;

  for (let i = 0; i < carritoNombres.length; i++) {
    resumen +=
      carritoNombres[i] +
      " x" +
      carritoCantidades[i] +
      " = $" +
      carritoSubtotales[i] +
      "\n";

    console.log(
      "Producto:",
      carritoNombres[i],
      "| Cantidad:",
      carritoCantidades[i],
      "| Subtotal:",
      carritoSubtotales[i]
    );

    total += carritoSubtotales[i];
  }

  resumen += "\nTotal a pagar: $" + total;

  console.log("Total final:", total);
  console.log("finalizado correctamente");

  alert(resumen);
}
