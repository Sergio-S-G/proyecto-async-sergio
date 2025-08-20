// Con este metodo captamos el evento de submit del formulario "formularioalumnos" y evitamos que refresque la pagina.
// En sustitucion mandamos un mensaje de verificacion.
document.getElementById("formularioalumnos").addEventListener("submit", function(event){
  event.preventDefault();
    alert("Formulario enviado.");
});

class alumno {
    constructor(nombre, edad){
        this.nombre = nombre;
        this.edad = edad;
    }

    saludar(){
        alert("Hola, soy "+this.nombre+" y tengo "+this.edad+" años");
    }
}
var alumno1;
function crearalumno(nombre, edad){
    alumno1 = new alumno(nombre, edad);
}
