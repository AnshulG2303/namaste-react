// src/utils/restaurantMenuData.js

const restaurantMenuData = {
  restaurantInfo: {
    id: "462651",
    name: "Domino's Pizza",
    areaName: "Jahangirpuri",
    locality: "Rajan Babu Road",
    cuisines: ["Pizzas", "Italian", "Pastas", "Desserts"],
    costForTwo: "₹400 for two",
    avgRating: 4.4,
    totalRatings: "2.5K+",
    deliveryTime: "20-25 mins",
    distance: "1.0 km",
    discount: { header: "ITEMS", subHeader: "AT ₹69" },
    isOpen: true,
    imageId:
      "RX_THUMBNAIL/IMAGES/VENDOR/2025/8/8/ab95314d-7835-45dd-853a-25d9ad0e6350_462651.JPG",
  },

  menu: {
    categories: [
      {
        title: "Recommended",
        itemCards: [
          { id: "rec-101", name: "Margherita Pizza", description: "Classic delight with 100% real mozzarella cheese", price: "₹199", isVeg: true },
          { id: "rec-102", name: "Farmhouse Pizza", description: "Delightful combo of onion, capsicum, tomato & mushroom", price: "₹349", isVeg: true },
          { id: "rec-103", name: "Peppy Paneer Pizza", description: "Chunky paneer, crisp capsicum with spicy red paprika", price: "₹299", isVeg: true },
        ],
      },
      {
        title: "Veg Pizzas",
        itemCards: [
          { id: "veg-104", name: "Veg Extravaganza", description: "Loaded with golden corn, black olives, capsicum & extra cheese", price: "₹399", isVeg: true },
          { id: "veg-105", name: "Deluxe Veggie Pizza", description: "Onion, capsicum, grilled mushroom, paneer & black olives", price: "₹429", isVeg: true },
          { id: "veg-106", name: "Veggie Paradise", description: "Golden corn, capsicum & red paprika on a cheesy base", price: "₹349", isVeg: true },
          { id: "veg-107", name: "Mexican Green Wave", description: "Onion, capsicum, tomato & jalapeno with Mexican herbs", price: "₹379", isVeg: true },
        ],
      },
      {
        title: "Non-Veg Pizzas",
        itemCards: [
          { id: "non-108", name: "Chicken Dominator", description: "Loaded with double pepper barbecue chicken, peri-peri chicken & cheese", price: "₹499", isVeg: false },
          { id: "non-109", name: "Pepper Barbecue Chicken Pizza", description: "Pepper barbecue chicken & cheese on a thin crust base", price: "₹459", isVeg: false },
          { id: "non-110", name: "Chicken Golden Delight", description: "Golden corn, double cheese & juicy chicken toppings", price: "₹479", isVeg: false },
          { id: "non-111", name: "Chicken Fiesta Pizza", description: "Grilled chicken rashers, peri-peri chicken, capsicum & onion", price: "₹469", isVeg: false },
        ],
      },
      {
        title: "Sides & Beverages",
        itemCards: [
          { id: "side-112", name: "Cheese Burst Garlic Bread", description: "Soft bread filled with melted cheese & garlic seasoning", price: "₹169", isVeg: true },
          { id: "side-113", name: "Stuffed Garlic Breadsticks", description: "Breadsticks stuffed with mozzarella & sweet corn", price: "₹159", isVeg: true },
          { id: "side-114", name: "Coke 500ml", description: "Chilled Coca-Cola bottle (500ml)", price: "₹60", isVeg: true },
          { id: "side-115", name: "Pepsi 500ml", description: "Refreshing chilled Pepsi to complement your meal", price: "₹60", isVeg: true },
        ],
      },
      {
        title: "Desserts",
        itemCards: [
          { id: "des-116", name: "Choco Lava Cake", description: "Soft, warm chocolate cake with a gooey molten center", price: "₹119", isVeg: true },
          { id: "des-117", name: "Butterscotch Mousse Cake", description: "Rich butterscotch mousse layered with chocolate and cream", price: "₹129", isVeg: true },
          { id: "des-118", name: "Brownie Fantasy Cup", description: "Fudgy brownie topped with vanilla ice cream and chocolate syrup", price: "₹139", isVeg: true },
        ],
      },
    ],
  },
};

export default restaurantMenuData;
