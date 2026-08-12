import { useState } from 'react';
import './TaskForm.css';

const STATUS_OPTIONS = ['To Do', 'In Progress', 'Done'];
const PRIORITY_OPTIONS = ['Low', 'Medium', 'High'];

const emptyTask = {
  title: '',
  description: '',
  status: 'To Do',
  priority: 'Medium',
};

function TaskForm({ onAddTask }) {
  const [task, setTask] = useState(emptyTask);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setTask((previous) => ({ ...previous, [name]: value }));

    if (name === 'title' && error) {
      setError('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const title = task.title.trim();

    if (!title) {
      setError('Title is required.');
      return;
    }

    onAddTask({ ...task, title, description: task.description.trim() });
    setTask(emptyTask);
    setError('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <h2 className="task-form__heading">New Task</h2>

      <div className="task-form__field">
        <label className="task-form__label" htmlFor="task-title">
          Title <span aria-hidden="true">*</span>
        </label>
        <input
          className="task-form__input"
          id="task-title"
          name="title"
          type="text"
          value={task.title}
          onChange={handleChange}
          required
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? 'task-title-error' : undefined}
        />
        {error && (
          <p className="task-form__error" id="task-title-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="task-form__field">
        <label className="task-form__label" htmlFor="task-description">
          Description
        </label>
        <textarea
          className="task-form__input task-form__textarea"
          id="task-description"
          name="description"
          rows="4"
          value={task.description}
          onChange={handleChange}
        />
      </div>

      <div className="task-form__row">
        <div className="task-form__field">
          <label className="task-form__label" htmlFor="task-status">
            Status
          </label>
          <select
            className="task-form__input"
            id="task-status"
            name="status"
            value={task.status}
            onChange={handleChange}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="task-form__field">
          <label className="task-form__label" htmlFor="task-priority">
            Priority
          </label>
          <select
            className="task-form__input"
            id="task-priority"
            name="priority"
            value={task.priority}
            onChange={handleChange}
          >
            {PRIORITY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button className="task-form__submit" type="submit">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
