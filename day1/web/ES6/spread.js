/*
Spread Operator
Rest of the items 
Array Destructuring
Object Destructuring
*/

let numbers = [1, 2, 3, 4, 5];
//array destructuring
let [a, b, c, ...rest] = numbers;
console.log(a);
console.log(rest);


//Oject reference
let obj1 = { name: "John", age: 30 };
let obj2 = obj1;
obj2.name = "Jane";
console.log(obj1.name); // Output: Jane
console.log(obj2.name); // Output: Jane

//copy clone of an object
let obj3 = { name: "John", age: 30 };
let obj4 = { ...obj3 };
obj4.name = "Jane";
console.log(obj3.name); // Output: John
console.log(obj4.name); // Output: Jane