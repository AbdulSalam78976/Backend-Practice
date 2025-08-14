// 1. Declare and initialize an array
let fruits = ["apple", "banana", "mango"];
console.log("Initial array:", fruits);

// 2. Access elements by index
console.log("First fruit:", fruits[0]);  // apple
console.log("Last fruit:", fruits[fruits.length - 1]);  // mango

// 3. Modify an element
fruits[1] = "orange";
console.log("After modifying second fruit:", fruits);  // ["apple", "orange", "mango"]

// 4. Add elements
fruits.push("grapes");       // add to end
fruits.unshift("cherry");    // add to start
console.log("After adding elements:", fruits);

// 5. Remove elements
fruits.pop();     // removes last element
fruits.shift();   // removes first element
console.log("After removing elements:", fruits);

// 6. Loop through array
console.log("Loop using for loop:");
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

console.log("Loop using forEach:");
fruits.forEach(function(fruit, index) {
  console.log(`${index}: ${fruit}`);
});

// 7. Use map to transform array
let upperFruits = fruits.map(fruit => fruit.toUpperCase());
console.log("Uppercase fruits:", upperFruits);

// 8. Use filter to get specific items
let longFruits = fruits.filter(fruit => fruit.length > 5);
console.log("Fruits with name length > 5:", longFruits);

// 9. Use reduce to combine values
let totalLetters = fruits.reduce((sum, fruit) => sum + fruit.length, 0);
console.log("Total number of letters in all fruits:", totalLetters);

// 10. Sorting
fruits.sort(); // alphabetical sort
console.log("Sorted fruits:", fruits);

// 11. Check if variable is an array
console.log("Is 'fruits' an array?", Array.isArray(fruits)); // true
