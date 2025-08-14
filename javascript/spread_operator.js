
//Used to expand elements from arrays, objects, or iterables.


const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];//if arr1 is only used here then output will be[1,2,3,4,5,4,5] bcz arr1 will be equal to arr2 but now arr1 is coppied in arr2
arr1.push(4);
arr1.push(5);
console.log(arr2); // [1, 2, 3, 4, 5]

//Spread with Objects
const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 };
console.log(obj2); // { a: 1, b: 2, c: 3 }


//Spread in Function Calls

function sum(a, b, c) {
  return a + b + c;
}

const nums = [1, 2, 3];
console.log(sum(...nums)); // 6
