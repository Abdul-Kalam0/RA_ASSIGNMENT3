import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

function CartStatus() {
  const { cart } = useContext(CartContext);

  return (
    <div>
      <p>Total item: {cart.length}</p>
    </div>
  );
}

export default CartStatus;
