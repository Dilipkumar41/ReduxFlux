import React from 'react';


export default function Header({ mode, setMode }){
return (
<header>
<h1>Task Manager — {mode === 'flux' ? 'Flux' : 'Redux'}</h1>
<div className="controls">
<button onClick={() => setMode('flux')} className="btn small">Flux</button>
<button onClick={() => setMode('redux')} className="btn small">Redux</button>
</div>
</header>
)
}