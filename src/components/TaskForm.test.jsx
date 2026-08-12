import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskForm from './TaskForm.jsx';

function renderForm() {
  const onSubmit = vi.fn();
  render(<TaskForm onSubmit={onSubmit} />);

  return { onSubmit, user: userEvent.setup() };
}

function titleInput() {
  return screen.getByLabelText('Task title');
}

describe('TaskForm', () => {
  it('gives every control an accessible label', () => {
    renderForm();

    expect(titleInput()).toBeInTheDocument();
    expect(screen.getByLabelText('Description')).toBeInTheDocument();
    expect(screen.getByLabelText('Priority')).toBeInTheDocument();
    expect(screen.getByLabelText('Status')).toBeInTheDocument();
    expect(screen.getByLabelText(/Due date/)).toBeInTheDocument();
  });

  it('does not submit and explains the problem when the title is missing', async () => {
    const { onSubmit, user } = renderForm();

    await user.click(screen.getByRole('button', { name: 'Add task' }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent(/Task title is required/);
  });

  it('does not submit when the title is only whitespace', async () => {
    const { onSubmit, user } = renderForm();

    await user.type(titleInput(), '    ');
    await user.click(screen.getByRole('button', { name: 'Add task' }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent(/Task title is required/);
  });

  it('associates the error with its field and does not rely on color alone', async () => {
    const { user } = renderForm();

    await user.click(screen.getByRole('button', { name: 'Add task' }));

    const input = titleInput();
    const error = screen.getByRole('alert');

    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input.getAttribute('aria-describedby')).toBe(error.id);
    expect(error).toHaveTextContent(/Error:/);
  });

  it('moves focus to the first invalid field on a failed submission', async () => {
    const { user } = renderForm();

    await user.click(screen.getByRole('button', { name: 'Add task' }));

    expect(titleInput()).toHaveFocus();
  });

  it('offers only the defined priority and status options', () => {
    renderForm();

    expect(
      Array.from(screen.getByLabelText('Priority').options).map((option) => option.value)
    ).toEqual(['low', 'medium', 'high']);
    expect(
      Array.from(screen.getByLabelText('Status').options).map((option) => option.value)
    ).toEqual(['todo', 'in-progress', 'done']);
  });

  it('discards a due date the date control cannot parse', async () => {
    const { onSubmit, user } = renderForm();

    await user.type(titleInput(), 'Review pull request');
    fireEvent.change(screen.getByLabelText(/Due date/), { target: { value: '2026-02-30' } });
    await user.click(screen.getByRole('button', { name: 'Add task' }));

    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ dueDate: '' }));
  });

  it('submits a valid task with trimmed text and then clears the form', async () => {
    const { onSubmit, user } = renderForm();

    await user.type(titleInput(), '  Ship the task form  ');
    await user.type(screen.getByLabelText('Description'), '  Add validation  ');
    await user.selectOptions(screen.getByLabelText('Priority'), 'high');
    await user.selectOptions(screen.getByLabelText('Status'), 'in-progress');
    await user.type(screen.getByLabelText(/Due date/), '2026-08-31');
    await user.click(screen.getByRole('button', { name: 'Add task' }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith({
      title: 'Ship the task form',
      description: 'Add validation',
      priority: 'high',
      status: 'in-progress',
      dueDate: '2026-08-31',
    });
    expect(titleInput()).toHaveValue('');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('can be completed and submitted with the keyboard alone', async () => {
    const { onSubmit, user } = renderForm();

    await user.tab();
    expect(titleInput()).toHaveFocus();

    await user.keyboard('Keyboard task{Enter}');

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Keyboard task', priority: 'medium', status: 'todo' })
    );
  });

  it('clears values and errors when reset', async () => {
    const { user } = renderForm();

    await user.click(screen.getByRole('button', { name: 'Add task' }));
    await user.type(titleInput(), 'Draft');
    await user.click(screen.getByRole('button', { name: 'Reset' }));

    expect(titleInput()).toHaveValue('');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
