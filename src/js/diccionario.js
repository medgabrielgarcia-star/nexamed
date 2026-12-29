async function cargarTerminos(){
  try{
    const respuesta = await fetch("src/datos/terminos.json");

    if(!respuesta.ok){
    throw new Error("No se pudieron cargar los términos médicos.")
  }

  const terminos = await respuesta.json();

  return terminos;
  } catch(error){
    console.error("Error", error)
  }
}

function seleccionarAleatorios(terminos, cantidad){
    const copia = [...terminos];
    for(let i = copia.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i+1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia.slice(0, cantidad)
}

function mostrarTerminos(terminos) {
  const contenedor = document.getElementById("lista__terminos");

  contenedor.textContent = "";

  const seleccion = seleccionarAleatorios(terminos, 6);

  seleccion.forEach((termino) => {
    const elemento = document.createElement("article");

    elemento.classList.add("tarjeta__termino");

    elemento.innerHTML = `
      <h3>${termino.termino}</h3>
      <p>${termino.definicion}</p>
      <span>${termino.categoria}</span>
    `;

    contenedor.appendChild(elemento);
  });
}


let terminosMedicos = [];

cargarTerminos().then((terminos)=> {
  terminosMedicos = terminos;
  mostrarTerminos(terminosMedicos);
})