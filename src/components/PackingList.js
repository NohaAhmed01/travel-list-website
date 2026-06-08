import { useState } from "react";
import Item from "./Item";

export default function PackingList({ items, onDeleteItem, onCheckItem, onClearItems }) {
    const [sort, setSort] = useState('input');
    let sortedItems;
    if(sort === 'input') sortedItems = items;
    else if(sort === 'description') sortedItems = [...items].sort((a,b) => a.description.localeCompare(b.description));
    else sortedItems = [...items].sort((a,b) => b.packed - a.packed)
  
    return (
      <div className="list">
        <ul>
          {sortedItems.map((i) => (
            <Item
              item={i}
              key={i.id}
              onDeleteItem={onDeleteItem}
              onCheckItem={onCheckItem}
            />
          ))}
        </ul>
  
        <div className="actions">
          <select name="sort" id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="input">Sort By Input Order</option>
            <option value="description">Sort By Description</option>
            <option value="packed">Sort By Packed Status</option>
          </select>
          <button onClick={() => onClearItems()}>Clear List</button>
        </div>
      </div>
    );
  }
  