export const cart = [];
export function addToCart(productId)
{
  let matchingItem;

      cart.forEach((cartTime) => {
        if (productId === cartTime.productId) {
          matchingItem = cartTime;
        }
      });

      if (matchingItem) {
        matchingItem.quantity += 1;
      } else {
        cart.push({
          productId: productId,
          quantity: 1
        });
      }
}