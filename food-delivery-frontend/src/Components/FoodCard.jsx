import React from "react";
import { Button, Card, CardContent, CardMedia, Typography } from "@mui/material";
import { useDispatch } from "react-redux";
import { addItem } from "../features/Cart/CartSlice";

/**
 * Props:
 *  - item = { id, name, price, imageUrl, category, description }
 */
export default function FoodCard({ item }) {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addItem({ id: item.id, name: item.name, price: item.price, qty: 1 }));
  };

  return (
    <Card className="max-w-sm">
      {item.imageUrl && (
        <CardMedia component="img" height="140" image={item.imageUrl} alt={item.name} />
      )}
      <CardContent>
        <Typography variant="h6">{item.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          {item.description || item.category}
        </Typography>
        <div className="mt-2 flex items-center justify-between">
          <Typography variant="subtitle1">₹{item.price}</Typography>
          <Button variant="contained" size="small" onClick={handleAdd}>Add</Button>
        </div>
      </CardContent>
    </Card>
  );
}
