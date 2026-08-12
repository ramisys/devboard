# DevBoard — Claude Code Instructions

## Project Overview

DevBoard is a frontend-only developer-centric project management dashboard.

The application is being developed as an internship capstone project.

## Technology Stack

- React
- JavaScript
- Vite
- Git
- GitHub

## Development Principles

- Keep the application frontend-only during the current project scope.
- Prefer reusable React components.
- Keep components small and focused.
- Avoid unnecessary duplication.
- Use clear and descriptive names.
- Keep the project structure organized.
- Prioritize responsive design.
- Prioritize accessibility.
- Keep UI behavior predictable and consistent.

## Code Conventions

- Use functional React components.
- Use React hooks where appropriate.
- Use PascalCase for React component names.
- Use camelCase for variables and functions.
- Keep files focused on a single responsibility.
- Avoid unnecessary comments.
- Do not introduce dependencies without a clear reason.

## Git Conventions

Use Conventional Commits.

Examples:

- feat: add project dashboard
- fix: correct task filtering
- docs: update README
- refactor: simplify task card
- chore: update dependencies

## AI-Assisted Development

Before making significant changes:

1. Inspect the existing project structure.
2. Understand the relevant code.
3. Explain the proposed approach when appropriate.
4. Make the smallest reasonable change.
5. Check the result for errors.
6. Avoid modifying unrelated files.

Do not rewrite working code unnecessarily.


## Feature-Specific Rules

- Task forms must reject empty or whitespace-only required fields before submission.
- Form controls must have accessible labels, and validation errors must be programmatically associated with their corresponding fields.
- New interactive features must include automated tests covering valid behavior, validation failures, and important edge cases.
- Task collections must preserve previously created tasks instead of replacing the existing task.
- AI-generated changes must be verified by running the relevant test suite and production build before completion.
