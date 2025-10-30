import todoStore, { Filters } from "../../store/todo.store";
let element; // variable para almacenar el elemento HTML donde se van a renderizar los todos pendientes

/**
 * 
 * @param {String} elemenId  
 */


export const renderPending = ( elemenId ) => { // recibe el id del elemento html donde se van a renderizar los todos pendientes

    if ( !element )
        element = document.querySelector( elemenId ); // selecciona el elemento html con el id pasado por parametro 

    if ( !element )
        throw new Error(`Element ${ elemenId }not found`); // lanza un error si no se encuentra el elemento html con el id pasado por parametro

    element.innerHTML = todoStore.getTodos( Filters.Pending ).length; // obtiene los todos pendientes del store y los renderiza en el elemento html
}