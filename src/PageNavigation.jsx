import { useNavigate } from "react-router-dom";
import "./Pagination.css";


const pages = [
  "/veg",
  "/nonveg",
  "/snacks",
  "/beverages",
  "/cart",
  "/about",
  "/order",   // FIXED
];

function PageNavigation({ currentPage }) {
  const navigate = useNavigate();
  const currentIndex = pages.indexOf(currentPage);

  const goPrev = () => {
    if (currentIndex > 0) navigate(pages[currentIndex - 1]);
  };

  const goNext = () => {
    if (currentIndex < pages.length - 1) navigate(pages[currentIndex + 1]);
  };

  return (
    <div className="pagination-wrapper">
      <button
        className="circle-btn"
        onClick={goPrev}
        disabled={currentIndex === 0}
      >
        ❮
      </button>

      <div className="page-number">
        {currentIndex + 1} / {pages.length}
      </div>

      <button
        className="circle-btn"
        onClick={goNext}
        disabled={currentIndex === pages.length - 1}
      >
        ❯
      </button>
    </div>
  );
}

export default PageNavigation;
