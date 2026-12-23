import { useEffect, useState } from "react";
import { FiCheck, FiShoppingCart } from "react-icons/fi";
import Button from "./Button";
import { useCart } from "../../context/CartContext";

export default function AddToCartButton({ slug, quantity = 1, size = "md", className = "" }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return undefined;
    const timer = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <Button
      size={size}
      className={className}
      onClick={() => {
        addItem(slug, quantity);
        setAdded(true);
      }}
    >
      {added ? (
        <>
          <FiCheck className="h-4 w-4" /> Added
        </>
      ) : (
        <>
          <FiShoppingCart className="h-4 w-4" /> Add to cart
        </>
      )}
    </Button>
  );
}
