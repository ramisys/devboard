import { TASK_PRIORITIES, TASK_STATUSES } from '../constants/task.js';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isRealDate(value) {
  if (!DATE_PATTERN.test(value)) {
    return false;
  }

  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function validateTask(values) {
  const errors = {};

  if (values.title.trim() === '') {
    errors.title = 'Task title is required. Enter a title with at least one visible character.';
  }

  if (!TASK_PRIORITIES.includes(values.priority)) {
    errors.priority = `Priority must be one of: ${TASK_PRIORITIES.join(', ')}.`;
  }

  if (!TASK_STATUSES.includes(values.status)) {
    errors.status = `Status must be one of: ${TASK_STATUSES.join(', ')}.`;
  }

  if (values.dueDate !== '' && !isRealDate(values.dueDate)) {
    errors.dueDate = 'Due date is not a valid date. Use the format YYYY-MM-DD, for example 2026-08-31.';
  }

  return errors;
}
