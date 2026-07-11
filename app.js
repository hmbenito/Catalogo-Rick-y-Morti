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
const contenedorControles = document.getElementById("contenedor-controles");
const contenedorMensajes = document.createElement("div");
contenedorControles.appendChild(contenedorMensajes);
contenedorMensajes.className = "flex flex-col-2 gap-5";
  
let textoBusqueda = "";

const buscar2 = document.getElementById("buscador2");
buscar2.addEventListener("input", aplicarFiltrosYRender2);// hay que traer los listener al principio del programa para que se pueda leer la variable y no quede Undefined

const contenedorResultados = document.createElement("div");

cargarPersonajes();

Logs();




function cargarPersonajes(){

const contenedorMensajeCarga = document.createElement("div");
    contenedorMensajes.appendChild(contenedorMensajeCarga);
    contenedorMensajeCarga.className = "flex flex-col-2 gap-5";
    const mensajeCarga = document.createElement("p");
    mensajeCarga.textContent = "Cargando personajes...";
    mensajeCarga.className = "text-center text-red-400 font-bold text-xl";
    const spinnerCarga = document.createElement("p");
    spinnerCarga.textContent = " ";
    spinnerCarga.className = "w-10 h-10 border-4 border-red-300 border-t-red-700 rounded-full animate-spin";

    contenedorMensajeCarga.appendChild(mensajeCarga);
    contenedorMensajeCarga.appendChild(spinnerCarga);
                
setTimeout(function (async) {
   // init();
   render ();
   aplicarFiltrosYRender2();
    contenedorMensajes.replaceChildren();
            },5000);

}


