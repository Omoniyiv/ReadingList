# Reading List

A lightweight React application for keeping track of books you want to read. Add a title and author, view the complete list, and remove books you no longer need.

Your reading list is saved in browser `localStorage`, so it remains available after refreshing or reopening the app in the same browser.

## Features

- Add books with a title and author
- Display the total number of books in the list
- Remove books individually
- Keep the list after page refreshes
- Responsive, centered interface
- Empty-state message when no books have been added

## Tech Stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [React Context](https://react.dev/learn/passing-data-deeply-with-context)
- [React Reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer)
- [UUID](https://github.com/uuidjs/uuid)
- CSS
- ESLint

## Getting Started

### Prerequisites

- Node.js `20.19+` or `22.12+`
- npm

You can verify your Node.js and npm installations with:

```bash
node --version
npm --version
```

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Omoniyiv/ReadingList.git
cd ReadingList
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local URL printed by Vite, usually:

```text
http://localhost:5173
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot module replacement |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Serve the production build locally for testing |
| `npm run lint` | Run ESLint across the project |

## How It Works

The app uses React Context to share book state and dispatch functions between components. A reducer handles add and remove operations.

- `src/App.jsx` combines the context provider and main UI components.
- `src/contexts/BookContext.jsx` creates the context, initializes state from `localStorage`, and persists state changes.
- `src/reducers/bookReducer.jsx` processes `ADD_BOOK` and `REMOVE_BOOK` actions.
- `src/components/Navbar.jsx` displays the application title and book count.
- `src/components/BookForm.jsx` provides the title and author form.
- `src/components/BookList.jsx` renders the saved books or an empty-state message.
- `src/components/BookDetails.jsx` renders one book and its remove action.

### Data Storage

Books are stored in the browser under the `books` key:

```text
localStorage["books"]
```

The saved value is a JSON array of objects with this shape:

```json
{
  "id": "generated-uuid",
  "title": "Book title",
  "author": "Author name"
}
```

The list is not synchronized across devices or browsers. Clearing the site's browser data or localStorage will remove the saved list.

## Project Structure

```text
ReadingList/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── BookDetails.jsx
│   │   ├── BookForm.jsx
│   │   ├── BookList.jsx
│   │   └── Navbar.jsx
│   ├── contexts/
│   │   └── BookContext.jsx
│   ├── reducers/
│   │   └── bookReducer.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Production Build

Generate the production bundle:

```bash
npm run build
```

The generated files will be in `dist/`. Test the built app locally with:

```bash
npm run preview
```

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:

```bash
git checkout -b feature/your-feature
```

3. Make your changes and verify them:

```bash
npm run lint
npm run build
```

4. Commit and push your branch.
5. Open a pull request.
