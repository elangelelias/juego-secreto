// LISTAS: estructura que contiene una serie de elementos (numeros, string, otras listas o mezcladas)
//  ordenados por indices 

// COMO HACEDER A CADA ELEMENTO DE LA LISTA: nombre de la lista y posicion con cosole.log, para haceder al ultimo valor nombre[nombre.length-1]
// METODOS IMPORTANTES: añadir un valor a final de la lista (.push(valor)),
// nombre.lenght; me devuelveria el tamaño de la lista
// nombre.include(elemento); no ayuda si un elemento esta dentro de la lista devolviendo un booleano


//ATAJOS: CTL + F; me pertime buscar un determinado dato 


let listaNumeroAleatorio=[];
let numeroMaximo=10;
let numeroSecreto = generarNumeroSecreto();
let intentos = 0;


function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acertó.
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p','El número secreto es menor');
        } else {
            asignarTextoElemento('p','El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()* numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumeroAleatorio);
    // Si el número ya existe, vuelve a intentar
    if (listaNumeroAleatorio.length == numeroMaximo){
        asignarTextoElemento("p","Ya se sortearon todos los numeros posibles")
    } else{
          if (listaNumeroAleatorio.includes(numeroGenerado)) {
        return generarNumeroSecreto();
    } else {
        listaNumeroAleatorio.push(numeroGenerado);
        return numeroGenerado;
    }

    }
  
}

function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto!');
    asignarTextoElemento('p',`Indica un número del 1 al 10 ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    console.log(numeroSecreto);
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números 
    //Generar el número aleatorio
    //Inicializar el número intentos
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');
    
}

condicionesIniciales();