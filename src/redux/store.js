import { createStore } from 'redux';
import reducer from './reducers';


const store = createStore(
reducer,
// Redux DevTools extension support
window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);


export default store;