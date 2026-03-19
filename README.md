# Event Propagation Assignment

This project demonstrates DOM event bubbling in React and how `event.stopPropagation()` isolates nested click handlers.

## Learning Objectives

- Understand the lifecycle of a DOM event and the bubbling phase.
- Implement `event.stopPropagation()` inside a React functional component.
- Control UI feedback by isolating event handlers in nested JSX structures.

## Implementation

The app renders a nested structure:

- Outer clickable container with its own `onClick` handler.
- Inner button with a separate `onClick` handler.
- The inner handler calls `e.stopPropagation()` so clicks on the inner button do not trigger the outer handler.

## Validation Behavior

- Clicking the outer container shows only the outer message.
- Clicking the inner button shows only the inner message.
- The outer handler is blocked when the inner button is clicked.

## Tests

Automated tests are included with Vitest + React Testing Library.

- Normal cases: 3
- Edge cases: 5
- Total: 8 passing tests

The test suite validates:

- Correct bubbling behavior on nested elements.
- Correct blocking behavior using `stopPropagation()`.
- Consistent behavior across repeated and mixed interactions.

## Run The Project

```bash
npm install
npm run dev
```

## Run Tests

```bash
npm test -- --run
```

Optional interactive runner:

```bash
npm run test:ui
```

## Key Files

- `src/App.jsx`
- `src/NestedButtons.jsx`
- `src/NestedButtons.test.jsx`
- `vitest.config.js`
