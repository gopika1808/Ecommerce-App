import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Product not found');
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, Number(qty));
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (error) return <div className="container"><p className="error">{error}</p></div>;
  if (!product) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container product-detail">
      <button className="back-link" onClick={() => navigate(-1)}>&larr; Back</button>
      <div className="product-detail-grid">
        <img src={product.image} alt={product.name} />
        <div>
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="price">${product.price.toFixed(2)}</p>
          <p>{product.description}</p>
          <p className={product.countInStock === 0 ? 'error' : 'in-stock'}>
            {product.countInStock === 0 ? 'Out of stock' : `${product.countInStock} units in stock`}
          </p>

          {product.countInStock > 0 && (
            <div className="add-to-cart-row">
              <select value={qty} onChange={(e) => setQty(e.target.value)}>
                {[...Array(Math.min(product.countInStock, 10)).keys()].map((x) => (
                  <option key={x + 1} value={x + 1}>{x + 1}</option>
                ))}
              </select>
              <button onClick={handleAddToCart}>{added ? 'Added!' : 'Add to Cart'}</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
