import './style.css';
import { App } from './src/todos/app';
import todoStore from './src/store/todo.store';

todoStore.initStore(); //inicializo el store porque es un objeto y se llama asi 

App( '#app' ); //le paso el id del div que cree en el index.html para que la app se renderize ahi
