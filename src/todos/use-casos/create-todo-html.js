import { Todo } from '../models/todo.model';

/**
 * 
 * @param {Todo} todo 
 */
export const createTodoHTML = ( todo ) => { // recibe un objeto todo y devuelve un string con el html del todo
    if ( !todo ) throw new Error ( 'A TODO object is required' ); // si no se pasa un objeto todo lanza un error

    const { done, description, id } = todo;

    const html = `
                <div class="view">
                    <input class="toggle" type="checkbox" ${ done ? 'checked' : '' }> 
                    <label>${description}</label>
                    <button class="destroy"></button>
                </div>
                <input class="edit" value="Create a TodoMVC template">
     `; 

    const liElement = document.createElement('li'); // esto crea un elemento li en el DOM
    liElement.innerHTML = html; // le agrega el html creado al elemento li
    liElement.setAttribute( 'data-id', id ); // le agrega un atributo data-id con el id del todo

    if ( todo.done ) // si el todo esta marcado como hecho significa que su propiedad done es true
        liElement.classList.add( 'completed' ); // le agrega la clase completed al elemento li

    return liElement; // devuelve el elemento li con el html del todo 
}