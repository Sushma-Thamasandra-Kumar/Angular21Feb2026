// //ES5 code
// function Person(name, surname, age) 
// {  //constructor function -- this is instance of a class
//     this.name = name;
//     this.surname = surname;
//     this.age = age;
// }

// //Object.prototype.name = value

// Person.prototype.getFullName = function() {
//     return this.name + " " + this.surname;
// }

// Person.older = function(person1, person2) {
//     return person1.age > person2.age ? person1 : person2;
// }

// const person1 = new Person("Sushma", "T K", 25);
// const person2 = new Person("John", "Doe", 30);
// console.log(person1); // Output: Person { name: 'Sushma', surname: 'T K', age: 25 }


// console.log(person1.getFullName()); // Output: Sushma T K
// console.log(Person.older(person1, person2)); // Output: Person { name: 'John', surname: 'Doe', age: 30 }




// //ES6 code
// class Person {
//     constructor(name, surname, age) { //constructor function -- this is instance of a class
//         this.name = name;
//         this.surname = surname;
//         this.age = age;
//     }
//     getFullName() {
//         return this.name + " " + this.surname;
//     }   
//     static older(person1, person2) {
//         return person1.age > person2.age ? person1 : person2;
//     }
// }

// const person3 = new Person("Sushma", "T K", 25);
// const person4 = new Person("John", "Doe", 30);
// console.log(person3); // Output: Person { name: 'Sushma', surname: 'T K', age: 25 }
// console.log(person3.getFullName()); // Output: Sushma T K
// console.log(Person.older(person3, person4)); // Output: Person { name: 'John', surname: 'Doe', age: 30 }    


// /*
// oops 
// Inheritance - whenever a class aqcuries the properties and methods of another class then it is called inheritance
//     1. single inheritance - when a class inherits from another class
//     2. multilevel inheritance - when a class inherits from another class which is also inherited from another class
//     3. hierarchical inheritance - when multiple classes inherit from a single class
//     4. multiple inheritance - when a class inherits from multiple classes
    
//     //example of single inheritance
//     class Animal {
//         constructor(name) {
//             this.name = name;
//         }               
//         eat() {
//             console.log(this.name + " is eating");
//         }
//         }
//     class Dog extends Animal {
//     constructor(name, breed) {
//         super(name); //call the constructor of the parent class
//         this.breed = breed;
//     }   
//     bark() {
//         console.log(this.name + " is barking");
//     }
//     }

//     const dog1 = new Dog("Buddy", "Golden Retriever");
//     console.log(dog1);
//     dog1.eat(); // Output: Buddy is eating
//     dog1.bark(); // Output: Buddy is barking    
// */

    class Car {
      constructor(color , speed) {
      this.color = color;
      this.speed = speed;
      }
      move(speed){
        this.speed = speed;
        console.log(`The ${this.color} car is moving at ${this.speed} km/h`);
      }
    }
    //create objectand call the method
    const myCar = new Car("red",60);
    console.log(myCar); // Output: Car { color: 'red', speed: 0 }
    console.log(myCar.color); // Output: red
    console.log(myCar.speed); // Output: 0
    myCar.move(60); // Output: The red car is moving at 60 km/h

    //example of inheritance
  // Book class
class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    read() {
        console.log(`Reading "${this.title}" by ${this.author}`);
    }
}

const myBook = new Book("JavaScript Guide", "John Doe");
console.log(myBook.title);   // JavaScript Guide
myBook.read();               // Reading "JavaScript Guide" by John Doe

// BankAccount class
class BankAccount {
    constructor(accountHolder, balance) {
        this.accountHolder = accountHolder;
        this.balance = balance;
    }
    deposit(amount) {
        this.balance += amount;
        console.log(`Deposited ${amount}. New balance: ${this.balance}`);
    }
    withdraw(amount) {
        this.balance -= amount;
        console.log(`Withdrawn ${amount}. New balance: ${this.balance}`);
    }
}

const account = new BankAccount("Sushma", 1000);
account.deposit(500);   // Deposited 500. New balance: 1500
account.withdraw(200);  // Withdrawn 200. New balance: 1300

// Rectangle class
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    area() {
        return this.width * this.height;
    }
    perimeter() {
        return 2 * (this.width + this.height);
    }
}

const rect = new Rectangle(10, 5);
console.log("Area:", rect.area());           // Area: 50
console.log("Perimeter:", rect.perimeter()); // Perimeter: 30