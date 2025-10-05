// On the ProductListing page:
// Display a list of products with their names, prices, and an "Add to Cart" button.
// When a product is added, it should be reflected in the cart.

import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

const products = [
  { id: 1, name: "Laptop", price: 80000 },
  { id: 2, name: "Headphones", price: 3000 },
  { id: 3, name: "Keyboard", price: 1500 },
];

function ProductListing() {
  const { addToCart } = useContext(CartContext);

  return (
    <div>
      {products.map((prod) => (
        <div key={prod.id}>
          <p>Name: {prod.name}</p>
          <p>Price: ₹{prod.price}</p>
          <button onClick={() => addToCart(prod)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default ProductListing;
