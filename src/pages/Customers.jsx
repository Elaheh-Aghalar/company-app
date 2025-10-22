import React, { useState } from "react";
import "./Customers.css";

const Customers = () => {
  const [customers, setCustomers] = useState([
    { id: 1, name: "علی رضایی", type: "حقیقی", phone: "09121234567", code: "C001" },
    { id: 2, name: "شرکت بهار", type: "حقوقی", phone: "02122334455", code: "C002" },
  ]);

  const [newCustomer, setNewCustomer] = useState({
    type: "حقیقی",
    name: "",
    phone: "",
    code: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const handleAddCustomer = (e) => {
    e.preventDefault();
    if (isEditing) {
      setCustomers((prev) =>
        prev.map((c) => (c.id === editingId ? { ...newCustomer, id: editingId } : c))
      );
      setIsEditing(false);
      setEditingId(null);
    } else {
      setCustomers((prev) => [...prev, { ...newCustomer, id: Date.now() }]);
    }
    setNewCustomer({ type: "حقیقی", name: "", phone: "", code: "" });
  };

  const handleEdit = (customer) => {
    setNewCustomer(customer);
    setIsEditing(true);
    setEditingId(customer.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("آیا مطمئن هستید که می‌خواهید حذف کنید؟")) {
      setCustomers((prev) => prev.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="customers-container">
      <h2>مدیریت مشتری‌ها</h2>

      <form className="customer-form" onSubmit={handleAddCustomer}>
        <div className="form-group">
          <label>نوع مشتری:</label>
          <select
            value={newCustomer.type}
            onChange={(e) => setNewCustomer({ ...newCustomer, type: e.target.value })}
          >
            <option value="حقیقی">حقیقی</option>
            <option value="حقوقی">حقوقی</option>
          </select>
        </div>

        <div className="form-group">
          <label>{newCustomer.type === "حقیقی" ? "نام و نام خانوادگی:" : "نام شرکت:"}</label>
          <input
            type="text"
            value={newCustomer.name}
            onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label>شماره تماس:</label>
          <input
            type="text"
            value={newCustomer.phone}
            onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label>کد مشتری (اختیاری):</label>
          <input
            type="text"
            value={newCustomer.code}
            onChange={(e) => setNewCustomer({ ...newCustomer, code: e.target.value })}
          />
        </div>

        <button type="submit">{isEditing ? "ویرایش مشتری" : "افزودن مشتری"}</button>
      </form>

      <table className="customers-table">
        <thead>
          <tr>
            <th>نام</th>
            <th>نوع</th>
            <th>شماره تماس</th>
            <th>کد</th>
            <th>عملیات</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.type}</td>
              <td>{c.phone}</td>
              <td>{c.code}</td>
              <td>
                <button onClick={() => handleEdit(c)}>✏️</button>
                <button onClick={() => handleDelete(c.id)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Customers;