import { useDispatch } from "react-redux";
import { addToCart } from "./Store";

function Product({ item }) {
  const dispatch = useDispatch();

  return (
    <div>
      <h3>{item.name}</h3>
      <p>₹{item.price}</p>

      <button onClick={() => dispatch(addToCart(item))}>
        Add to Cart
      </button>
    </div>
  );
}

export default Product;
