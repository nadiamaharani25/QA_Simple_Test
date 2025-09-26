import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

interface Product {
  id: number;
  name: string;
  price: number;
  image_url?: string;
  description?: string;
}

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:4000/api/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Error fetching product:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!product) return <p className="text-center mt-10">Product not found</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Link to="/products" className="text-blue-500 hover:underline cursor-pointer">
        ⬅ Back to Products
      </Link>

      <div className="bg-white rounded-2xl shadow-lg p-6 mt-4">
        <img
          src={
            product.image_url
              ? product.image_url.startsWith("http")
                ? product.image_url
                : `http://localhost:4000${product.image_url.replace(/\\/g, "/")}`
              : "https://via.placeholder.com/400x250?text=No+Image"
          }
          alt={product.name}
          className="w-full h-60 object-cover rounded-lg mb-4"
        />

        <h2 className="text-2xl font-bold">{product.name}</h2>
        <p className="text-gray-600 mt-2">
          Rp {product.price.toLocaleString("id-ID")}
        </p>
        <p className="mt-4 text-gray-700">
          {product.description || "No description available."}
        </p>

        <button className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-lg shadow font-bold">
          Buy Now
        </button>
      </div>
    </div>
  );
}
