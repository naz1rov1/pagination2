import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    axios
      .get(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
      })
      .catch((err) => console.log("Xatolik:", err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="loading">Yuklanmoqda...</p>;
  if (!product) return <p>Mahsulot topilmadi</p>;

  return (
    <div className="detail-container">
      <Link to="/" className="back-link">
         Orqaga
      </Link>
      <h2>{product.title}</h2>
      <img src={product.thumbnail} alt={product.title} className="detail-img" />
      <p>{product.description}</p>
      <strong>Narx: ${product.price}</strong>
    </div>
  );
}

export default ProductDetail;
