import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="border rounded-lg p-4 shadow bg-white">
      <h3 className="font-semibold text-lg">{product.name}</h3>
      <p className="text-gray-600">₹{product.price}</p>
      <Link
        to={`/product/${product.id}`}
        className="mt-2 inline-block bg-blue-600 text-white px-3 py-1 rounded"
      >
        View
      </Link>
    </div>
  );
}

export default ProductCard;

