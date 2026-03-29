import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import { useInventory } from "./hooks/useInventory";

function App() {
  const inventory = useInventory();

  return (
    <BrowserRouter>
      <nav className="bg-blue-600 text-white p-4 flex gap-6">
        <Link to="/">Dashboard</Link>
        <Link to="/products">จัดการสินค้า</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Dashboard products={inventory.products} />} />
        <Route path="/products" element={<Products {...inventory} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;