// src/components/ItemList.js

import { useDispatch } from "react-redux";
import { addItem } from "../utils/cartSlice";
import { CDN_URL } from "../utils/constants";

const ItemList = ({ items }) => {
  const dispatch = useDispatch();

  const handleAddItem = (item) => {
    dispatch(addItem(item));
  };

  return (
    <div>
      {items.map((item, index) => {
        // Fallback safe key: combine id + index
        const key = item?.id || `${item?.name}-${index}`;

        return (
          <div
            key={key}
            className="p-4 border-b border-gray-200 flex justify-between items-start"
          >
            {/* Left Section */}
            <div className="w-8/12">
              <h3 className="font-semibold text-gray-800">{item.name}</h3>
              <p className="text-sm text-gray-600 mb-1">{item.price}</p>
              <p className="text-xs text-gray-500">{item.description}</p>
            </div>

            {/* Right Section */}
            <div className="w-3/12 relative flex flex-col items-center">
              {item.imageId && (
                <img
                  src={CDN_URL + item.imageId}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg mb-2 shadow-sm"
                />
              )}
              <button
                className="px-4 py-1 bg-green-500 text-white rounded-md text-sm hover:bg-green-600 shadow"
                onClick={() => handleAddItem(item)}
              >
                Add +
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ItemList;
