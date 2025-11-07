import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchFoods } from "../features/food/foodSlice";
import FoodCard from "../Components/FoodCard";

export default function HomePage() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.food);

  useEffect(() => {
    if (status === "idle") dispatch(fetchFoods());
  }, [dispatch, status]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Menu</h1>

      {status === "loading" && <p>Loading menu...</p>}
      {status === "failed" && <p>Failed to load menu.</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {items.map((it) => <FoodCard key={it.id} item={it} />)}
      </div>
    </div>
  );
}
