import { useState } from 'react';
import TaskForm from './components/TaskForm.jsx';
import { TASK_PRIORITY_LABELS, TASK_STATUS_LABELS } from './constants/task.js';

function App() {
  const [tasks, setTasks] = useState([]);

  function addTask(task) {
    setTasks((current) => [...current, { ...task, id: crypto.randomUUID() }]);
  }

  return (
    <main className="app">
      <h1>DevBoard</h1>
      <TaskForm onSubmit={addTask} />

      <section aria-labelledby="task-list-heading">
        <h2 id="task-list-heading">Tasks</h2>
        {tasks.length === 0 ? (
          <p>No tasks yet.</p>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id}>
                <h3>{task.title}</h3>
                <p>
                  {TASK_PRIORITY_LABELS[task.priority]} priority ·{' '}
                  {TASK_STATUS_LABELS[task.status]}
                  {task.dueDate && ` · due ${task.dueDate}`}
                </p>
                {task.description && <p>{task.description}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;
