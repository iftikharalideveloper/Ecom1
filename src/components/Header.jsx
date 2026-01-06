import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../css/Header.css'

const Header = () => {
     const { cart } = useCart();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (

        <nav className="navbar navbar-expand-lg sticky-top">
        <div className="container-fluid">
            <a className="navbar-brand" href="#">
                <h4>Sky<em><strong>Face</strong></em>Look</h4>
            </a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto me-5 mb-2 mb-lg-0">
                <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to={'/'}>Home</Link>
                </li>
                <li className="nav-item">
                <Link className="nav-link" aria-current="page" to={'/products'}>Products</Link>
                </li>
                <li className="nav-item">
                <Link className="nav-link" aria-current="page" to={'/services'}>Services</Link>
                </li>
                <li className="nav-item">
                <Link className="nav-link" aria-current="page" to={'/about'}>About</Link>
                </li>
                <li className="nav-item">
                <Link className="nav-link" aria-current="page" to={'/contact'}>Contact</Link>
                </li>

                 <li className="nav-item">
              <Link className="nav-link position-relative" to="/cart">
                Cart
                {totalItems > 0 && (
                    <span className="badge bg-danger ms-2">
                    {totalItems}
                    </span>
                )}
                </Link>

            </li>
                
            </ul>
            </div>
        </div>
        </nav>
  );
}

export default Header;
