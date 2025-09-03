import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProduct } from "../lib/api";
import Spinner from "../components/Spinner";

function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct(id).then((data) => setProduct(data));
  }, [id]);

  if (!product) return <Spinner />;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">{product.name}</h2>
      <p className="text-gray-600">₹{product.price}</p>
      <p className="mt-2">{product.description}</p>
      <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded">
        Add to Cart
      </button>
    </div>
  );
}

export default Product;

