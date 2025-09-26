import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        {/* 🔹 Navbar */}
        <nav className="bg-indigo-600 text-white px-6 py-4 shadow-md flex justify-between items-center">
          <h1 className="text-2xl font-bold">MyApp Store</h1>
          <div className="space-x-4">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <Link to="/products" className="hover:underline">
              Products
            </Link>
          </div>
        </nav>

        {/* 🔹 Routes */}
        <main className="p-6">
          <Routes>
            <Route
              path="/"
              element={
                <div className="text-center py-20">
                  <h2 className="text-4xl font-bold text-gray-800 mb-4">
                    Welcome to MyApp Store 🚀
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Explore our products and manage them easily
                  </p>
                  <Link
                    to="/products"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg shadow-lg"
                  >
                    View Products
                  </Link>
                </div>
              }
            />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
