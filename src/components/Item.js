export default function Item({ item, onDeleteItem, onCheckItem }) {
    return (
      <li>
        <input
          type="checkbox"
          name="check"
          id="check"
          onChange={(e) => onCheckItem(item, e.target.checked)}
          checked={item.packed}
        />
        <span style={item.packed ? { textDecoration: "line-through" } : {}}>
          {item.quantity + " " + item.description}
        </span>
        <button onClick={() => onDeleteItem(item)}>❌</button>
      </li>
    );
  }