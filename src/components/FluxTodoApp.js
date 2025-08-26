import React, { useEffect, useState } from 'react';
import TaskStore from '../flux/stores/TaskStore';
import * as TaskActions from '../flux/actions/TaskActions';
import TaskInput from './TaskInput';
import TaskList from './TaskList';


export default function FluxTodoApp(){
const [tasks, setTasks] = useState(TaskStore.getTasks());


useEffect(()=>{
const onChange = () => setTasks(TaskStore.getTasks());
TaskStore.addChangeListener(onChange);
return () => TaskStore.removeChangeListener(onChange);
}, []);


function handleAdd(text){ TaskActions.addTask(text); }
function handleRemove(id){ TaskActions.removeTask(id); }
function handleToggle(id){ TaskActions.toggleTask(id); }


return (
<section>
<TaskInput onAdd={handleAdd} placeholder="Add a task (Flux)" />
<TaskList tasks={tasks} onRemove={handleRemove} onToggle={handleToggle} />
</section>
);
}