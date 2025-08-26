import React from 'react';


export default function TaskItem({ task, onRemove, onToggle }){
return (
<li className="task-item">
<div className="left">
<input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
<div className={"title" + (task.completed ? ' done' : '')}>{task.text}</div>
</div>
<div>
<button className="btn small" onClick={() => onRemove(task.id)}>Remove</button>
</div>
</li>
);
}