import dispatcher from '../Dispatcher';


export const ActionTypes = {
ADD_TASK: 'ADD_TASK',
REMOVE_TASK: 'REMOVE_TASK',
TOGGLE_TASK: 'TOGGLE_TASK',
};


export function addTask(text){
dispatcher.dispatch({ type: ActionTypes.ADD_TASK, payload: { text } });
}


export function removeTask(id){
dispatcher.dispatch({ type: ActionTypes.REMOVE_TASK, payload: { id } });
}


export function toggleTask(id){
dispatcher.dispatch({ type: ActionTypes.TOGGLE_TASK, payload: { id } });
}