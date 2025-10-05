// On the Cart page:
// Display all products added to the cart with their details.
// Show a message if the cart is empty.
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

function Cart() {
  const { cart } = useContext(CartContext);
  console.log(cart);

  return (
    <div>
      {cart.length > 0 &&
        cart.map((prod) => (
          <div>
            <p>Name: {prod.name}</p>
            <p>Price: ₹{prod.price}</p>
          </div>
        ))}
    </div>
  );
}

export default Cart;
