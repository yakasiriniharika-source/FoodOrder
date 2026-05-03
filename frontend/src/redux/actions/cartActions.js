import API from "../../utils/api";
import { cartRequest, cartSuccess, cartFail } from "../slices/cartSlice";

export const addItemToCart = (foodItemId, restaurantId, quantity) => async (dispatch) => {
  try {
    // ✅ FIX: removed userId from body — backend now reads it from JWT via req.user._id
    const { data } = await API.post("/cart/add-to-cart", {
      foodItemId,
      restaurantId,
      quantity,
    });
    dispatch(cartSuccess(data.cart));
  } catch (error) {
    dispatch(cartFail(error.response?.data?.message || "Failed to add item"));
  }
};

export const fetchCartItems = () => async (dispatch, getState) => {
  // ✅ FIX: guard — only fetch if user is logged in to avoid 401 on page load
  const { user } = getState().user;
  if (!user) return;

  dispatch(cartRequest());
  try {
    const { data } = await API.get("/cart/get-cart");
    dispatch(cartSuccess(data.data));
  } catch (error) {
    dispatch(cartFail(error.response?.data?.message || "Failed to fetch cart"));
  }
};

export const updateCartQuantity = (foodItemId, quantity) => async (dispatch) => {
  try {
    // ✅ FIX: removed userId from body
    const { data } = await API.post("/cart/update-cart-item", {
      foodItemId,
      quantity,
    });
    dispatch(cartSuccess(data.cart));
  } catch (error) {
    dispatch(cartFail(error.response?.data?.message || "Failed to update cart"));
  }
};

export const removeItemFromCart = (foodItemId) => async (dispatch) => {
  try {
    // ✅ FIX: removed userId from body
    const { data } = await API.delete("/cart/delete-cart-item", {
      data: { foodItemId },
    });
    if (data.message === "Cart deleted") {
      dispatch(cartSuccess({ items: [], restaurant: {} }));
    } else {
      dispatch(cartSuccess(data.cart));
    }
  } catch (error) {
    dispatch(cartFail(error.response?.data?.message || "Failed to remove item"));
  }
};