// Crea una lista vacía llamada "listaGenerica".
let listaGenerica=[];

// Crea una lista de lenguajes de programación llamada "lenguagesDeProgramacion con los siguientes elementos:
//  'JavaScript', 'C', 'C++', 'Kotlin' y 'Python'.
let lenguagesDeProgramacion=['JavaScript', 'C', 'C++', 'Kotlin' , 'Python'];

// Agrega a la lista "lenguagesDeProgramacion los siguientes elementos: 'Java', 'Ruby' y 'GoLang'.
let lenguagesDeProgramacion2=['Java', 'Ruby' , 'GoLang'];


// Crea una función que muestre en la consola todos los elementos de la lista "lenguagesDeProgramacion.
function mostrarLenguaje(){
    let i=0;
    while(i<lenguagesDeProgramacion.length){
        console.log(lenguagesDeProgramacion[i]);
        i++;
    }
}


// Crea una función que muestre en la consola todos los elementos de la lista "lenguagesDeProgramacion en orden inverso.
function mostrarInverso(){
    let i= lenguagesDeProgramacion.length-1;
    while(i>=0){
        console.log(lenguagesDeProgramacion[i]);
        i--;
    }

}
// Crea una función que calcule el promedio de los elementos en una lista de números.
let numero=[1,2,3,4,5,6];
function promerio(){
    let i=0;
    let suma=0;
    while(i<numero.length){
        suma+= numero[i];
    }
    let promediototal= suma/numero.length
    return promediototal;
}
console.log(promerio())


// Crea una función que muestre en la consola el número más grande y el número más pequeño en una lista.
let n=[1,2,3,4,5];

 function devuelveMayor(){
    let i = 1;
    let mayor = n[0];
    let menor = n[0];
    
        while(i < n.length){
            if(n[i] > mayor){//se compara el segundo con el primero
                mayor = n[i];
            }
            if(n[i] < menor){//se compara el primero con el segundo
            menor=n[i]
                menor = n[i];
            }
            i++;
        }
        return [mayor, menor];
    }
    console.log(devuelveMayor()); // [5, 1]


// Crea una función que devuelva la suma de todos los elementos en una lista.
let n2=[1,2,3,4,5];
function devuelveSuma(){
    let i =0;
    let suma=0;
    while(i<n2.length){
        suma+=n2[i];
        i++
    }
    return suma;
}
console.log(devuelveSuma())


// Crea una función que devuelva la posición en la lista donde se encuentra un elemento 
// pasado como parámetro, o -1 si no existe en la lista.
function devuelveCoincidencia(buscar,lista){

    let i=0;
    while(i<lista.length){
        if(lista[i]===buscar){
            return i;
        }
        i++;
    }
    return -1;
}

console.log(devuelveCoincidencia("hola",["hola",1,23,"adios"]))


// Crea una función que reciba dos listas de números del mismo tamaño y devuelva una nueva 
// lista con la suma de los elementos uno a uno.
function devuelveSumaListas(lista1,lista2){
    let i = 0;
    let suma = [];
    while (i < lista1.length) {
        suma[i] = lista1[i] + lista2[i];
        i++;
    }
    return suma;
}
console.log(devuelveSumaListas([1,2,3,4,5],[1,2,3,4,5]));

// Crea una función que reciba una lista de números y devuelva una nueva lista con el cuadrado de cada número.