# Far Away — Travel Packing List

A React app for planning what to pack before a trip. Add items with quantities, check them off as you pack, sort the list, and track your progress until you're ready to go.

## Features

- **Add items** — Enter an item name and quantity (1–20) to build your packing list
- **Mark as packed** — Check items off as you pack them; packed items appear struck through
- **Delete items** — Remove individual items or clear the entire list
- **Sort the list** — Order by input order, description, or packed status
- **Progress stats** — See how many items you've packed and your completion percentage

## Tech Stack

- [React](https://react.dev/) 19
- [Create React App](https://github.com/facebook/create-react-app)

## Project Structure

```
src/
├── components/
│   ├── App.js          # Main app state and layout
│   ├── Logo.js         # App header
│   ├── Form.js         # Add new items
│   ├── PackingList.js  # List, sorting, and clear actions
│   ├── Item.js         # Single list item (checkbox, label, delete)
│   └── Stats.js        # Packing progress footer
├── index.js
└── index.css
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page reloads when you make changes.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Run the app in development mode |
| `npm test` | Run the test runner in watch mode |
| `npm run build` | Build the app for production to the `build` folder |
| `npm run eject` | Eject from Create React App (one-way operation) |

## License

Private project.
