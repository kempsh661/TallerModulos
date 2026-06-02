class Usuario {
    constructor(nombre, email, rol = "cliente") {
        this.nombre = nombre;
        this.email = email;
        this.rol = rol;
        this.activo = true;
    }

    saludo() {
        return `Hola, soy ${this.nombre} y mi rol es ${this.rol}`;
    }

    desactivar() {
        this.activo = false;
        return `${this.nombre} desactivado correctamente`;
    }

    resumen() {
        return `
Nombre: ${this.nombre}
Email: ${this.email}
Rol: ${this.rol}
Activo: ${this.activo ? "Si" : "No"}
`;
    }
}

class UsuarioVIP extends Usuario {
    constructor(nombre, email, membresia) {
        super(nombre, email, "cliente VIP");
        this.membresia = membresia;
    }

    saludo() {
        return `${super.saludo()}. Mi membresía es ${this.membresia}`;
    }

    beneficios() {
        return `La membresía ${this.membresia} tiene beneficios exclusivos`;
    }
}

module.exports = {
    Usuario,
    UsuarioVIP
};