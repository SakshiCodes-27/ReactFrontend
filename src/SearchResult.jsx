import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import "./SearchResult.css";

const SearchResult= () => {
  const location = useLocation();
  const { query } = location.state || { query: "" };

  const dishes = useSelector((state) => state.dishes.items || []);
  const results = dishes.filter((dish) =>
    dish.name.toLowerCase().includes(query.toLowerCase())
  );

  // Plain alert if no results
  useEffect(() => {
    if (results.length === 0) {
      alert(`Sorry, "${query}" is not available.`);
    }
  }, [results, query]);

  return (
    <div className="search-result-page">
      <h2>Search Results for "{query}"</h2>
      <div className="search-results-container">
        {results.map((dish) => (
          <div key={dish.id} className="search-result-card">
            <h4>{dish.name}</h4>
            <p>{dish.description}</p>
          </div>
        ))}
      </div>
      {results.length === 0 && <p className="not-found-text">No dishes found.</p>}
    </div>
  );
};

export default SearchResult;
