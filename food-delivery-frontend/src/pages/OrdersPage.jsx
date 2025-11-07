import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserOrders } from "../features/order/orderSlice";
import { useNavigate } from "react-router-dom";

export default function OrdersPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const orders = useSelector((s) => s.order.orders);

  useEffect(() => { dispatch(fetchUserOrders()); }, [dispatch]);

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">My Orders</h2>
      {orders.length === 0 ? <p>No orders yet.</p> : (
        <div className="space-y-3">
          {orders.map(o => (
            <div key={o.id} className="border p-3 rounded flex justify-between items-center">
              <div>
                <div className="font-medium">Order #{o.id}</div>
                <div className="text-sm">Total: ₹{o.totalAmount}</div>
                <div className="text-sm">Status: {o.status}</div>
              </div>
              <div>
                <button onClick={() => navigate(`/order/${o.id}`)} className="px-3 py-1 bg-blue-600 text-white rounded">
                  Track
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
