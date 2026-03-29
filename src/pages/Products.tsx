import { useState } from "react";
import type { Product } from "../types";

interface Props {
  products: Product[];
  addProduct: (name: string, price: number, quantity: number) => void;
  updateQuantity: (id: number, delta: number) => void;
  deleteProduct: (id: number) => void;
}

export default function Products({
  products,
  addProduct,
  updateQuantity,
  deleteProduct,
}: Props) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [search, setSearch] = useState("");

  const handleAdd = () => {
    if (!name || !price || !quantity) return;
    addProduct(name, Number(price), Number(quantity));
    setName("");
    setPrice("");
    setQuantity("");
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">จัดการสินค้า</h1>

      {/* ฟอร์มเพิ่มสินค้า */}
      <div className="bg-white border rounded-xl p-6 mb-6 flex gap-3 flex-wrap">
        <input
          className="border rounded px-3 py-2 flex-1"
          placeholder="ชื่อสินค้า"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="border rounded px-3 py-2 w-32"
          placeholder="ราคา"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          className="border rounded px-3 py-2 w-32"
          placeholder="จำนวน"
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={handleAdd}
        >
          เพิ่มสินค้า
        </button>
      </div>

      {/* ช่องค้นหา */}
      <input
        className="border rounded px-3 py-2 mb-4 w-full"
        placeholder="ค้นหาสินค้า..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* รายการสินค้า */}
      <div className="grid gap-3">
        {filtered.map((product) => (
          <div
            key={product.id}
            className={`border rounded-xl p-4 flex items-center justify-between ${
              product.quantity === 0 ? "bg-red-50 border-red-200" : "bg-white"
            }`}
          >
            <div>
              <p className="font-semibold">{product.name}</p>
              <p className="text-sm text-gray-500">
                ราคา: ฿{product.price} | จำนวน: {product.quantity}
              </p>
              {product.quantity === 0 && (
                <span className="text-xs text-red-500 font-medium">สินค้าหมด</span>
              )}
            </div>
            <div className="flex gap-2 items-center">
              <button
                className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                onClick={() => updateQuantity(product.id, 1)}
              >
                +
              </button>
              <button
                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                onClick={() => updateQuantity(product.id, -1)}
              >
                -
              </button>
              <button
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                onClick={() => deleteProduct(product.id)}
              >
                ลบ
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}