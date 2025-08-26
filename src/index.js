import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import './App.css';
import App from './App';
import reduxStore from './redux/store';


const container = document.getElementById('root');
const root = createRoot(container);


root.render(
<React.StrictMode>
{/* Redux Provider is provided so Redux example can access store — Flux example ignores it */}
<Provider store={reduxStore}>
<App />
</Provider>
</React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

