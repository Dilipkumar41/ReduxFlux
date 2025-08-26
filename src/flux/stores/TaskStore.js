import { EventEmitter } from 'events';
import dispatcher from '../Dispatcher';
import { ActionTypes } from '../actions/TaskActions';


const CHANGE = 'change';


let _tasks = [];
let _nextId = 1;


class TaskStore extends EventEmitter {
getTasks(){
return _tasks.slice();
}


addChangeListener(cb){ this.on(CHANGE, cb); }
removeChangeListener(cb){ this.removeListener(CHANGE, cb); }
}


const store = new TaskStore();


dispatcher.register((action) => {
switch(action.type){
case ActionTypes.ADD_TASK: {
const text = action.payload.text.trim();
if(!text) return;
_tasks.push({ id: _nextId++, text, completed: false });
store.emit(CHANGE);
break;
}
case ActionTypes.REMOVE_TASK: {
_tasks = _tasks.filter(t => t.id !== action.payload.id);
store.emit(CHANGE);
break;
}
case ActionTypes.TOGGLE_TASK: {
_tasks = _tasks.map(t => t.id === action.payload.id ? {...t, completed: !t.completed} : t);
store.emit(CHANGE);
break;
}
default: break;
}
});


export default store;