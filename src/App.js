import React, { useState } from 'react';
import Header from './components/Header';
import FluxTodoApp from './components/FluxTodoApp';
import ReduxTodoApp from './components/ReduxTodoApp';


function App() {
const [mode, setMode] = useState('flux'); // 'flux' or 'redux'


return (
<div className="app-root">
<Header mode={mode} setMode={setMode} />
<main>
{mode === 'flux' ? <FluxTodoApp /> : <ReduxTodoApp />}
</main>
</div>
);
}

export default App;
