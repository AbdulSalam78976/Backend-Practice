
let cart={
    'apple':1,
    'banana':2,
    'orange':3
}

function addToCart(productName) {
    console.log(productName + " was added to the cart");
}
function removeFromCart(productName) {
    console.log(productName + " was removed from the cart");
}
//module.exports=addToCart;  // defualt export

//for exporting more than one function we have to use module.exports like
//named exports
module.exports={
  addToCart,
    removeFromCart,
    cart
}
