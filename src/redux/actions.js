export const addEntry = (entry) => async (dispatch) => {
  try {
    const response = await fetch(
      "https://inventory-storage-app-backend-student-neog.replit.app/add-to-store",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(entry),
      },
    );

    const data = await response.json();
    if (data.success === true) {
      dispatch({ type: "ADD_ENTRY_SUCCESS", payload: data.data });
    }
  } catch (error) {
    console.error("Error adding inventory", error);
  }
};

//Add Removed Items
export const addRemovedItems = (entry) => async (dispatch) => {
  try {
    const response = await fetch(
      "https://inventory-storage-app-backend-student-neog.replit.app/remove-from-store",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(entry),
      },
    );

    const data = await response.json();
    if (data.success === true) {
      dispatch({ type: "ADD_ENTRY_SUCCESS", payload: data.data });
    }
  } catch (error) {
    console.error("Error adding removed items", error);
  }
};

//Fetch Inventory
export const fetchInventory = () => async (dispatch) => {
  try {
    const response = await fetch(
      "https://inventory-storage-app-backend-student-neog.replit.app/storage-items",
    );

    const data = await response.json();
    if (data) {
      dispatch({ type: "FETCH_INVENTORY_SUCCESS", payload: data });
    }
  } catch (error) {
    console.error("Error fetching inventory", error);
  }
};

//Fetch Removed Items
export const fetchRemovedItems = () => async (dispatch) => {
  try {
    const response = await fetch(
      "https://inventory-storage-app-backend-student-neog.replit.app/dispatched-from-store",
    );

    const data = await response.json();
    if (data) {
      dispatch({ type: "FETCH_REMOVED_ITEMS_SUCCESS", payload: data });
    }
  } catch (error) {
    console.error("Error fetching removed Items", error);
  }
};

