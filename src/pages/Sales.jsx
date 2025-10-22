import React, { useState } from "react";
import "./Sales.css";

const Sales = () => {
  const [sales, setSales] = useState([
    {
      customer: "شرکت الف",
      product: "محصول نمونه ۱",
      quantity: 3,
      serial: "A123",
      date: "2025-10-18",
    },
  ]);

  const [newSale, setNewSale] = useState({
    customer: "",
    product: "",
    quantity: "",
    serial: "",
    date: "",
  });

  const [searchTerm, setSearchTerm] = useState("");

  const handleAddSale = (e) => {
    e.preventDefault();
    if (!newSale.customer || !newSale.product || !newSale.quantity || !newSale.date) return;

    setSales([...sales, newSale]);
    setNewSale({ customer: "", product: "", quantity: "", serial: "", date: "" });
  };

  const filteredSales = sales.filter(
    (sale) =>
      sale.customer.includes(searchTerm) ||
      sale.product.includes(searchTerm) ||
      sale.serial.includes(searchTerm)
  );

  return (
    <div className="sales-container">
      <div className="sales-header">
        <h2>ثبت فروش</h2>
      </div>

      <form className="sales-form" onSubmit={handleAddSale}>
        <label>انتخاب مشتری:</label>
        <input
          type="text"
          placeholder="نام مشتری..."
          value={newSale.customer}
          onChange={(e) => setNewSale({ ...newSale, customer: e.target.value })}
          required
        />

        <label>انتخاب محصول:</label>
        <input
          type="text"
          placeholder="نام محصول..."
          value={newSale.product}
          onChange={(e) => setNewSale({ ...newSale, product: e.target.value })}
          required
        />

        <label>تعداد فروخته شده:</label>
        <input
          type="number"
          value={newSale.quantity}
          onChange={(e) => setNewSale({ ...newSale, quantity: e.target.value })}
          required
        />

        <label>سریال محصول (اختیاری):</label>
        <input
          type="text"
          value={newSale.serial}
          onChange={(e) => setNewSale({ ...newSale, serial: e.target.value })}
        />

        <label>تاریخ فروش:</label>
        <input
          type="date"
          value={newSale.date}
          onChange={(e) => setNewSale({ ...newSale, date: e.target.value })}
          required
        />

        <button type="submit" className="submit-btn">
          ثبت فروش
        </button>
      </form>

      <div className="sales-search">
        <input
          type="text"
          placeholder="جستجو بر اساس مشتری، محصول یا سریال..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <table className="sales-table">
        <thead>
          <tr>
            <th>مشتری</th>
            <th>محصول</th>
            <th>تعداد</th>
            <th>سریال</th>
            <th>تاریخ فروش</th>
          </tr>
        </thead>
        <tbody>
          {filteredSales.length === 0 ? (
            <tr>
              <td colSpan="5">فروشی یافت نشد.</td>
            </tr>
          ) : (
            filteredSales.map((sale, index) => (
              <tr key={index}>
                <td>{sale.customer}</td>
                <td>{sale.product}</td>
                <td>{sale.quantity}</td>
                <td>{sale.serial || "-"}</td>
                <td>{sale.date}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Sales;