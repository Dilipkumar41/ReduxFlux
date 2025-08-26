import React, { useState } from 'react';


export default function TaskInput({ onAdd, placeholder }){
const [text, setText] = useState('');


function submit(e){
e.preventDefault();
if(!text.trim()) return;
onAdd(text);
setText('');
}


return (
<form onSubmit={submit} className="input-row">
<input value={text} onChange={e => setText(e.target.value)} placeholder={placeholder || 'Add task'} />
<button type="submit" className="btn">Add</button>
</form>
);
}