// src/hooks/useRestaurantMenu.js
import { useEffect, useState } from "react";
import restaurantMenuData from "../utils/restaurantMenuData";

const useRestaurantMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);

  useEffect(() => {
    // simulate async fetch to mimic real API
    const timer = setTimeout(() => {
      setResInfo(restaurantMenuData);
    }, 500); // simulate small delay for shimmer/loading
    return () => clearTimeout(timer);
  }, [resId]);

  return resInfo;
};

export default useRestaurantMenu;
