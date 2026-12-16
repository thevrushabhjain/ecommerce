import logoWhite from '../assets/images/logo-white.png'
import mobileLogoWhite from '../assets/images/mobile-logo-white.png'
import searchIcon from '../assets/images/icons/search-icon.png'
import cartIcon from '../assets/images/icons/cart-icon.png'
import { useEffect, useState } from 'react'
import { NavLink, useNavigate, useSearchParams } from 'react-router'
import './header.css'

export function Header({cart}){
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const [searchText, setSearchText] = useState(search);

  useEffect(() => {
    setSearchText(search);
  }, [search]);

  function searchProducts() {
    const query = searchText.trim();
    navigate(query ? `/?search=${encodeURIComponent(query)}` : "/");
  }

  let totalQuantity = 0;
  cart.forEach((cartItem)=>{
    totalQuantity += cartItem.quantity;
  });

    return (
    <>    
    <div className="header">
    <div className="left-section">
        <NavLink to="/" className="header-link">
        <img className="logo"
            src={logoWhite} />
        <img className="mobile-logo"
            src={mobileLogoWhite} />
        </NavLink>
    </div>
          <div className="middle-section">
        <input
          className="search-bar"
          type="text"
          placeholder="Search"
          aria-label="Search"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <button
          type="button"
          className="search-button"
          aria-label="Search"
          onClick={searchProducts}
        >
          <img className="search-icon" src={searchIcon} alt="" />
        </button>
      </div>

      <div className="right-section">
        <NavLink className="orders-link header-link" to="/orders">

          <span className="orders-text">Orders</span>
        </NavLink>

        <NavLink className="cart-link header-link" to="/checkout">
          <img className="cart-icon" src={cartIcon} />
          <div className="cart-quantity">{totalQuantity}</div>
          <div className="cart-text">Cart</div>
        </NavLink>
      </div>
    </div>
    </>
    );
}