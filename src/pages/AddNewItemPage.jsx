import { useState } from "react";
import { useDispatch } from "react-redux";
import { addEntry, addRemovedItems } from "../redux/actions";

function AddNewItem() {
  const dispatch = useDispatch();
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [entryType, setEntryType] = useState("Income");

  const handleAddEntry = (e) => {
    e.preventDefault();

    if (entryType === "addToStorage") {
      dispatch(
        addEntry({
          itemName,
          quantity: parseFloat(quantity),
          entryType,
        }),
      );
    } else {
      dispatch(
        addRemovedItems({
          itemName,
          quantity: parseFloat(quantity),
          entryType,
        }),
      );
    }

    setItemName("");
    setQuantity("");
    setEntryType("addToStorage");
  };

  return (
    <div>
      <h3>New Entry</h3>
      <form>
        <input
          type="text"
          placeholder="Item Name"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <select
          value={entryType}
          onChange={(e) => setEntryType(e.target.value)}
        >
          <option value="addToStorage">Add to storage</option>
          <option value="removeFromStorage">Remove from storage</option>
        </select>
        <button type="submit" onClick={handleAddEntry}>
          Add Item Data
        </button>
      </form>
    </div>
  );
}

export default AddNewItem;
