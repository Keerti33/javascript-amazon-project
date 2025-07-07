import {renderCheckoutHeader} from "./checkout/checkoutHeader.js";
import { renderOrderSummary } from "./checkout/orderSummary.js";
import {renderPaymentSummary} from "./checkout/paymentSummary.js"
import {loadProducts , loadProductsFetch} from '../data/products.js';
import { loadCart } from "../data/cart.js"; 
//import '../data/cart-class.js'
//import '../data/backend-practise.js' ;

async function loadPage() {
    try {
        // throw 'error1';
        await loadProductsFetch();
        await  new Promise((resolve , reject) => {
        loadCart(() => {
            // reject('error3') ;
        resolve('value3') ;
        });
    });

    } catch (error) {
      console.log('Unexpected error. Please try again later.');   
    }
  

  await loadProductsFetch();
  await  new Promise((resolve) => {
        loadCart(() => {
        resolve() ;
        });
    });
    renderOrderSummary() ;
    renderPaymentSummary() ;
    renderCheckoutHeader() ;
}
loadPage();

/*
Promise.all([
   loadProductsFetch(),
    new Promise((resolve) => {
        loadCart(() => {
        resolve('value2') ;
        });
    })

    ]).then((values) => {
    console.log(values[0]); // 'value1'
    console.log(values[1]); // 'value2'
    
    renderCheckoutHeader() ;
    renderOrderSummary() ;
    renderPaymentSummary() ;
    });*/ 


/*new Promise((resolve) => {
   
   loadProducts(() => {
     
     resolve('value1') ;
   });

}).then((value) => {
console.log(value) ; // 'value1'

   return new Promise((resolve) => {
     loadCart(() => {
       resolve() ;
     });
   });

}).then(() => {
   renderCheckoutHeader() 
   renderOrderSummary() ;
   renderPaymentSummary() ;
});
*/
/*loadProducts(() => {
loadCart(() => {
    renderOrderSummary();
    renderPaymentSummary();
});

});*/
/*renderCheckoutHeader();*/

