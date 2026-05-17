import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./components/Home";
import { Cart } from "./components/Cart";
import { Checkout } from "./components/Checkout";
import { Payment } from "./components/Payment";
import { Confirmation } from "./components/Confirmation";
import { Login } from "./components/Login";
import { Register } from "./components/Register";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "cart", Component: Cart },
      { path: "checkout", Component: Checkout },
      { path: "payment", Component: Payment },
      { path: "confirmation", Component: Confirmation },
      { path: "login", Component: Login },
      { path: "register", Component: Register },
    ],
  },
]);
