import { describe, expect, it } from 'vitest';
import { validateTask } from './validateTask.js';
import { DEFAULT_TASK } from '../constants/task.js';

function buildValues(overrides) {
  return { ...DEFAULT_TASK, title: 'Write docs', ...overrides };
}

describe('validateTask', () => {
  it('accepts a valid task', () => {
    expect(validateTask(buildValues({ dueDate: '2026-08-31' }))).toEqual({});
  });

  it('accepts an empty due date because it is optional', () => {
    expect(validateTask(buildValues({ dueDate: '' })).dueDate).toBeUndefined();
  });

  it('rejects an empty title', () => {
    expect(validateTask(buildValues({ title: '' })).title).toMatch(/required/i);
  });

  it('rejects a whitespace-only title', () => {
    expect(validateTask(buildValues({ title: '   \t  ' })).title).toMatch(/required/i);
  });

  it('rejects a priority outside the defined options', () => {
    expect(validateTask(buildValues({ priority: 'urgent' })).priority).toMatch(/low, medium, high/);
  });

  it('rejects a status outside the defined options', () => {
    expect(validateTask(buildValues({ status: 'archived' })).status).toMatch(
      /todo, in-progress, done/
    );
  });

  it.each(['31-08-2026', '2026-13-01', '2026-02-30', 'tomorrow', '2026-8-3'])(
    'rejects the invalid due date %s',
    (dueDate) => {
      expect(validateTask(buildValues({ dueDate })).dueDate).toMatch(/not a valid date/i);
    }
  );

  it('accepts a leap day that exists', () => {
    expect(validateTask(buildValues({ dueDate: '2028-02-29' })).dueDate).toBeUndefined();
  });

  it('reports every invalid field at once', () => {
    const errors = validateTask({
      title: ' ',
      description: '',
      priority: 'nope',
      status: 'nope',
      dueDate: 'nope',
    });

    expect(Object.keys(errors).sort()).toEqual(['dueDate', 'priority', 'status', 'title']);
  });
});
