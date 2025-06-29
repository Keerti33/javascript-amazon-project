import {cart} from '../../data/cart.js';
import {getProduct} from '../../data/products.js';
import {getDeliveryOption} from '../../data/deliveryOptions.js';
import {formatCurrency} from '../utils/money.js';


export function renderCheckoutHeader(){
    let Totalitems = 0 ;
cart.forEach((cartItem) => {
   
     
    Totalitems += cartItem.quantity;
    console.log(Totalitems);
   
  });
   const headerSummaryHTML = `
    <div class="header-content">
        <div class="checkout-header-left-section">
          <a href="amazon.html">
            <img class="amazon-logo" src="images/amazon-logo.png">
            <img class="amazon-mobile-logo" src="images/amazon-mobile-logo.png">
          </a>
        </div>

        <div class="checkout-header-middle-section">
          Checkout (<a class="return-to-home-link js-return-to-home-link"
            href="amazon.html">${Totalitems}</a>)
        </div>

        <div class="checkout-header-right-section">
          <img src="images/icons/checkout-lock-icon.png">
        </div>
      </div>`;
     document.querySelector('.js-checkout-header')
    .innerHTML = headerSummaryHTML;
}