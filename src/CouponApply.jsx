import { useState } from "react";
import { useDispatch } from "react-redux";
import { applyCoupon } from "./Store";

function CouponApply() {
  const [input, setInput] = useState("");  
  const dispatch = useDispatch();

  const handleApply = () => {
    dispatch(applyCoupon(input));
  };

  return (
    <>  
      <input
        type="text"
        className="form-control mb-2" 
        placeholder="Enter Coupon"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button className="btn btn-primary" onClick={handleApply}> {}
        Apply Coupon
      </button>
    </>
  );
}

export default CouponApply;
