import { useRef, useState } from 'react';
import FormField from './FormField.jsx';
import {
  DEFAULT_TASK,
  TASK_PRIORITIES,
  TASK_PRIORITY_LABELS,
  TASK_STATUSES,
  TASK_STATUS_LABELS,
} from '../constants/task.js';
import { validateTask } from '../utils/validateTask.js';

const FIELD_ORDER = ['title', 'description', 'priority', 'status', 'dueDate'];

function TaskForm({ onSubmit }) {
  const [values, setValues] = useState(DEFAULT_TASK);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function focusFirstInvalidField(nextErrors) {
    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    formRef.current?.elements[firstInvalid]?.focus();
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateTask(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalidField(nextErrors);
      return;
    }

    onSubmit({ ...values, title: values.title.trim(), description: values.description.trim() });
    setValues(DEFAULT_TASK);
  }

  function handleReset() {
    setValues(DEFAULT_TASK);
    setErrors({});
  }

  return (
    <form
      className="task-form"
      ref={formRef}
      onSubmit={handleSubmit}
      onReset={handleReset}
      noValidate
      aria-labelledby="task-form-heading"
    >
      <h2 id="task-form-heading">New task</h2>

      <FormField id="task-title" label="Task title" error={errors.title}>
        {(fieldProps) => (
          <input
            {...fieldProps}
            name="title"
            type="text"
            value={values.title}
            onChange={updateField}
          />
        )}
      </FormField>

      <FormField id="task-description" label="Description">
        {(fieldProps) => (
          <textarea
            {...fieldProps}
            name="description"
            rows={3}
            value={values.description}
            onChange={updateField}
          />
        )}
      </FormField>

      <FormField id="task-priority" label="Priority" error={errors.priority}>
        {(fieldProps) => (
          <select {...fieldProps} name="priority" value={values.priority} onChange={updateField}>
            {TASK_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {TASK_PRIORITY_LABELS[priority]}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField id="task-status" label="Status" error={errors.status}>
        {(fieldProps) => (
          <select {...fieldProps} name="status" value={values.status} onChange={updateField}>
            {TASK_STATUSES.map((status) => (
              <option key={status} value={status}>
                {TASK_STATUS_LABELS[status]}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField
        id="task-due-date"
        label="Due date"
        hint="Optional. Format: YYYY-MM-DD."
        error={errors.dueDate}
      >
        {(fieldProps) => (
          <input
            {...fieldProps}
            name="dueDate"
            type="date"
            value={values.dueDate}
            onChange={updateField}
          />
        )}
      </FormField>

      <div className="task-form__actions">
        <button type="submit">Add task</button>
        <button type="reset">Reset</button>
      </div>
    </form>
  );
}

export default TaskForm;
