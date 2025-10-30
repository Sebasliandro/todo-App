import { Todo } from '../todos/models/todo.model'; // importa la clase Todo del modelo

export const Filters = { // tipos de filtros disponibles
    All: 'all',
    Completed: 'completed',
    Pending: 'pending' 
}

const state = {  // estado inicial del store y se inicializa con 5 todos de ejemplo 
    todos: [
        new Todo('Piedra del alma'), // se crean nuevos todos con la clase Todo
        new Todo('Piedra del infinito'), // y se les pasa la descripcion
        new Todo('Piedra del tiempo'),  // cada todo tiene un id unico generado con uuid
        new Todo('Piedra de la realidad'), // y un estado inicial de hecho (done) en false
        new Todo('Piedra del poder'),  
        
    ],
    filter: Filters.All, // aqui se guarda el filtro seleccionado y se inicializa en 'all'   
}

const initStore = () => { // inicializa el store
    loadStore(); // carga el estado del store desde el local storage 
    console.log('Init Store🥑');
}

const loadStore = () => { // carga el estado del store desde el local storage
    if ( localStorage.getItem('state') ) { // si hay un estado guardado en el local storage
        const { todos = [], filter = Filters.All } = JSON.parse( localStorage.getItem('state') ); // obtiene el estado guardado y lo parsea a un objeto
        state.todos = todos; // actualiza el array de todos con el estado guardado
        state.filter = filter; // actualiza el filtro con el estado guardado    

    }

}

const saveStateToLocalStorage = () => { // guarda el estado del store en el local storage
    localStorage.setItem('state', JSON.stringify(state)); // convierte el estado a una cadena JSON y lo guarda en el local storage con la clave 'state'
    // el setItem sirve para guardar datos en el local storage
}

const getTodos =( filter = Filters.All ) =>{ // recibe un filtro y devuelve los todos que cumplen con ese filtros
    
    switch( filter ){  // se usa un switch para determinar que filtro se aplicara
        case Filters.All: // si el filtro es 'all' devuelve todos los todos
            return [...state.todos]; // los 3 puntos 
        
        case Filters.Completed: // si el filtro es 'completed' devuelve solo los todos que estan en estado hecho
            return state.todos.filter( todo => todo.done ); // se usa el metodo filter para filtrar los todos que estan en estado hecho (done = true)
        
        case Filters.Pending: // si el filtro es 'pending' devuelve solo los todos que son pendientes
            return state.todos.filter( todo => !todo.done ); // se usa el metodo filter para filtrar los todos que no estan en estado hecho (done = false)
        
        default: // si el filtro no es ninguno de los anteriores devuelve todos los todos
            throw new Error(`Option ${ filter } is not valid.`); // lanza un error si el filtro no es valido     
    }
}
/**
 * 
 * @param {String} description |
 */
const addTodo = ( description ) => {   // recibe la descripcion del todo y agragar un nuevo todo
    
    if ( !description ) throw new Error('Function not implemented.'); // si no se pasa una descripcion lanza un error
    state.todos.push( new Todo( description ) ); // se crea un nuevo todo con la descripcion y se agrega al array de todos, push sirve para agregar un elemento al final del array

    saveStateToLocalStorage(); // Se llama a la función para guardar el estado actualizado en el local storage
}

const toggleTodo = ( todoId ) => {   // recibe el id del todo sirve para cambiar el estado de hecho a no hecho y viceversa como una actualizacion
    
    state.todos = state.todos.map( todo => {    // Actualizamos la lista de todos recorriéndolos con map()
        if( todo.id === todoId ) {   // Si el id del todo actual coincide con el id recibido (todoId)...
            todo.done = !todo.done;  // ...entonces cambiamos su propiedad "done"Si estaba en true (hecho), pasa a false (no hecho)Si estaba en false (no hecho), pasa a true (hecho)
        }
        return todo; // Retornamos el todo (sea modificado o no), porque map() necesita devolver algo para cada elemento
    })

    saveStateToLocalStorage(); // Se llama a la función para guardar el estado actualizado en el local storage
}

const deleteTodo = ( todoId ) => { // recibe el id del todo y elimina el todo
    state.todos = state.todos.filter( todo => todo.id !== todoId ); // se usa el metodo filter para filtrar los todos que no tienen el id pasado por parametro y se actualiza el array de todos

    saveStateToLocalStorage(); // Se llama a la función para guardar el estado actualizado en el local storage
}

const deleteCompleted = () => {   // elimina todos los todos que estan en estado hecho 
    state.todos = state.todos.filter( todo => !todo.done ); // se usa el filter y se borra todos los que esten completados

    saveStateToLocalStorage(); // Se llama a la función para guardar el estado actualizado en el local storage
} 

const setFilter = ( newFilter = Filters.All ) => {  // recibe un nuevo filtro y lo establece como el filtro actual
    state.filter = newFilter; // se actualiza el filtro en el estado del store 
    saveStateToLocalStorage(); // Se llama a la función para guardar el estado actualizado en el local storage    
}

const getCurrentFilter = () => {  // devuelve el filtro actual
    return state.filter; // se devuelve el filtro actual del estado del store 
}

export default {  // exporta las funciones y el estado del store 
    addTodo,
    deleteCompleted,
    deleteTodo,
    getCurrentFilter,
    getTodos,
    initStore,
    loadStore,
    setFilter,
    toggleTodo,
}