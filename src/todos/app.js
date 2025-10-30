import html from './app.html?raw'; //importo el html como un string
import todoStore, { Filters } from '../store/todo.store'; //importo el store de los todos y los filtros disponibles 
import { renderTodos, renderPending } from './use-casos';


const ElementIDs = { //defino los ids de los elementos html que voy a usar
    ClearCompletedButton: '.clear-completed', //id del boton para limpiar los todos completados 
    Todolist: '.todo-list', //id de la lista de todos
    NewTodoInput: '#new-todo-input', //id del input para agregar un nuevo todo
    TodoFilters: '.filtro', //id de los filtros de los todos    
    PendingCountLabel: '#pending-count', //id del label para mostrar la cantidad de todos pendientes'
}

/**
 * 
 * @param {string} elemenId 
 */


export const App = ( elementId ) => { //aquio va a recibir un id de un elemento html

    const displayTodos = () => {
        const todos = todoStore.getTodos( todoStore.getCurrentFilter( ) ); //obtengo los todos segun el filtro actual 
        renderTodos(ElementIDs.Todolist, todos ); //renderizo los todos en el elemento html con el id especificado
        updatePendingCount(); //actualizo el contador de todos pendientes
    }

    const updatePendingCount = () => { //funcion para actualizar el contador de todos pendientes
        renderPending( ElementIDs.PendingCountLabel );   //actualizo el contador de todos pendientes
    
    }

// Inicializacion de la aplicacion y renderizado de los todos
(()=>{  
    const app = document.createElement('div'); //creo un div para contener la app
    app.innerHTML = html; //le agrego el html que importe como string al div que cree
    document.querySelector(elementId).append(app); //selecciono el elemento html con el id que me pasaron y le agrego el div que cree
    displayTodos(); //muestro los todos en consola
})();

// Referencias HTML y eventos
const newDescriptionInput = document.querySelector ( ElementIDs.NewTodoInput ); //selecciono el input para agregar un nuevo todo
const todoListUL = document.querySelector ( ElementIDs.Todolist ); //selecciono la lista de todos
const clearCompletedButton = document.querySelector ( ElementIDs.ClearCompletedButton ); //selecciono el boton para limpiar los todos completados
const filtersLIs = document.querySelectorAll ( ElementIDs.TodoFilters ); //selecciono los filtros de los todos 

newDescriptionInput.addEventListener('keyup', ( event ) => {
    console.log(event);
    if ( event.keyCode !== 13 ) return; 
    if ( event.target.value.trim().length === 0 ) return;

    todoStore.addTodo( event.target.value );
    displayTodos();
    event.target.value = '';  
});

todoListUL.addEventListener('click', ( event ) => {
    const element = event.target.closest('[data-id]'); //busco el elemento mas cercano que tenga el atributo data-id
    todoStore.toggleTodo(element.getAttribute('data-id')); //muestro en consola el id del todo que se va a eliminar 
    displayTodos();
});

todoListUL.addEventListener('click', ( event ) => {
    const isDestroyElement = event.target.className === 'destroy'; //verifico si el elemento clickeado es el boton de eliminar
    const element = event.target.closest('[data-id]'); //busco el elemento mas cercano que tenga el atributo data-id
    if ( !element || !isDestroyElement ) return; //si no es el boton de eliminar, salgo de la funcion 
    todoStore.deleteTodo( element.getAttribute('data-id')); //elimino el todo del store
    displayTodos();
});

clearCompletedButton.addEventListener( 'click', () => { // agrego un evento al boton de limpiar los todos completados
    todoStore.deleteCompleted(); //elimino los todos completados del store con deleteCompleted
    displayTodos(); //vuelvo a renderizar los todos en la pantalla 
});

filtersLIs.forEach( element => {

    element.addEventListener( 'click', ( element ) => { // agrego un evento a cada filtro
        filtersLIs.forEach( el => el.classList.remove('selected') ); //remuevo la clase selected de todos los filtros
        element.target.classList.add( 'selected' ); // agrego la clase selected al filtro clickeado
        
        switch ( element.target.text ){
            case 'Todos': // si el filtro es "Todos" 
                todoStore.setFilter( Filters.All ); //establezco el filtro All en el store 
            break;
            case 'Pendientes': // si el filtro es "Pendientes" 
                todoStore.setFilter( Filters.Pending ); //establezco el filtro Pending en el store
            break;
            case 'Completados': // si el filtro es "Completados"
                todoStore.setFilter( Filters.Completed ); //establezco el filtro Completed en el store
            break;
        }
        displayTodos(); //vuelvo a renderizar los todos en la pantalla  

    });

});


}