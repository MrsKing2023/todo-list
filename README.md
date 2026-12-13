# Suburwa's Todo List

A full-stack todo list application built with React, featuring user authentication, CRUD operations, filtering, sorting, and pagination — built as part of Code the Dream's React curriculum.

## Live Demo

<!-- Add your Vercel URL here once deployed, e.g.: -->
<!-- [View Live App](https://your-app.vercel.app) -->

## Features

- User authentication (login/logout) with protected routes
- Create, read, update, and delete todos
- Mark todos as complete/incomplete
- Filter todos by status (all/active/completed)
- Search todos by title
- Sort todos by field and order (ascending/descending)
- Pagination for large todo lists
- User profile page with completion statistics
- Responsive design (mobile, tablet, desktop)
- Accessible keyboard navigation with visible focus states
- Client-side form validation with length limits
- Secure error handling (no internal system details exposed)

## Technologies Used

- **React** – UI library
- **React Router** – client-side routing with protected routes
- **CSS Modules** – scoped component styling
- **useReducer / useContext** – state management
- **Fetch API** – data fetching with session/cookie-based authentication
- **Vite** – build tool and dev server

## Screenshots

![Login Page](./login-page.png)
![Todos Page](./todos-page.png)

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/MrsKing2023/todo-list.git
   cd todo-list
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the app at `http://localhost:5173` (or whatever port Vite shows in the terminal).

## Available Scripts

- `npm run dev` – runs the app in development mode
- `npm run build` – builds the app for production
- `npm run preview` – previews the production build locally
- `npm run lint` – runs the linter

## Design Decisions

- Used CSS Modules instead of a UI framework to keep bundle size small and styles scoped to individual components, avoiding class name collisions.
- Built a reusable design system with CSS custom properties (colors, spacing, typography) defined once in `index.css` for consistency across the app.
- Used `useSearchParams` to store filter/sort/pagination state in the URL, so views are bookmarkable and shareable.
- Used optimistic UI updates for todo toggling/editing, with rollback on failure, to make the app feel responsive.
- Generalized error messages shown to users (instead of raw server error text) to avoid exposing internal system details.

## Future Improvements

- Add dark mode support
- Add drag-and-drop reordering of todos
- Add due dates and reminders
- Add unit and integration tests

## License

This project was created for educational purposes as part of the Code the Dream React curriculum.

## Contact

https://github.com/MrsKing2023