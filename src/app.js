import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  function generadordeexcusas(){
    const sujeto = ["Mi primo" , "Kylian Mbappé" , "Tom Cruise" , "Ceballos"]
    const accion = ["se comió" , "se dejó" , "siguió" , "le pidió"]
    const objeto = ["un trozo de goma" , "un cargador" , "una pelota" , "un silbato"]
    const lugar = ["en mi casa" , "en la biblioteca" , "en la Casa Blanca" , "en la cama de mi compañero de piso"]

    let suj = Math.floor(Math.random() * sujeto.length);
    let acc = Math.floor(Math.random() * accion.length);
    let obj = Math.floor(Math.random() * objeto.length);
    let lug = Math.floor(Math.random() * lugar.length);

    let excusa = `${sujeto[suj]} ${accion[acc]} ${objeto[obj]} ${lugar[lug]}`;

    console.log(excusa);
  }

  generadordeexcusas();

};
