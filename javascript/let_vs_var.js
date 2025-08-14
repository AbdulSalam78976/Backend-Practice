
var str='123';
str=123; // ✅ allowed

let s='123';
s=123; // Allowed
console.log(s);
var x = 5;
var x = 10; // ✅ allowed

let y = 5;
// let y = 10; // ❌ SyntaxError: Identifier 'y' has already been declared


function checkScopeDifference() {
  if (true) {
    var varVariable = "I am var";
    let letVariable = "I am let";
    console.log("Inside block:");
    console.log("varVariable:", varVariable); // accessible
    console.log("letVariable:", letVariable); // accessible
  }

  console.log("\nOutside block:");
  console.log("varVariable:", varVariable); // ✅ still accessible
  try {
    console.log("letVariable:", letVariable); // ❌ ReferenceError
  } catch (error) {
    console.log("letVariable: Error -", error.message);
  }
}

checkScopeDifference();

