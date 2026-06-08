import { useState } from "react";

export default function Form({ onAddItems }) {
    const [description, setDescription] = useState("");
    const [quantity, setQuantity] = useState(1);
  
    function handleSubmit(e) {
      e.preventDefault();
      if (!description) return;
      const newItem = {
        id: Date.now(),
        description: description,
        quantity: quantity,
        packed: false,
      };
      console.log(newItem);
      onAddItems(newItem);
  
      setDescription("");
      setQuantity(1);
    }
    return (
      <form className="add-form" onSubmit={handleSubmit}>
        <h3>What do you need for your trip? 👻 </h3>
        <select
          name="quantity"
          id="quantity"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        >
          {/* create an empty array of length 20,  the 2nd arg is the map function the underscore in (_,i) means ignore the element's value and the i is refering to its index */}
          {Array.from({ length: 20 }, (_, i) => (
            <option value={i + 1} key={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>
        <input
          type="text"
          name="itemName"
          id="itemName"
          placeholder="item.."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button>ADD</button>
      </form>
    );
  }