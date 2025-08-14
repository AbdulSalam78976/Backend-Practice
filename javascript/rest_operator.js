
//Used to collect multiple elements into an array or object.

function greet(name, ...messages) {
  console.log("Name:", name);
  console.log("Messages:", messages);
}

greet("Ali", "Hello", "How are you?", "Welcome!");
// Name: Ali
// Messages: [ 'Hello', 'How are you?', 'Welcome!' ]


//Rest in Object Destructuring

const user = {
  name: "Abdul",
  age: 21,
  city: "Lahore"
};

const { name, ...restInfo } = user;
console.log(name); // Abdul
console.log(restInfo); // { age: 21, city: "Lahore" }

//Rest in Array Destructuring
const [first, second, ...others] = [10, 20, 30, 40, 50];
console.log(first); // 10
console.log(second); // 20
console.log(others); // [30, 40, 50]


//🔁 Equivalent Manual Code:

// const arr = [10, 20, 30, 40, 50];
// const first = arr[0];
// const second = arr[1];
// const others = arr.slice(2);