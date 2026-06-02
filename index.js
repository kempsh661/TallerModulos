const { Usuario, UsuarioVIP } = require("./usuario");
const { Producto, ProductoDigital } = require("./producto");

// Usuarios
const usuario1 = new Usuario(
    "Juan",
    "juan@gmail.com"
);

const usuario2 = new Usuario(
    "Ana",
    "ana@gmail.com",
    "administrador"
);

const usuarioVIP = new UsuarioVIP(
    "Kem",
    "kem@gmail.com",
    "Gold"
);

// Productos físicos
const producto1 = new Producto(
    "Mouse",
    100,
    "Tecnología"
);

const producto2 = new Producto(
    "Silla",
    300,
    "Muebles"
);

// Productos digitales
const producto3 = new ProductoDigital(
    "Curso JavaScript",
    150,
    "Mensual"
);

const producto4 = new ProductoDigital(
    "Curso Laravel",
    250,
    "De por vida"
);

// Desactivar usuario
usuario1.desactivar();

// Descuento
console.log(
    "Precio con descuento:",
    producto1.aplicarDescuento(20)
);

// Tarjetas productos
console.log(producto1.tarjeta());
console.log(producto2.tarjeta());
console.log(producto3.tarjeta());
console.log(producto4.tarjeta());

// Resumen usuarios
console.log(usuario1.resumen());
console.log(usuario2.resumen());
console.log(usuarioVIP.resumen());

// VIP
console.log(usuarioVIP.saludo());
console.log(usuarioVIP.beneficios());