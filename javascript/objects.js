// 1. Object Literal
const student = {
  name: "Ali",
  age: 20,
  isEnrolled: true,
  courses: ["Math", "Physics"],
  
  // 2. Method using `this`
  greet() {
    console.log("Hi, my name is " + this.name);
  }
};
//method to add new properties
student["address"] = "Lahore";
//or
student.id = 1;

//method to remove properties
delete student.isEnrolled;

//method to check if object has a specific property
console.log(student.hasOwnProperty("Id"));

//method to make sure that an object does not change
/*
  Object.freeze() to make the student object immutable. That means you cannot add, remove, or change properties of the student object itself.

However, freezing is shallow, meaning it only applies to the top-level properties, not to nested objects or arrays. 
 */
const student = Object.freeze({
  name: "Ali",
  age: 20,
  isEnrolled: true,
  courses: ["Math", "Physics"],
  greet() {
    console.log("Hi, my name is " + this.name);
  }
  //or
  //greet: function() {
  //  console.log("Hi, my name is " + this.name);
  //}
});

//now it will throw an error
try {
  student.name = "Sara";
} catch (error) {
  console.log(error); // TypeError: Cannot assign to read only property 'name' of object '#<Object>'
}
student.name = "Sara";

student.greet(); // Hi, my name is Ali

// 3. Access properties
console.log(student.age);          // 20
console.log(student["isEnrolled"]); // true

// 4. Modify and add properties
student.age = 21;
student.grade = "A";
console.log(student);

// 5. Loop through object properties
for (let key in student) {
  console.log(key + " => " + student[key]);
}

// 6. Object inside object
const teacher = {
  name: "Ms. Sara",
  subject: "Chemistry",
  address: {
    city: "Lahore",
    zip: 54000
  }
};

console.log(teacher.address.city); // Lahore

// 7. Constructor function
function Car(brand, model, year) {
  this.brand = brand;
  this.model = model;
  this.year = year;

  this.info = function () {
    return `${this.brand} ${this.model} (${this.year})`;
  };
}

const car1 = new Car("Toyota", "Corolla", 2020);
console.log(car1.info()); // Toyota Corolla (2020)

// 8. ES6 Class
class Animal {
  constructor(name, type) {
    this.name = name;
    this.type = type;
  }

  speak() {
    console.log(`${this.name} is a ${this.type}`);
  }
}

const dog = new Animal("Rex", "Dog");
dog.speak(); // Rex is a Dog




// Array of student objects
const students = [
  {
    name: "Abdul Salam",
    age: 21,
    city: "Rawalpindi"
  },
  {
    name: "Ali Raza",
    age: 22,
    city: "Lahore"
  },
  {
    name: "Sara Khan",
    age: 20,
    city: "Islamabad"
  }
];

console.log(students[0].city);

// Loop through the array and print each student's details
students.forEach((student, index) => {
  console.log(`Student ${index + 1}:`);
  console.log(`Name: ${student.name}`);
  console.log(`Age: ${student.age}`);
  console.log(`City: ${student.city}`);
  console.log('------------------');
});


const user = {
  name: "Abdul Salam",
  age: 21,
  contact: {
    email: "abdul@example.com",
    phone: "123-456-7890",
    socialMedia: ["Facebook", "Twitter", "LinkedIn"]
  }
};
user.contact.socialMedia.push("Instagram");
//or

console.log(user["contact"]["socialMedia"][2]);


//creating constructor function
function User(name, age, email, phone, socialMedia) {
  this.name = name;
  this.age = age;
  this.email = email;
  this.phone = phone;
  this.socialMedia = socialMedia;
}

const user1 = new User("Abdul Salam", 21, "abdul@example.com", "123-456-7890", ["Facebook", "Twitter", "LinkedIn"]);
console.log(user1);