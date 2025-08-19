var numeroa = 0;
var numerob = 0;
function suma2(){
    let a = Math.round(Math.random()*10);
    let b = Math.round(Math.random()*10);
    numeroa = a;
    escribenumeroramdom("numerosget", a);
    numerob = b;
    escribenumeroramdom("numerospost", b);
    alert("Los numeros "+a+" y "+b+" suman: "+ (a+b));
};
function escribenumero(ubicacion){
    document.getElementById(ubicacion).value = (numeroa+numerob);
};
function escribenumeroramdom(ubicacion, numero){
    document.getElementById(ubicacion).value = numero;
};