import { useDispatch, useSelector } from "react-redux";
import { fetchRemovedItems } from "../redux/actions";
import { useEffect } from "react";

const RemovedItemsPage = () => {
  const dispatch = useDispatch();
  const removedItems = useSelector((state) => state.removedItems);

  const totalRemovedItems = removedItems.reduce((acc, curr) => curr.itemQuantity + acc, 0);

  useEffect(() => {
    dispatch(fetchRemovedItems());
  }, []);

  return (
    <div>
      <h1>Removed Items from Inventory</h1>
      <ul>
        {removedItems.map((item, index) => (
          <li key={index}>
            {item.itemName}: ${item.itemQuantity}
          </li>
        ))}
      </ul>
      <h3>Total Removed Items : {totalRemovedItems}</h3>
    </div>
  );
};

export default RemovedItemsPage;
