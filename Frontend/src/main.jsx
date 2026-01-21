import { StrictMode, useContext } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Cart from "./Components/Cart/Cart.jsx";
import Checkout from "./Components/Checkout/Checkout.jsx";
import Home from "./Components/Home/Home.jsx";
import ProductDesc from "./Components/Product-Details/ProductDesc.jsx";
import InputForm from "./Components/Admin/InputForm.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="" element={<Home></Home>} />
      <Route path="cart" element={<Cart></Cart>} />
      <Route path="check-out" element={<Checkout></Checkout>} />
      <Route path="product/:id" element={<ProductDesc />} />
      <Route path="input-form/" element={<InputForm />} />
    </Route>,
  ),
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
