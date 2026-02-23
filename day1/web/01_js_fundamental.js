/*
Variable
string
array
object,
function
*/

/* variable : container which contains some information
 we can either use var, let, const to declare a variable

 string 
 set of charcters enclosed in single or double quotes

array 
 we use arrays to store multiple values in a single variable
 Array indexing starts from 0
 we use square brackets [] to access the elements of an array

 exple : let arr = [1,2,3,4,5]
 arr[0] => 1

 object 
  contains Key value pairs,
  propertes and methods
  we use curly braces {} to define an object
    exple : let family = {
    father : "John",
    mother : "Jane",
    brother : "Jack",
    grandFamily : function() {
        return "Grand Family";
    }

 
function 
    a block of code which performs a specific task

JSON
    JavaScript Object Notation
    a lightweight data-interchange format
    easy for humans to read and write
    easy for machines to parse and generate

    example :
 let person = {
    name: "John",
    age: 30,
    city: "New York"
};
    


 */

let name = "John Doe";
console.log(name);

let arr = [1, 2, 3, 4, 5];
console.log(arr[0]); // Output: 1
let family = {
    father: "John",
    mother: "Jane",
    brother: "Jack",
    grandFamily: function() {
        return "Grand Family";
    }
};
console.log(family); // Output: John
console.log(family.grandFamily()); // Output: Grand Family

function add(a, b){
 return a + b;
}

console.log(add(8,8)); // Output: 1

let famil = {
    father: "John",
    mother: "Jane",
}
let number ={
    "one": 1,
    "two": 2,
    "three": 3
}
let person = {
    number,
    famil
}
console.log(person);
let mixedArray = [1, "two", {three: 3}, [4, 5]];
console.log(mixedArray);
