/*
Encargo #0: El Lienzo Estructural y el Catálogo Completo
Cliente: Portal Multiversal "Rick-Dex"
Contexto: El cliente necesita que, al cargar la página, el sistema consulte asíncronamente a la API para poblar nuestra memoria local y dibujar las tarjetas iniciales de los personajes de forma automática.
Estructura Base Requerida (HTML): (incorporado en el html guia10)

Reglas a implementar en el JavaScript:
1.	Declará una variable global mutable para almacenar la fuente de la verdad: let todosLosPersonajes = [];.
2.	Creá una función asíncrona init() que realice la petición fetch a la URL: https://rickandmortyapi.com/api/character.
3.	Traducí la respuesta a JSON. Almacená el array de personajes (dentro de datos.results) en tu variable global.
4.	Creá la función render(lista) que reciba un array, vacíe el grid (gridPersonajes.innerHTML = "") y use un bucle forEach para fabricar y añadir un elemento de tarjeta por cada personaje.
5.	Invocá a init() al final del script para disparar la ejecución automática al cargar la página.


*/

const localResults = [];
const datos2Generico = [];
const datos = [localResults, datos2Generico];

const campo2Generico = [];
const campo3Generico = [];

const todosLosPersonajes = [datos[localResults, datos2Generico], campo2Generico, campo3Generico];
// el array tiene mas campos que no se van a utilizar, es solo para visualizar la ubicacion de la informacion que vamos a transferir del fecth al array dentro de datos.results

const gridPersonajes = document.getElementById("grid-personajes");


init();

//const personajesLocales = init();

Logs();

render ();
async function render(){

    const personajes = await init();
    //const personajes = localResults;
    gridPersonajes.innerHTML = "";

    personajes.forEach(lista=> {

    const tarjetaPersonaje = document.createElement("div");
    const personaje = document.createElement("img");

    gridPersonajes.appendChild(tarjetaPersonaje);
    tarjetaPersonaje.appendChild(personaje);

    personaje.src = lista;


})


}



async function Logs() {

const resultados = await init();
    
console.log("en LOGS despues del INIT sin mostrar" );
console.table("en LOGS despues del INIT muestro el array resultados con sus keys" + resultados);
console.log("en LOGS despues del INIT muestro el array datos con sus keys" + Object.keys(datos));
console.table("en LOGS despues del INIT muestro el array localResults con sus keys" + Object.entries(resultados));

}

async function init () {

    try {
    
        const descargarPersonajesJSON = await fetch ("https://rickandmortyapi.com/api/character");
        const convertirPersonajes = await descargarPersonajesJSON.json();
        convertirPersonajes.results.forEach( function (personaje) {
            let guardarPersonaje = personaje.image;
            localResults.push(guardarPersonaje);
            console.log("mostrando personaje que se carga en el array local: " + guardarPersonaje);

        })
        console.log("el array local cargado con los personajes descargados por fetch" + todosLosPersonajes);
        console.log("el array localResults con sus keys: " + Object.keys(localResults));
        console.log("el array localResults con sus entries: " + Object.entries(localResults));

        return localResults;
       
    }
 
    
    catch (error) {
        console.log ("error de conexion ", error)
        
    }
  
}
    
