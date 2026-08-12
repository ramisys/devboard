import { useState } from 'react';
import TaskForm from './components/TaskForm.jsx';

function App() {
  const [lastAddedTask, setLastAddedTask] = useState(null);

  return (
    <main className="app">
      <h1 className="app__title">DevBoard</h1>
      <TaskForm onAddTask={setLastAddedTask} />
      <p className="app__status" aria-live="polite">
        {lastAddedTask
          ? `Added "${lastAddedTask.title}" (${lastAddedTask.status}, ${lastAddedTask.priority} priority).`
          : ''}
      </p>
    </main>
  );
}

export default App;
