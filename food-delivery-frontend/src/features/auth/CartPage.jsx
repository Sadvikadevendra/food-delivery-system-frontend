import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateQty, removeItem, clearCart } from "../Cart/CartSlice";
import API from "../../api/axios";

import { useNavigate } from "react-router-dom";

/**
 * Cart page shows items from redux cart slice.
 * Place order will call backend order API (example).
 */
export default function CartPage() {
  const items = useSelector((s) => s.cart.items);
  const total = useSelector((s) => s.cart.total);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    if (items.length === 0) return alert("Cart empty");
    try {
      // Build payload expected by backend
      const payload = {
        items: items.map(it => ({ foodId: it.id, qty: it.qty })),
        totalAmount: total,
        // add address/payment info as needed
      };
      const res = await API.post("/order/place", payload);
      // Assuming res.data contains order id
      dispatch(clearCart());
      alert("Order placed ✓");
      // navigate to order tracking (if backend returns id)
      if (res.data && res.data.id) navigate(`/order/${res.data.id}`);
      else navigate("/orders");
    } catch (err) {
      console.error(err);
      alert("Failed to place order");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2 className="text-xl font-semibold">Your Cart</h2>
      {items.length === 0 ? (
        <p className="mt-4">No items in cart.</p>
      ) : (
        <div>
          {items.map((it) => (
            <div key={it.id} className="flex items-center gap-4 border p-3 rounded my-2">
              <div className="flex-1">
                <div className="font-medium">{it.name}</div>
                <div className="text-sm">₹{it.price}</div>
              </div>

              <div className="flex items-center gap-2">
                <button onClick={() => dispatch(updateQty({ id: it.id, qty: Math.max(1, it.qty - 1) }))}>-</button>
                <span>{it.qty}</span>
                <button onClick={() => dispatch(updateQty({ id: it.id, qty: it.qty + 1 }))}>+</button>
              </div>

              <div className="ml-4">
                <button className="text-red-500" onClick={() => dispatch(removeItem(it.id))}>Remove</button>
              </div>
            </div>
          ))}

          <div className="mt-4">
            <h3 className="font-semibold">Total: ₹{total}</h3>
            <button onClick={handlePlaceOrder} className="mt-2 px-4 py-2 bg-green-600 text-white rounded">
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

