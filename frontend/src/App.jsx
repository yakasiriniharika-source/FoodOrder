import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Header from "./components/layout/Header";
import Home from "./components/Home";
import Restaurant from "./components/Restaurant";
import Menu from "./components/Menu";
import Cart from "./components/cart/Cart";
import Login from "./components/user/Login";
import Register from "./components/user/Register";
import Profile from "./components/user/Profile";
import UpdateProfile from "./components/user/UpdateProfile";
import ForgotPassword from "./components/user/ForgotPassword";
import NewPassword from "./components/user/NewPassword";
import ListOrders from "./components/order/ListOrders";
import OrderDetails from "./components/order/OrderDetails";
import OrderSuccess from "./components/cart/OrderSuccess";

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search/:keyword" element={<Home />} />
          <Route path="/eats/stores/:id" element={<Restaurant />} /> {/* ✅ ADDED: missing route */}
          <Route path="/eats/stores/:id/menus" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/users/login" element={<Login />} />
          <Route path="/users/register" element={<Register />} />
          <Route path="/users/me" element={<Profile />} />
          <Route path="/users/me/update" element={<UpdateProfile />} />
          <Route path="/users/forgotPassword" element={<ForgotPassword />} />
          <Route path="/users/resetPassword/:token" element={<NewPassword />} />
          <Route path="/eats/orders/me/myOrders" element={<ListOrders />} />
          <Route path="/eats/orders/:id" element={<OrderDetails />} />
          <Route path="/eats/order/success" element={<OrderSuccess />} />
        </Routes>
        <ToastContainer />
      </Router>
    </Provider>
  );
}

export default App;