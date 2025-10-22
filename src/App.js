import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers.jsx";
import Products from "./pages/Products.jsx";
import Sales from "./pages/Sales.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/customers" element={<Customers/>} />
        <Route path="/products" element={<Products/>} />
        <Route path="/sales" element={<Sales/>} />
        </Routes>
    </Router>
  );
}

export default App;