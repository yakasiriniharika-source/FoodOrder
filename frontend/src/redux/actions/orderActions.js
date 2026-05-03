import API from "../../utils/api";
import { orderRequest, orderSuccess, myOrdersSuccess, orderFail } from "../slices/orderSlice";

export const createCheckoutSession = (cartItems) => async (dispatch) => {
  const { data } = await API.post("/orders/checkout");
  window.location.href = data.url;
};

export const createOrder = (sessionId) => async (dispatch) => {
  dispatch(orderRequest());
  try {
    const { data } = await API.post("/orders/create", { sessionId });
    dispatch(orderSuccess(data.order));
  } catch (err) {
    dispatch(orderFail(err.response?.data?.message));
  }
};

export const myOrders = () => async (dispatch) => {
  dispatch(orderRequest());
  const { data } = await API.get("/orders/me");
  dispatch(myOrdersSuccess(data.orders));
};

export const getOrderDetails = (id) => async (dispatch) => {
  dispatch(orderRequest());
  const { data } = await API.get(`/orders/${id}`);
  dispatch(orderSuccess(data.order));
};