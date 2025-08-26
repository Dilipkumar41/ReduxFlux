import { ADD_TASK, REMOVE_TASK, TOGGLE_TASK } from './actions';


const initialState = { tasks: [], nextId: 1 };


export default function reducer(state = initialState, action){
switch(action.type){
case ADD_TASK: {
const text = action.payload.text.trim();
if(!text) return state;
const newTask = { id: state.nextId, text, completed: false };
return { ...state, tasks: [...state.tasks, newTask], nextId: state.nextId + 1 };
}
case REMOVE_TASK: {
return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload.id) };
}
case TOGGLE_TASK: {
return { ...state, tasks: state.tasks.map(t => t.id === action.payload.id ? {...t, completed: !t.completed} : t) };
}
default:
return state;
}
}