async function render(){

   const personajes = await init();

    gridPersonajes.innerHTML = "";

    cuadricula.replaceChildren();

    personajes.forEach(lista=> {

        const tarjetaPersonajeFiltrado = document.createElement("div");
        const personajeFiltrado = document.createElement("img");
        const nombrePersonajeFiltrado = document.createElement("p");
        const statusPersonajeFiltrado = document.createElement("p");

        gridPersonajes.appendChild(tarjetaPersonajeFiltrado);
        tarjetaPersonajeFiltrado.appendChild(personajeFiltrado);
        tarjetaPersonajeFiltrado.appendChild(nombrePersonajeFiltrado);
        tarjetaPersonajeFiltrado.appendChild(statusPersonajeFiltrado);

        personajeFiltrado.src = lista.image;
        nombrePersonajeFiltrado.textContent = lista.name;
        statusPersonajeFiltrado.textContent = lista.status;
        nombrePersonajeFiltrado.className =
        statusPersonajeFiltrado.className = 

        tarjetaPersonajeFiltrado.className ="h-50 w-full hover:scale-125 transition-all duration-300 ";

        nombrePersonajeFiltrado.className = "inline-block px-4 py-2 text-xl font-black text-black uppercase bg-yellow-300 border-4 border-black shadow-[5px_5px_0px_#000]";

        statusPersonajeFiltrado.className = "inline-block px-4 py-2 text-xl font-black text-black uppercase bg-yellow-300 border-4 border-black shadow-[5px_5px_0px_#000]";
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
/*●	Estado de Carga: Antes de realizar la petición fetch dentro de tu función init(), debés inyectar un mensaje temporal de "Cargando personajes..." centrado dentro de tu grid.*/
    try {
           
            let descargarPersonajesJSON =[];
           // textoBusqueda= buscar2.value.trim(); 

            console.log("en init() antes del fetch: " + textoBusqueda);

           if (textoBusqueda == ""){
                descargarPersonajesJSON = await fetch ("https://rickandmortyapi.com/api/character")
                }
            else {
            
                descargarPersonajesJSON = await fetch (`https://rickandmortyapi.com/api/character/?name=`+textoBusqueda)
                console.log(`en el else https://rickandmortyapi.com/api/character/?name=`+textoBusqueda)
            } ; 

            console.log("en init() haciendo el fetch: " + textoBusqueda);
//
            const convertirPersonajes = await descargarPersonajesJSON.json();
            localResults.length = 0;
            convertirPersonajes.results.forEach( function (personaje) {
                let guardarPersonaje = {
                    image: personaje.image,
                    name: personaje.name,
                    status:personaje.status};
                localResults.push(guardarPersonaje);
                console.log("mostrando personaje que se carga en el array local: " + guardarPersonaje);
            })

            console.log("el array local cargado con los personajes descargados por fetch" + todosLosPersonajes);
            console.log("el array localResults con sus keys: " + Object.keys(localResults));
            console.log("el array localResults con sus entries: " + Object.entries(localResults));
            console.log("tamaño del array localResults : " + localResults.length);
            return localResults;
        }
 
    
    catch (error) {

            const contenedorMensajeCarga = document.createElement("div");
                        contenedorMensajes.replaceChildren();
            contenedorMensajes.appendChild(contenedorMensajeCarga);
            contenedorMensajeCarga.className = "flex flex-col-2 gap-5";
            const errorCarga = document.createElement("p");
            errorCarga.textContent = "Error de conexión..." + error;
            errorCarga.className = "text-center text-red-400 font-bold text-xl";
            const spinnerError = document.createElement("p");
            spinnerError.textContent = "";
            spinnerError.className = "w-10 h-10 border-4 border-red-300 border-t-red-700 rounded-full animate-spin";

            contenedorMensajeCarga.appendChild(errorCarga);
            contenedorMensajeCarga.appendChild(spinnerError);
                console.log ("error de conexion ", error)
        
    }
  
}
    
/*
Fase 2: Tickets Estructurados (Instrucciones Analíticas)
A partir de aquí, el trabajo es individual o en parejas. Leé atentamente lo que el cliente requiere hacer. Si no recordás la sintaxis exacta, consultá la Guía Teórica.
Encargo #1: Buscador en Vivo en Memoria
Cliente: Red de Viajeros Interdimensionales
Contexto: Permitir al usuario filtrar la lista en tiempo real a medida que tipea en un cuadro de texto, buscando coincidencias parciales de texto en memoria sin realizar peticiones de red adicionales a la API.
Requerimientos de Interfaz (HTML):
Colocá un campo de texto de tipo búsqueda arriba del contenedor de la cuadrícula (en el div de controles o directamente arriba del grid).
Requerimientos Lógicos (JavaScript):
1.	Declará una variable de estado global para controlar el texto de búsqueda: let textoBusqueda = "";.
2.	Creá la función centralizadora aplicarFiltrosYRender(). Dentro de ella:
○	Generá una copia del array de la fuente de la verdad usando el operador de propagación (spread operator): let resultado = [...todosLosPersonajes];.
○	Filtrá la copia utilizando el método filter(). Evaluá si el nombre de cada personaje contiene la secuencia de texto guardada en textoBusqueda (asegurate de aplicar toLowerCase() en ambos lados para evitar conflictos de mayúsculas/minúsculas).
○	Llamá a tu función render() enviándole el array filtrado como parámetro.
3.	Asociá un evento de tipo input al buscador. En su función de callback, capturá el valor actual de la caja de texto (e.target.value.trim()), asignalo a tu variable de estado textoBusqueda e invocá a aplicarFiltrosYRender().
4.	Modificá la fase final de tu función init() para que invoque a aplicarFiltrosYRender() en lugar de llamar a render() directamente.
*/

const buscarPersonajes = document.getElementById("buscar-personajes");
const buscar = document.getElementById("buscador");
const cuadricula = document.getElementById("cuadricula");

//let textoBusqueda = "";

buscar.addEventListener("input" , aplicarFiltrosYRender);

function aplicarFiltrosYRender (){

    //nuevaListaPersonajes.length = 0 // vacio el array para que la iteracion no genere duplicados-repeticiones de los personajes
    let nuevaListaPersonajes =[];
    nuevaListaPersonajes = [... localResults];
    cuadricula.replaceChildren();
    console.log("nuevaListaPersonajes : " + nuevaListaPersonajes);
    textoBusqueda = buscar.value;

    if (textoBusqueda != ""){

        nuevaListaPersonajes= nuevaListaPersonajes.filter(personajesFiltrado => {
        return  personajesFiltrado.name.toLowerCase().includes(textoBusqueda)
        /*   if (personajesFiltrado.name.toLowerCase().includes(textoBusqueda)==true) {
        return personajesFiltrado}
        return*/
        // las lineas 158 a 160 hacen lo mismo que la linea 157
        }
        
        );
        console.log("el texto busqueda es "+ textoBusqueda);
        console.log("el nuevo array copia nuevaListaPersonajes "+ nuevaListaPersonajes);
        nuevaListaPersonajes.forEach( function (personaje){
        const tarjetaPersonajeFiltrado = document.createElement("div");
        const personajeFiltrado = document.createElement("img");
        const nombrePersonajeFiltrado = document.createElement("p");
        const statusPersonajeFiltrado = document.createElement("p");
        cuadricula.appendChild(tarjetaPersonajeFiltrado);
        tarjetaPersonajeFiltrado.appendChild(personajeFiltrado);
        tarjetaPersonajeFiltrado.appendChild(nombrePersonajeFiltrado);
        tarjetaPersonajeFiltrado.appendChild(statusPersonajeFiltrado);
        personajeFiltrado.src = personaje.image;
        nombrePersonajeFiltrado.textContent = personaje.name;
        statusPersonajeFiltrado.textContent = personaje.status;

        nombrePersonajeFiltrado.className = "inline-block px-4 py-2 text-xl font-black text-black uppercase bg-yellow-300 border-4 border-black shadow-[5px_5px_0px_#000]";

        statusPersonajeFiltrado.className = "inline-block px-4 py-2 text-xl font-black text-black uppercase bg-yellow-300 border-4 border-black shadow-[5px_5px_0px_#000]";

        })
    } else  cuadricula.replaceChildren();
}

/*Encargo #2: Filtro de Estado Vital y Ordenamiento Combinado
Cliente: Comando de Control de la Ciudadela
Contexto: Añadir controles de selección (select) para filtrar personajes por su estado vital (Vivo, Muerto, Desconocido) y ordenarlos alfabéticamente. La lógica de ambos controles debe interactuar de forma cruzada con el buscador del Encargo #1 sin solaparse.
Requerimientos de Interfaz (HTML):

Requerimientos Lógicos (JavaScript):
1.	Declará dos variables de estado globales iniciales: let estadoSeleccionado = "all"; y let ordenSeleccionado = "az";.
2.	Actualizá la lógica interna de tu función aplicarFiltrosYRender() para encadenar las operaciones secuencialmente sobre tu variable de copia temporal resultado:
○	Paso 1 (Texto): Filtrá por textoBusqueda (implementado en Encargo #1).
○	Paso 2 (Estado): Si estadoSeleccionado no es "all", aplicá un segundo filter() que compruebe la igualdad estricta con el valor seleccionado en el dropdown.
○	Paso 3 (Orden): Aplicá el método sort() sobre el array resultante utilizando localeCompare() de acuerdo al valor de ordenSeleccionado.
3.	Asociá eventos de tipo change a ambos elementos <select>. Actualizá la variable de estado correspondiente en sus escuchadores de eventos y llamá a aplicarFiltrosYRender().
4.	Regla de Negocio Visual: Modificá tu función render para que el texto de estado del personaje cambie de color de forma dinámica según su condición: verde (text-emerald-400) si está vivo, rojo (text-rose-400) si está muerto, y gris (text-slate-400) para desconocido.

API a utilizar: https://rickandmortyapi.com/api/character

estructura parcial / recortada
 "results": [
    {
      "id": 1,
      "name": "Rick Sanchez",
      "status": "Alive",
      "species": "Human",
      "type": "",
      "gender": "Male",
      "origin": {
        "name": "Earth (C-137)",
        "url": "https://rickandmortyapi.com/api/location/1"
      },
      "location": {
        "name": "Citadel of Ricks",
        "url": "https://rickandmortyapi.com/api/location/3"
      },
      "image": "https://rickandmortyapi.com/api/character/avatar/1.jpeg",

*/

const buscarPersonajes2 = document.getElementById("buscador2-personajes");
//const buscar2 = document.getElementById("buscador2");  // input en html
const filtroEstado = document.getElementById("filtro-estado");  // select en html
const filtroOrden = document.getElementById("filtro-orden");   // select en html
const cuadricula2 = document.getElementById("cuadricula2");

let estadoSeleccionado = "Alive";
let ordenSeleccionado = "az";

/*
buscar2.addEventListener("input", aplicarFiltrosYRender2);
filtroEstado.addEventListener("change", aplicarFiltrosYRender2);
filtroOrden.addEventListener("change", aplicarFiltrosYRender2);
*/
buscar2.addEventListener("input", cargarPersonajes);
filtroEstado.addEventListener("change", cargarPersonajes);
filtroOrden.addEventListener("change", cargarPersonajes);


function aplicarFiltrosYRender2 (){

const buscar2 = document.getElementById("buscador2");  // input en html


    contenedorMensajes.replaceChildren();


    let nuevaListaPersonajes2 =[];
    nuevaListaPersonajes2 = [... localResults];
    cuadricula2.replaceChildren();
    //contenedorMensajeCarga.replaceChildren();
    console.log("nuevaListaPersonajes2 al principio : " + nuevaListaPersonajes2);
    textoBusqueda = buscar2.value;

    if (textoBusqueda == ""){cuadricula2.replaceChildren()
        return
         };

    estadoSeleccionado = filtroEstado.value;
    ordenSeleccionado = filtroOrden.value;

    console.log(" el valor de estadoSeleccionado es: " + estadoSeleccionado);
    console.log(" el valor de ordenSeleccionado es: " + ordenSeleccionado);

     nuevaListaPersonajes2= nuevaListaPersonajes2.filter(personajesFiltrado => {
    //return  personajesFiltrado.name.toLowerCase().includes(textoBusqueda) 
    
    if (personajesFiltrado.name.toLowerCase().includes(textoBusqueda)==true) {return personajesFiltrado}
    else {[]};
    
    });

    console.table("nuevaListaPersonajes2 "+ nuevaListaPersonajes2);
    console.table(nuevaListaPersonajes2);

    if (estadoSeleccionado !="all"){
     nuevaListaPersonajes2= nuevaListaPersonajes2.filter(personajesFiltrado => {
    return (personajesFiltrado.status.toLowerCase() === estadoSeleccionado.toLocaleLowerCase());
  
    });
        console.log("dentro del estadoSeleccionado");
        console.table(nuevaListaPersonajes2); 
    }

    if (ordenSeleccionado === "az"){
        nuevaListaPersonajes2= nuevaListaPersonajes2.sort(function(A,B) {
            return A.name.localeCompare(B.name);
        });  
    } 
    else {nuevaListaPersonajes2= nuevaListaPersonajes2.sort(function(A,B) {
            return B.name.localeCompare(A.name)})};


    if (nuevaListaPersonajes2.length == 0) {
            contenedorMensajes.replaceChildren();
            const personajeNoEncontrado = document.createElement("p");
            personajeNoEncontrado.textContent = "Personaje no encontrado";
            personajeNoEncontrado.className = "text-center text-red-400 font-bold text-xl";
          
            contenedorMensajes.appendChild(personajeNoEncontrado);
        }
    console.log("dentro del ordenSeleccionado");
    console.table(nuevaListaPersonajes2); 


    console.log("el texto busqueda es "+ textoBusqueda);
    console.log("el nuevo array copia nuevaListaPersonajes2 "+ nuevaListaPersonajes2);
    nuevaListaPersonajes2.forEach( function (personaje){
        const tarjetaPersonajeFiltrado = document.createElement("div");
        const personajeFiltrado = document.createElement("img");
        const nombrePersonajeFiltrado = document.createElement("p");
        const statusPersonajeFiltrado = document.createElement("p");
        
        cuadricula2.appendChild(tarjetaPersonajeFiltrado);
        tarjetaPersonajeFiltrado.appendChild(personajeFiltrado);
        tarjetaPersonajeFiltrado.appendChild(nombrePersonajeFiltrado);
        tarjetaPersonajeFiltrado.appendChild(statusPersonajeFiltrado);
        personajeFiltrado.src = personaje.image;
        nombrePersonajeFiltrado.textContent = personaje.name;
        statusPersonajeFiltrado.textContent = personaje.status;

        nombrePersonajeFiltrado.className = "inline-block px-4 py-2 text-xl font-black text-black uppercase bg-yellow-300 border-4 border-black shadow-[5px_5px_0px_#000]";

        statusPersonajeFiltrado.className = "inline-block px-4 py-2 text-xl font-black text-black uppercase bg-yellow-300 border-4 border-black shadow-[5px_5px_0px_#000]";
    })

    
    contenedorControles.appendChild(contenedorResultados);
    contenedorResultados.replaceChildren();
    const contadorDeResultados = document.createElement("p");
        
    contadorDeResultados.textContent =`Visualizando ${nuevaListaPersonajes2.length} de ${localResults.length} personajes`
    contenedorResultados.appendChild(contadorDeResultados);
    contadorDeResultados.className = "inline-block px-4 py-2 text-xl font-black text-black uppercase bg-yellow-300 border-4 border-black shadow-[5px_5px_0px_#000]";

return textoBusqueda;
} 

/*
Encargo #3: Control de Estados de Interfaz (Carga, Error y Vacío)
Cliente: Auditoría de Calidad de UX
Contexto: Diseñar y programar los flujos lógicos para comunicar al usuario los tres estados críticos de cualquier interfaz profesional de datos.
Reglas de Negocio:
●	Estado de Carga: Antes de realizar la petición fetch dentro de tu función init(), debés inyectar un mensaje temporal de "Cargando personajes..." centrado dentro de tu grid.
●	Estado de Error: Dentro del bloque catch de tu función init(), debés capturar la excepción y mostrar un mensaje formal en pantalla indicando que los datos no pudieron recuperarse, aplicando fuentes estilizadas en tonos rojizos. Acordate de forzar la caída al bloque catch si respuesta.ok es falsa.
●	Estado Vacío: En tu función render(), evaluá si la longitud de la lista que recibe es igual a cero (es decir, $lista.length === 0$). Si se cumple la condición, inyectá un mensaje centrado que diga "No se encontraron personajes que coincidan con su búsqueda" y cortá la ejecución de la función usando la instrucción return para evitar renderizar elementos vacíos.


Encargo #4: Consulta Dinámica en Servidor (API Completa)
Cliente: Optimización de Recursos de Red
Contexto: Hasta ahora filtramos solo sobre los primeros   personajes que devuelve la API por defecto. El cliente nos pide que la búsqueda por texto se realice directamente consultando al servidor para buscar en toda la base de datos de Rick & Morty.
Reglas de Negocio:
●	Debés modificar la lógica de tu buscador para que, al escribir en el campo de texto, el sistema realice una nueva petición asíncrona a la URL: https://rickandmortyapi.com/api/character/?name= seguida de la palabra que el usuario escribió.
●	Manejo de Errores Especial: Tené en cuenta que la API de Rick & Morty devuelve un código de estado $404$ si el término de búsqueda no coincide con ningún personaje. Tu bloque catch debe ser capaz de interpretar este escenario para mostrar el "Estado Vacío" en lugar de un mensaje catastrófico de caída de servidor.
*/
