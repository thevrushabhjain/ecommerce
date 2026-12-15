import logo from '../../assets/images/logo.png'
import mobileLogo from '../../assets/images/mobile-logo.png'
import checkoutLockIcon from '../../assets/images/icons/checkout-lock-icon.png'

import './CheckOut.css'
import './CheckOutHeader.css'
import { Link } from 'react-router';


export function CheckOutHeader({ cart }) {
  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

    return (
    <>        
    <div className="checkout-header">
      <div className="header-content">
        <div className="checkout-header-left-section">
          <Link to="/">
            <img className="logo" src={logo} />
            <img className="mobile-logo" src={mobileLogo} />
          </Link>
        </div>

        <div className="checkout-header-middle-section">
          Checkout (<Link className="return-to-home-link"
            to="/">{totalQuantity} {totalQuantity === 1 ? "item" : "items"}</Link>)
        </div>

        <div className="checkout-header-right-section">
          <img src={checkoutLockIcon} />
        </div>
      </div>
    </div>
   </>
    );
}