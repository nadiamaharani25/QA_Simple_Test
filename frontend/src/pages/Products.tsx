import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 

export interface Product {
  id: number;
  name: string;
  price: number;
  image_url?: string;
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [loading, setLoading] = useState(true);

  // 🔹 Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  const navigate = useNavigate(); 

  // Fetch products
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/products")
      .then((res) => {
        const items = Array.isArray(res.data) ? res.data : res.data.data;
        setProducts(items);
        setFilteredProducts(items);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  // Search & Filter
  useEffect(() => {
    let data = [...products];

    if (search) {
      data = data.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (minPrice) {
      data = data.filter((p) => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      data = data.filter((p) => p.price <= Number(maxPrice));
    }

    setFilteredProducts(data);
    setCurrentPage(1);
  }, [search, minPrice, maxPrice, products]);

  // Add new product
  const addProduct = async () => {
    if (!name || !price) return;
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", price);
      if (file) {
        formData.append("image", file);
      }

      const res = await axios.post("http://localhost:4000/api/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setProducts([...products, res.data]);
      setName("");
      setPrice("");
      setFile(null);
    } catch (err) {
      console.error("❌ Error adding product:", err);
    }
  };

  // Pagination logic
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <h2 className="text-4xl font-extrabold text-indigo-700 text-center">
        🛒 My Products
      </h2>

      {/* 🔎 Search & Filter Section */}
      <div className="bg-white p-6 rounded-xl shadow flex flex-col md:flex-row gap-4">
        <input
          type="text"
          className="border p-3 rounded flex-1"
          placeholder="Search product by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="number"
          className="border p-3 rounded w-32"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
        <input
          type="number"
          className="border p-3 rounded w-32"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      {/* 🔹 Products */}
      {loading ? (
        <p className="text-center text-gray-500">Loading products...</p>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-1 p-6"
              >
                {/* ✅ klik gambar => detail product */}
                <img
                  src={
                    p.image_url
                      ? p.image_url.startsWith("http")
                        ? p.image_url
                        : `http://localhost:4000${p.image_url.replace(/\\/g, "/")}`
                      : "https://via.placeholder.com/200x150?text=No+Image"
                  }
                  alt={p.name}
                  className="w-full h-40 object-cover rounded-lg mb-3 cursor-pointer"
                  onClick={() => navigate(`/product/${p.id}`)}
                />

                <h3 className="text-xl font-bold text-gray-800">{p.name}</h3>
                <p className="text-gray-500 mt-2">
                  Rp {p.price.toLocaleString("id-ID")}
                </p>

                {/* ✅ klik Detail Product = detail */}
                <button
                  onClick={() => navigate(`/product/${p.id}`)}
                  className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow cursor-pointer"
                >
                  Detail Product
                </button>
              </div>
            ))}
          </div>

          {/* 🔹 Pagination Controls */}
          <div className="flex justify-center mt-6 gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
            >
              ⬅ Prev
            </button>
            <span className="px-4 py-2 font-bold">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
            >
              Next ➡
            </button>
          </div>
        </>
      )}

      {/* ➕ Add Product Form */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 rounded-2xl shadow-xl text-white">
        <h3 className="text-2xl font-semibold mb-4">➕ Add New Product</h3>
        <div className="flex flex-col md:flex-row gap-4">
          <input
            className="border p-3 rounded flex-1 text-black"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Product name"
          />
          <input
            className="border p-3 rounded flex-1 text-black"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price"
            type="number"
          />
          <input
            type="file"
            className="border p-3 rounded flex-1 bg-white text-black cursor-pointer"
            onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
          />
          <button
            onClick={addProduct}
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-6 py-3 rounded-lg shadow-md cursor-pointer"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

