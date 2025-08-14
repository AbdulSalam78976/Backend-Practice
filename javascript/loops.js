var product = 1;

var array = [
  [1, 2],        // array[0]
  [3, 4, 5],     // array[1]
  [6, 7, 8, 9]   // array[2]
];

for (var i = 0; i < array.length; i++) {
  for (var j = 0; j < array[i].length; j++) {
    product *= array[i][j];         // Multiply product with each element
              // Print running product
  }
  console.log(product); 
  product = 1;
}


console.log(Math.floor(Math.random()*100)); // Math.max(1, 2, 3);

var str='123';
console.log(parseInt(str));