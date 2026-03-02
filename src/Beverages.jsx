import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchBeverageProducts } from "./Store.js";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Beverages.css";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

function Beverages() {
  const dispatch = useDispatch();

  const beverageItems = useSelector(
    (state) => state.beverage.beverageItems
  );

  // 🔹 Pagination state
  const itemsPerPage = 4;
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(fetchBeverageProducts());
  }, [dispatch]);

  // 🔹 Pagination logic
  const totalPages = Math.ceil(beverageItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = beverageItems.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <>
      <h2 className="text-center mt-3 mb-4">Beverages Section</h2>

      <div className="container">
        <div className="row">
          {currentItems.map((item, index) => (
            <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={index}>
              <div className="card beverage-card">
                <img
                  src={item.img}
                  className="beverage-img"
                  alt={item.name}
                />
                <div className="card-body">
                  <h5 className="card-title">{item.name}</h5>
                  <p className="desc">{item.desc}</p>
                  <p className="price">₹{item.price}</p>

                  <button
                    className="btn add-btn"
                    onClick={() => {
                      dispatch(addToCart(item));
                      toast.success(`${item.name} added to cart`);
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔹 Pagination */}
      {totalPages > 1 && (
        <div className="pagination-wrapper">
          <button
            className="circle-btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
          >
            ←
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={`circle-btn ${
                currentPage === i + 1 ? "active" : ""
              }`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            className="circle-btn"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
          >
            →
          </button>
        </div>
      )}
    </>
  );
}

export default Beverages;




























