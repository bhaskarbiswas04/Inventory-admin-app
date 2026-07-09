import { useDispatch, useSelector } from "react-redux";
import { fetchInventory, fetchRemovedItems } from "../redux/actions";
import { useEffect } from "react";

const RemainingItemsPage = () => {
  const dispatch = useDispatch();

  const inventory = useSelector((state) => state.inventory);
  const removedItems = useSelector((state) => state.removedItems);

  const totalInventory = inventory.reduce((acc, curr) => curr.itemQuantity + acc, 0);
  const totalRemovedItems = removedItems.reduce((acc, curr) => curr.itemQuantity + acc, 0);
  

  const totalRemainingItems = totalInventory - totalRemovedItems;

  useEffect(() => {
    dispatch(fetchInventory());
  }, []);

  useEffect(() => {
    dispatch(fetchRemovedItems());
  }, []);

  return (
    <div>
      <h1>Remaining Items in Inventory</h1>

      <h3>Inventory Total : {totalRemainingItems}</h3>
    </div>
  );
};

export default RemainingItemsPage;
