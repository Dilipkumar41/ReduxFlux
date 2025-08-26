import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTask, removeTask, toggleTask } from '../redux/actions';
import TaskInput from './TaskInput';
import TaskList from './TaskList';

export default function ReduxTodoApp() {
  const tasks = useSelector(state => state.tasks);
  const dispatch = useDispatch();

  function handleAdd(text) {
    dispatch(addTask(text));
  }
  function handleRemove(id) {
    dispatch(removeTask(id));
  }
  function handleToggle(id) {
    dispatch(toggleTask(id));
  }

  return (
    <section>
      <TaskInput onAdd={handleAdd} placeholder="Add a task (Redux)" />
      <TaskList tasks={tasks} onRemove={handleRemove} onToggle={handleToggle} />
    </section>
  );
}
