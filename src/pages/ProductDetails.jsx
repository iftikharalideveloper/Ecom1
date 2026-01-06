import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { productData } from '../data/products';
import { useCart } from '../context/CartContext';
import useDocumentTitle from '../hooks/useDocumentTitle';

const ProductDetails = () => {
  useDocumentTitle('ECOM1 - ProductDetails')
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = productData.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="container text-center mt-5">
        <h2>Product Not Found</h2>
        <Link to="/products" className="btn btn-dark mt-3">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <section className="container mt-5">
      <div className="row">
        <div className="col-md-6">
          <img src={product.image} className="img-fluid rounded" />
        </div>

        <div className="col-md-6">
          <small>{product.category}</small>
          <h1 className="fw-bold">{product.title}</h1>
          <p>{product.description}</p>
          <h3>$ {product.price}</h3>

          <div className="mt-4 d-flex gap-3">
            <button
              className="btn btn-dark"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>

            <Link to="/products" className="btn btn-outline-dark">
              Back to Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
