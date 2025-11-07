import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import useSocket from "../hooks/useSocket";
import { useSelector, useDispatch } from "react-redux";
import { fetchOrderById } from "../features/order/orderSlice";
import dayjs from "dayjs";

export default function OrderTrackingPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const current = useSelector(s => s.order.current);
  const updates = useSelector(s => s.order.trackingUpdates[id]);

  useSocket(id);

  useEffect(() => { dispatch(fetchOrderById(id)); }, [dispatch, id]);

  const status = updates?.status || current?.status;

  return (
    <div className="p-4">
      <h2 className="text-xl mb-2">Tracking Order #{id}</h2>

      <div className="border p-4 rounded">
        <div className="mb-2">Status: <strong>{status || "Unknown"}</strong></div>
        <div className="text-sm text-gray-600">
          Last update: {updates?.timestamp ? dayjs(updates.timestamp).format("DD MMM, HH:mm") : (current?.updatedAt ? dayjs(current.updatedAt).format("DD MMM, HH:mm") : "—")}
        </div>

        {/* A simple timeline */}
        <ul className="mt-4 space-y-2">
          {["Placed","Accepted","Preparing","Out for delivery","Delivered"].map(s => (
            <li key={s} className={`p-2 rounded ${status === s ? "bg-green-100" : "bg-gray-50"}`}>
              {s} {status === s ? " ✅" : ""}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
