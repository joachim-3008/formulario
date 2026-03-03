
const signupButton = document.getElementById("signup");
let form = document.getElementById("form");
const mujer = document.getElementById('opcion1');
const hombre = document.getElementById('opcion2');

const signUp = () => {
    console.log(form.elements)
     for (let i = 0; i < form.elements.length; i++) {
    let element = form.elements[i];


    (element.name && element.value) ? console.log(element.name + ": " + element.value) : null;
  }
  (mujer.checked) ? console.log("Eres mujer"): console.log("Eres hombre");
  const selecciones = document.querySelectorAll('input[name="hobbi"]:checked');
  const valores = [...selecciones].map(p => p.value);
  console.log('te gusta', valores);
};


signupButton.addEventListener('click', signUp)

