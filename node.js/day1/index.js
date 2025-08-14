const {addToCart, removeFromCart,cart} = require("./cartModule");
//import {addToCart, removeFromCart,cart} from "./cartModule.js";
addToCart("apple");
removeFromCart("apple");
console.log(cart);
console.log("hello world");