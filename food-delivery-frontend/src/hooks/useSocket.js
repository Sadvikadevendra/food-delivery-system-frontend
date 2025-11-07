import { useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { useDispatch } from "react-redux";
import { setTrackingUpdate } from "../features/order/orderSlice";

export default function useSocket(orderId) {
  const socketRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!orderId) return;
    const token = localStorage.getItem("token");
    // include token for auth if backend expects it
    socketRef.current = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:8080", {
      auth: { token },
    });

    const socket = socketRef.current;

    socket.on("connect", () => {
      // join specific room for order
      socket.emit("joinOrder", { orderId });
    });

    // listen for updates
    socket.on("order:update", (payload) => {
      // payload example: { orderId, status, timestamp }
      dispatch(setTrackingUpdate(payload));
    });

    socket.on("disconnect", () => { /* handle disconnect */ });

    return () => {
      if (socket) {
        socket.emit("leaveOrder", { orderId });
        socket.disconnect();
      }
    };
  }, [orderId, dispatch]);
}
