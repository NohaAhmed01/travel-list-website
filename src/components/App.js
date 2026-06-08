import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";

const initialItems = [
  { id: 1, description: "book", quantity: 2, packed: false },
  { id: 2, description: "apple", quantity: 12, packed: true },
  { id: 3, description: "Charger", quantity: 1, packed: false },
];

export default function App() {
  const [items, setItems] = useState(initialItems);

  function handleAddItems(item) {
    setItems((i) => [...i, item]);
  }
  function handleDeleteItem(item) {
    setItems(items.filter((f) => f.id !== item.id));
  }

  function handleCheckItem(item, checker) {
    setItems(
      items.map((c) => {
        if (c.id === item.id) return { ...c, packed: checker };
        else return c;
      }),
    );
    console.log(items);
  }

  function handleClearItems() {
    if (window.confirm("You Sure you want to delete all items?")) setItems([]);
  }

  return (
    <div className="App">
      <Logo />
      <Form onAddItems={handleAddItems} />
      <PackingList
        items={items}
        onDeleteItem={handleDeleteItem}
        onCheckItem={handleCheckItem}
        onClearItems={handleClearItems}
      />
      <Stats items={items} />
    </div>
  );
}
