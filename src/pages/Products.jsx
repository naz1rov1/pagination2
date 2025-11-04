import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [limit] = useState(12);
  const [skip, setSkip] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`)
      .then((res) => {
        setProducts(res.data.products);
        setTotal(res.data.total);
      })
      .catch((err) => console.log("Xatolik:", err))
      .finally(() => setLoading(false));
  }, [skip]);

  const handleNext = () => {
    if (skip + limit < total) setSkip(skip + limit);
  };

  const handlePrev = () => {
    if (skip - limit >= 0) setSkip(skip - limit);
  };

  return (
    <div className="container">
      <h1>DummyJSON Products</h1>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <>
          <ul className="product-list">
            {products.map((p) => (
              <li key={p.id} className="product-item">
                <Link to={`/products/${p.id}`} className="product-link">
                  <img
                    src={p.thumbnail}
                    alt={p.title}
                    className="product-img"
                  />
                  <div className="product-info">
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <strong>${p.price}</strong>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <div className="pagination">
            <button onClick={handlePrev} disabled={skip === 0}>
              Oldingi
            </button>
            <span>
              Sahifa: {skip / limit + 1} / {Math.ceil(total / limit)}
            </span>
            <button onClick={handleNext} disabled={skip + limit >= total}>
              Keyingi 
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Products;
