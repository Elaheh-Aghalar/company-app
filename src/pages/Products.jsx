import React, { useState } from "react";
import "./Products.css";

const Products = () => {
  const [products, setProducts] = useState([
    { name: "محصول نمونه ۱", serial: "A123", quantity: 10 },
    { name: "محصول نمونه ۲", serial: "B456", quantity: 5 },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    serial: "",
    quantity: "",
  });

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.serial || !newProduct.quantity) return;

    setProducts([...products, newProduct]);
    setNewProduct({ name: "", serial: "", quantity: "" });
    setShowForm(false);
  };

  return (
    <div className="products-container">
      <div className="products-header">
        <h2>مدیریت محصولات</h2>
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? "بستن فرم" : "افزودن محصول جدید"}
        </button>
      </div>

      {showForm && (
        <form className="product-form" onSubmit={handleAddProduct}>
          <label>نام محصول:</label>
          <input
            type="text"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            required
          />

          <label>کد / سریال:</label>
          <input
            type="text"
            value={newProduct.serial}
            onChange={(e) => setNewProduct({ ...newProduct, serial: e.target.value })}
            required
          />

          <label>تعداد موجودی:</label>
          <input
            type="number"
            value={newProduct.quantity}
            onChange={(e) =>
              setNewProduct({ ...newProduct, quantity: e.target.value })
            }
            required
          />

          <button type="submit" className="submit-btn">
            ذخیره محصول
          </button>
        </form>
      )}

      <table className="products-table">
        <thead>
          <tr>
            <th>نام محصول</th>
            <th>کد / سریال</th>
            <th>تعداد موجودی</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="3">محصولی ثبت نشده است.</td>
            </tr>
          ) : (
            products.map((product, index) => (
              <tr key={index}>
                <td>{product.name}</td>
                <td>{product.serial}</td>
                <td>{product.quantity}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Products;