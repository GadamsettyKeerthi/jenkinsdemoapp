import React, { useState } from "react";
import "./app.css";

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", quantity: "", cost: "" });
  const [editId, setEditId] = useState(null); // track which item is being edited

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Add or Update item
  const addOrUpdateItem = () => {
    if (!form.name || !form.quantity || !form.cost)
      return alert("Fill all fields!");

    if (editId) {
      // update mode
      setItems(
        items.map((item) =>
          item.id === editId ? { ...form, id: editId } : item
        )
      );
      setEditId(null); // reset edit mode
    } else {
      // add mode
      setItems([...items, { ...form, id: Date.now() }]);
    }

    // clear form after save
    setForm({ name: "", quantity: "", cost: "" });
  };

  // Delete item
  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
    if (id === editId) setEditId(null); // cancel edit if deleting same row
  };

  // Start editing item
  const updateItem = (id) => {
    const item = items.find((i) => i.id === id);
    setForm({ name: item.name, quantity: item.quantity, cost: item.cost });
    setEditId(id);
  };

  return (
    <div style={{ margin: "20px", fontFamily: "Arial" }}>
      <h1>TrackMyStock</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="name"
          placeholder="Item Name"
          value={form.name}
          onChange={handleChange}
          style={{ margin: "5px", padding: "8px" }}
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
          style={{ margin: "5px", padding: "8px" }}
        />
        <input
          type="number"
          name="cost"
          placeholder="Cost"
          value={form.cost}
          onChange={handleChange}
          style={{ margin: "5px", padding: "8px" }}
        />
        <button
          onClick={addOrUpdateItem}
          className={editId ? "btn-update" : "btn-add"}
          style={{ marginLeft: "10px" }}
        >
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
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No items added yet
              </td>
            </tr>
          ) : (
            items.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>{item.cost}</td>
                <td>
                  <button
                    onClick={() => updateItem(item.id)}
                    className="btn-update"
                    style={{ marginRight: "10px" }}
                  >
                    Update
                  </button>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="btn-delete"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
