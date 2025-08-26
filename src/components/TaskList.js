import React from 'react';
import TaskItem from './TaskItem';


export default function TaskList({ tasks, onRemove, onToggle }){
if(!tasks.length) return <p>No tasks yet.</p>;


return (
<ul className="task-list">
{tasks.map(t => (
<TaskItem key={t.id} task={t} onRemove={onRemove} onToggle={onToggle} />
))}
</ul>
);
}