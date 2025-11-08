// src/components/Cart.js
import { useSelector, useDispatch } from "react-redux";
import { clearCart, removeItem, addItem } from "../utils/cartSlice";
import ItemList from "./ItemList";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((store) => store.cart.items);

  const totalAmount = cartItems.reduce((acc, item) => {
    const price = parseInt(item.price.replace("₹", "")) || 0;
    return acc + price * item.quantity;
  }, 0);

  const handleClearCart = () => dispatch(clearCart());

  return (
    <div className="w-6/12 mx-auto my-10 p-6 bg-gray-50 shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold text-center mb-4">🛒 Cart</h1>

      {cartItems.length === 0 ? (
        <h2 className="text-center text-gray-500">Your cart is empty.</h2>
      ) : (
        <>
          {cartItems.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="flex justify-between items-center border-b py-3"
            >
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-gray-600 text-sm">{item.price}</p>
                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  onClick={() => dispatch(removeItem(item))}
                >
                  −
                </button>
                <button
                  className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                  onClick={() => dispatch(addItem(item))}
                >
                  +
                </button>
              </div>
            </div>
          ))}

          <div className="flex justify-between mt-6 text-lg font-semibold">
            <span>Total:</span>
            <span>₹{totalAmount}</span>
          </div>

          <button
            className="mt-6 w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition"
            onClick={handleClearCart}
          >
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
