import { useState } from "react";
// import { useDispatch } from "react-redux";
// import { addEntry, addExpense } from "../redux/actions";

function AddNewItem() {
//   const dispatch = useDispatch();
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [entryType, setEntryType] = useState("Income");

  const handleAddEntry = (e) => {
    e.preventDefault();

    // if (entryType === "income") {
    //   dispatch(
    //     addEntry({
    //       itemName,
    //       quantity: parseFloat(quantity),
    //       entryType,
    //     }),
    //   );
    // } else {
    //   dispatch(
    //     addExpense({
    //       itemName,
    //       quantity: parseFloat(quantity),
    //       entryType,
    //     }),
    //   );
    // }

    setItemName("");
    setQuantity("");
    setEntryType("Add to storage");
  };

  return (
    <div>
      <h3>New Entry</h3>
      <form>
        <input
          type="text"
          placeholder="Description"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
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
