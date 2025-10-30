import { Todo } from "../models/todo.model.js";
import { createTodoHTML } from "./create-todo-html.js";

let element; // referencia al elemento html donde se van a renderizar los todos

/**
 * 
 * @param {string} elementId 
 * @param {Todo} todos 
 */


export const renderTodos = ( elementId, todos = [] ) => { // recibe el id del elemento html donde se van a renderizar los todos y un array de todos
    
    if ( !element ) 
        element = document.querySelector( elementId ); // selecciona el elemento html con el id pasado por parametro

    if ( !element ) throw new Error ( `Element ${ elementId} not found` ); // si no se encuentra el elemento html lanza un error
    
    element.innerHTML = ''; // limpia el contenido del elemento html antes de renderizar los todos

    todos.forEach( todo => {
        element.append( createTodoHTML( todo ) )
    });


}