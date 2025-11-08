import React,{lazy,Suspense} from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Error from "./components/Error";
import RestaurantMenu from "./components/RestaurantMenu";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Cart from "./components/Cart";


const Grocery = lazy(() => import("./components/Grocery"));
const AppLayout = () => {
    return (
    <Provider store={appStore}>
        <div className="app">
            <Header />
            <Outlet />
        </div>
    </Provider>
    );
};

const appRouter = createBrowserRouter([
    {
        path: "/",
        element:<AppLayout />,
        errorElement:<Error />,
        children:[{
            path: "/",
            element:<Body />,
            },
            {
            path: "/Contact",
            element:<Contact />,
            },
            {
            path: "/About",
            element:<About />,
            },
            {
                path: "/Grocery",
                element: (
                    <Suspense fallback = {<h1>Loading......</h1>}>
                        <Grocery />
                    </Suspense>
                ),
            },
            {
                path: "/restaurants/:resId",
                element: <RestaurantMenu />,
            },
            {
                path: "/cart",
                element: <Cart />,
            },]
    },
])
const root = ReactDOM.createRoot(document.getElementById("root"));
console.log(parent);
root.render(<RouterProvider router={appRouter}/>);