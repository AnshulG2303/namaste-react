import { useState } from "react";
import { LOGO_URL } from "../utils/constants";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import { useSelector } from "react-redux";


const Header = () => {
  const [btnNameReact, setbtnNameReact] = useState("Login");
  const onlineStatus = useOnlineStatus();
  const cartItems = useSelector((store) => store.cart.items);

  return (
    <header className="bg-linear-to-r from-green-50 via-yellow-50 to-pink-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center space-x-3">
          <Link to="/">
            <img
              src={LOGO_URL}
              alt="App Logo"
              className="w-20 sm:w-28 md:w-32 hover:scale-105 transition-transform duration-200"
            />
          </Link>
          <span className="text-2xl font-bold text-green-800 tracking-wide hidden sm:block">
            TastyTrail
          </span>
        </div>

        {/* Navigation Section */}
        <nav>
          <ul className="flex items-center space-x-6 text-gray-700 font-medium">
            <li className="text-sm sm:text-base">
              Online Status:{" "}
              <span className={onlineStatus ? "text-green-600" : "text-red-500"}>
                {onlineStatus ? "✅" : "❌"}
              </span>
            </li>

            <li>
              <Link
                to="/"
                className="hover:text-green-600 transition-colors duration-200"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/About"
                className="hover:text-green-600 transition-colors duration-200"
              >
                About Us
              </Link>
            </li>

            <li>
              <Link
                to="/Contact"
                className="hover:text-green-600 transition-colors duration-200"
              >
                Contact
              </Link>
            </li>

            <li>
              <Link
                to="/Grocery"
                className="hover:text-green-600 transition-colors duration-200"
              >
                Grocery
              </Link>
            </li>

            <li className="font-semibold text-lg">
              <Link
                to="/cart"
                className="hover:text-green-700 transition-colors duration-200"
              >
                🛒 Cart ({cartItems.length})
              </Link>
            </li>

            <li>
              <button
                onClick={() =>
                  setbtnNameReact(
                    btnNameReact === "Login" ? "Logout" : "Login"
                  )
                }
                className={`px-4 py-2 rounded-md text-white transition ${
                  btnNameReact === "Login"
                    ? "bg-green-500 hover:bg-green-600"
                    : "bg-red-500 hover:bg-red-600"
                }`}
              >
                {btnNameReact}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
