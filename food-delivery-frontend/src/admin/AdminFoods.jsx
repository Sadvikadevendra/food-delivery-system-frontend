import React, { useEffect, useState } from "react";
import API from "../api/axios";

/**
 * Simple Admin Foods manager:
 * - fetch list
 * - add new item
 * - edit existing
 * - delete
 *
 * Note: add server-side role check on backend
 */
export default function AdminFoods() {
  const [foods, setFoods] = useState([]);
  const [form, setForm] = useState({ id: null, name: "", price: 0, category: "", imageUrl: "" });

  const load = async () => {
    const res = await API.get("/food/all");
    setFoods(res.data.items || res.data);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (form.id) {
        await API.put(`/food/${form.id}`, form);
        alert("Updated");
      } else {
        await API.post("/food", form);
        alert("Created");
      }
      setForm({ id: null, name: "", price: 0, category: "", imageUrl: "" });
      load();
    } catch (err) { console.error(err); alert("Error"); }
  };

  const handleEdit = (f) => setForm({ id: f.id, name: f.name, price: f.price, category: f.category, imageUrl: f.imageUrl });
  const handleDelete = async (id) => { if (confirm("Delete?")) { await API.delete(`/food/${id}`); load(); } };

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-3">Admin - Manage Foods</h2>

      <form onSubmit={handleSubmit} className="space-y-2 mb-4">
        <input placeholder="Name" value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} required />
        <input type="number" placeholder="Price" value={form.price} onChange={(e)=>setForm({...form, price:Number(e.target.value)})} required />
        <input placeholder="Category" value={form.category} onChange={(e)=>setForm({...form, category:e.target.value})} />
        <input placeholder="Image URL" value={form.imageUrl} onChange={(e)=>setForm({...form, imageUrl:e.target.value})} />
        <button type="submit" className="px-3 py-1 bg-blue-600 text-white rounded">{form.id ? "Update" : "Add"}</button>
      </form>

      <div className="space-y-2">
        {foods.map(f => (
          <div key={f.id} className="flex items-center justify-between border p-2 rounded">
            <div><div className="font-medium">{f.name}</div><div className="text-sm">₹{f.price}</div></div>
            <div className="flex gap-2">
              <button onClick={()=>handleEdit(f)} className="px-2 py-1 bg-yellow-400 rounded">Edit</button>
              <button onClick={()=>handleDelete(f.id)} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
