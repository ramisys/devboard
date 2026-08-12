# AI-Assisted Development Workflow

## Feature

This experiment compared two AI-assisted development approaches while building a Task Form for DevBoard. The feature includes task title, description, priority, status, and due date.

## Round One: Vague Prompt

The first round used only the prompt: “Create a task form for DevBoard.” The AI completed the feature in 2 minutes and 27 seconds. The resulting form had labels for its inputs, rejected a missing or whitespace-only title, allowed an optional description, and supported To Do, In Progress, and Done statuses.

However, the implementation was limited. It did not include a due date, had minimal styling, and stored only the last created task. Creating a new task therefore replaced the previous task. This was the main AI mistake I caught during review.

## Round Two: Precise Prompt

The second round used a fresh branch and a detailed prompt containing requirements, constraints, accessibility expectations, edge cases, and a verification workflow. The AI took 4 minutes and 25 seconds.

The resulting implementation added a due date, improved the task display, preserved previously created tasks, and provided a better validation message. More importantly, the implementation was divided into reusable and focused parts, including `FormField.jsx`, `constants/task.js`, and `utils/validateTask.js`.

Round Two also added automated testing. The final test run passed all 23 tests across two test files, and the production build completed successfully with `npm run build`.

## Comparison

The precise workflow required 1 minute and 58 seconds more AI generation time, but it produced a substantially more verified implementation. Round One mainly relied on basic manual behavior, while Round Two tested required fields, whitespace-only titles, invalid dates, valid submissions, accessibility labels, error association, focus management, and keyboard interaction.

Accessibility was also more explicitly addressed in Round Two through `aria-invalid`, `aria-describedby`, accessible labels, and automated accessibility-related tests.

## Lessons Learned

The experiment showed that AI speed alone is not a useful measure of development efficiency. A vague prompt allowed the AI to make important assumptions, particularly about task storage and feature completeness. A precise specification reduced ambiguity and encouraged the AI to implement, test, build, and verify the result.

For future DevBoard development, I will use an explore-plan-code-verify workflow: inspect the repository first, provide explicit requirements and edge cases, make focused changes, write tests, run verification commands, and review the final diff before accepting AI-generated work.
