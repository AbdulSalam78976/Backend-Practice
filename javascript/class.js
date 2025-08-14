class User {
  constructor(name, age, email, phone, socialMedia) {
    this.name = name;
    this.age = age;
    this.email = email;
    this.phone = phone;
    this.socialMedia = socialMedia;
  }

  get getUserInfo() {
    console.log(`Name: ${this.name}`);
    console.log(`Age: ${this.age}`);
    console.log(`Email: ${this.email}`);
    console.log(`Phone: ${this.phone}`);
    console.log(`Social Media: ${this.socialMedia.join(", ")}`);
  }

  set setName(name) {
    this.name = name;
  }
}

const user1 = new User(
  "Abdul Salam",
  21,
  "abdul@example.com",
  "123-456-7890",
  ["Facebook", "Twitter", "LinkedIn"]
);
user1.setName = "Abdul Salam";
user1.getUserInfo; // ✅ Fixed


class Student {
  #name; // private field

  constructor(name = "", age = 0, city = "") {
    this.#name = name; // ✅ access private field properly
    this.age = age;
    this.city = city;
  }

  set setName(name) {
    this.#name = name; // ✅ set private field
  }

  get getName() {
    return this.#name; // ✅ getter for private field
  }
}

const student1 = new Student();
student1.setName = "Abdul Salam"; // ✅ sets #name via setter
student1.age = 21;
student1.city = "Lahore";

console.log(student1.getName); // ✅ access private field via getter
console.log(student1); // shows age and city, but not #name (it's private)



// Base class: Person
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(`Hi, my name is ${this.name} and I am ${this.age} years old.`);
  }

  get getInfo() {
    return `${this.name}, Age: ${this.age}`;
  }

  set setName(newName) {
    this.name = newName;
  }
}

// Derived class: Student inherits from Person
class student extends Person {
  constructor(name, age, studentId, grade) {
    super(name, age); // call constructor of parent class
    this.studentId = studentId;
    this.grade = grade;
  }

  // Override greet method
  greet() {
    console.log(`I am student ${this.name}, my ID is ${this.studentId}, and I'm in grade ${this.grade}.`);
  }
}

// Encapsulation using private field (#)
class BankAccount {
  #balance = 0;

  constructor(owner, accountNumber) {
    this.owner = owner;
    this.accountNumber = accountNumber;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
    }
  }

  withdraw(amount) {
    if (amount <= this.#balance) {
      this.#balance -= amount;
    } else {
      console.log("Insufficient funds");
    }
  }

  getBalance() {
    return this.#balance;
  }
}

// Static method example
class MathHelper {
  static square(num) {
    return num * num;
  }
}

///////////////////////////////////////////
// Using the classes

// Person
const person = new Person("Ali", 30);
person.greet(); // Hi, my name is Ali and I am 30 years old.
console.log(person.getInfo); // Ali, Age: 30
person.setName = "Ahmed";
console.log(person.getInfo); // Ahmed, Age: 30

// Student
const s1= new student("Sara", 20, "S123", "12th Grade");
s1.greet(); // I am student Sara, my ID is S123...

// BankAccount
const account = new BankAccount("Abdul Salam", "AC1001");
account.deposit(5000);
account.withdraw(1000);
console.log(`Balance: ${account.getBalance()}`); // Balance: 4000
account.withdraw(6000); // Insufficient funds

// Static method usage
console.log(MathHelper.square(7)); // 49
