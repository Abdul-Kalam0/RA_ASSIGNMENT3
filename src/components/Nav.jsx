import React from "react";
import { Link } from "react-router-dom";
import CartStatus from "./CartStatus";

function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-gray bg-gray px-4">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          🛒 React Shop
        </Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Products
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/cart">
                Cart
              </Link>
            </li>
          </ul>
        </div>
        <CartStatus />
      </div>
    </nav>
  );
}

export default Navbar;
