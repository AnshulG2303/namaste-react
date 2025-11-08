import RestaurantCard, { withPromotedLabel } from "./RestaurantCard";
import Shimmer from "./Shimmer";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import RestaurantsData from "./restaurantData"; // ✅ make sure file name matches

const Body = () => {
  const [listOfRestaurant, setListOfRestaurant] = useState([]);
  const [filteredRestaurant, setFilteredRestaurant] = useState([]);
  const [searchText, setSearchText] = useState("");

  const RestaurantCardPromoted = withPromotedLabel(RestaurantCard);

  // ✅ Load mock data
  useEffect(() => {
    console.log("Loaded restaurant data:", RestaurantsData);
    setListOfRestaurant(RestaurantsData.restaurants || []);
    setFilteredRestaurant(RestaurantsData.restaurants || []);
  }, []);

  // ✅ Handle offline state
  const onlineStatus = useOnlineStatus();
  if (!onlineStatus)
    return (
      <h1 className="text-center mt-10 text-xl text-red-600">
        Looks like you're Offline! Please ensure a valid Wi-Fi connection.
      </h1>
    );

  // ✅ Loading shimmer
  if (listOfRestaurant.length === 0) return <Shimmer />;

  return (
    <div className="body bg-gray-50 min-h-screen">
      {/* 🔍 Search + Filter */}
      <div className="filter flex flex-wrap items-center justify-between p-6 bg-white shadow-md rounded-lg m-4">
        {/* Search Bar */}
        <div className="search flex items-center w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search restaurant..."
            className="border border-gray-400 rounded-md px-3 py-2 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-green-400"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button
            className="px-4 py-2 bg-green-100 rounded-lg ml-2 hover:bg-green-200 transition"
            onClick={() => {
              const filtered = listOfRestaurant.filter((res) =>
                res.name.toLowerCase().includes(searchText.toLowerCase())
              );
              setFilteredRestaurant(filtered);
            }}
          >
            Search
          </button>
        </div>

        {/* ⭐ Top Rated Filter */}
        <button
          className="px-4 py-2 bg-gray-100 rounded-lg mt-4 sm:mt-0 hover:bg-gray-200 transition"
          onClick={() => {
            const topRated = listOfRestaurant.filter(
              (res) => res.avgRating > 4.6
            );
            setFilteredRestaurant(topRated);
          }}
        >
          ⭐ Top Rated
        </button>
      </div>

      {/* 🧱 Restaurant Cards */}
      <div className="flex flex-wrap justify-center gap-4 p-4">
        {Array.isArray(filteredRestaurant) &&
          filteredRestaurant.map((restaurant, index) => (
            <Link
              key={`${restaurant.id}-${index}`} // ✅ unique key fix
              to={`/restaurants/${restaurant.id}`}
              className="transition-transform transform hover:scale-105"
            >
              {/* ✅ Show promoted card only if marked promoted */}
              {restaurant.isOpen ? (
                <RestaurantCardPromoted resData={restaurant} />
              ) : (
                <RestaurantCard resData={restaurant} />
              )}
            </Link>
          ))}
      </div>
    </div>
  );
};

export default Body;
