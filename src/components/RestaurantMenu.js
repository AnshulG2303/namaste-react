import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu"; 
import RestaurantCategory from "./RestaurantCategory";
import { useState } from "react";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const resInfo = useRestaurantMenu(resId);
  const [showIndex, setShowIndex] = useState(null);

  if (!resInfo) return <Shimmer />;

  // ✅ Correct destructuring from your static data
  const { restaurantInfo, menu } = resInfo;
  const { name, cuisines, costForTwo, avgRating } = restaurantInfo;

  // ✅ use menu.categories safely
  const categories = menu?.categories || [];

  return (
    <div className="text-center p-6">
      <h1 className="font-bold my-4 text-2xl">{name}</h1>
      <p className="text-lg text-gray-700">
        {cuisines.join(", ")} • {costForTwo} • ⭐ {avgRating}
      </p>

      {/* ✅ Render category accordions */}
      {categories.map((category, index) => (
        <RestaurantCategory
          key={category.title}
          data={category}
          showItems={index === showIndex}
          setShowIndex={() => setShowIndex(index)}
        />
      ))}
    </div>
  );
};

export default RestaurantMenu;
