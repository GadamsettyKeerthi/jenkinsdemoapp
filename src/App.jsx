import React, { useState, useEffect } from "react";
import "./app.css";

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", quantity: "", cost: "" });
  const [editId, setEditId] = useState(null);

  // 🔹 Fetch items from backend when app starts
  useEffect(() => {
    fetch("http://localhost:9090/api/items")
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.error("Error fetching items:", err));
  }, []);

  // Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Add or Update
  const addOrUpdateItem = () => {
    if (!form.name || !form.quantity || !form.cost) return alert("Fill all fields!");

    if (editId) {
      // 🔹 PUT update
      fetch(`http://localhost:9090/api/items/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, id: editId }),
      })
        .then(() => {
          setItems(items.map((item) => (item.id === editId ? { ...form, id: editId } : item)));
          setEditId(null);
          setForm({ name: "", quantity: "", cost: "" });
        });
    } else {
      // 🔹 POST add
      fetch("http://localhost:9090/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
        .then((res) => res.json())
        .then((newItem) => {
          setItems([...items, newItem]);
          setForm({ name: "", quantity: "", cost: "" });
        });
    }
  };

  // Delete
  const deleteItem = (id) => {
    fetch(`http://localhost:9090/api/items/${id}`, { method: "DELETE" })
      .then(() => setItems(items.filter((item) => item.id !== id)));
  };

  // Start editing
  const updateItem = (id) => {
    const item = items.find((i) => i.id === id);
    setForm({ name: item.name, quantity: item.quantity, cost: item.cost });
    setEditId(id);
  };

  return (
    <div style={{ margin: "20px", fontFamily: "Arial" }}>
      <h1>TrackMyStock</h1>
      <div style={{ marginBottom: "20px" }}>
        <input type="text" name="name" placeholder="Item Name" value={form.name} onChange={handleChange} />
        <input type="number" name="quantity" placeholder="Quantity" value={form.quantity} onChange={handleChange} />
        <input type="number" name="cost" placeholder="Cost" value={form.cost} onChange={handleChange} />
        <button onClick={addOrUpdateItem} className={editId ? "btn-update" : "btn-add"}>
          {editId ? "Update Item" : "Add Item"}
        </button>
      </div>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th>Item Name</th>
            <th>Quantity</th>
            <th>Cost</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr><td colSpan="4" style={{ textAlign: "center" }}>No items yet</td></tr>
          ) : (
            items.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>{item.cost}</td>
                <td>
                  <button onClick={() => updateItem(item.id)} className="btn-update">Update</button>
                  <button onClick={() => deleteItem(item.id)} className="btn-delete">Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
