// src/components/RestaurantCategory.js

import { useDispatch } from "react-redux";
import { addItem } from "../utils/cartSlice";

const RestaurantCategory = ({ data, showItems, setShowIndex }) => {
    // ✅ Safely destructure
    const title = data?.title || "Untitled";
    const itemCards = data?.itemCards || [];
   const dispatch = useDispatch();
    const handleAddItem = (item) => {
    dispatch(addItem(item));
  };

    return (
      <div className="bg-gray-100 shadow-md p-4 m-4 rounded-lg text-left">
        {/* Category Header */}
        <div
          className="flex justify-between items-center cursor-pointer"
          onClick={setShowIndex}
        >
          <h2 className="font-semibold text-lg">{title}</h2>
          <span>{showItems ? "▲" : "▼"}</span>
        </div>
  
        {/* Menu Items */}
        {showItems && itemCards.length > 0 && (
          <div className="pl-4 mt-2">
           {itemCards.map((item) => (
            <div
                key={item.id}
                className="border-b border-gray-300 py-3 flex justify-between items-center"
            >
                {/* Left Section: Item Name + Description */}
                <div className="flex-1 pr-4">
                <h3 className="font-medium text-gray-800">{item.name}</h3>
                <p className="text-sm text-gray-600 leading-tight">{item.description}</p>
                </div>

                {/* Right Section: Price + Add Button */}
                <div className="flex flex-col items-center justify-center min-w-[100px]">
                <span className="font-semibold text-gray-800 mb-2 text-right">
                    {item.price}
                </span>
                <button
                    onClick={() => handleAddItem(item)}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-md text-sm"
                >
                    Add +
                </button>
            </div>
  </div>
))}
          </div>
        )}
  
        {/* Empty fallback */}
        {showItems && itemCards.length === 0 && (
          <p className="text-gray-500 pl-4 mt-2">No items available</p>
        )}
      </div>
    );
  };
  
  export default RestaurantCategory;
  