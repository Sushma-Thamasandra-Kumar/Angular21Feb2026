let add = function(a, b){
    return a + b;
}

console.log(add(5, 10)); // Output: 15
/*
  arrow function
  1. we can replace function with =>
  2.InCase single line then curly braces is not neeeded and return statement is also not needed
*/
let addArrow = (a,b) => a + b;

console.log(addArrow(5, 10)); // Output: 15

let number = [1, 2, 3, 4, 5];

let even = number.filter((x) => {
    if(x % 2 === 0 ) {
        console.log(x);
        return x;
    }
})

//Create multiple arrow function which takes 2 params and display result in console

let divide = (a,b) => a/b;
console.log(divide(10, 2)); // Output: 5

let multiply = (a,b) => a*b;
console.log(multiply(10, 2)); // Output: 20

let subtract = (a,b) => a-b;
console.log(subtract(10, 2)); // Output: 8

let power = (a, b) => a**b;
console.log(power(2, 3)); // Output: 8

let maximum = (a, b) => a > b ? a : b;
console.log(maximum(10, 20)); // Output: 20

let minimum = (a, b) => a < b ? a : b;
console.log(minimum(10, 20)); // Output: 10

let concatenate = (str1, str2) => str1 + " " + str2;
console.log(concatenate("Hello", "World")); // Output: Hello World