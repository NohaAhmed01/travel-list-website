
export default function Stats({ items }) {
    if (!items.length)
      return (
        <p className="stats">
          <em>Start adding some items to your packing list 🚀</em>
        </p>
      );
    const packedItems = items.filter((p) => p.packed).length;
    const percent = Math.round((packedItems / items.length) * 100);
    return (
      <footer className="stats">
        <em>
          {percent === 100
            ? " You got everything! Ready to go ✈️ "
            : `You have ${items.length} items on your list 🫡 , you have already packed ${packedItems} (${percent}%)`}
        </em>
      </footer>
    );
  }
  