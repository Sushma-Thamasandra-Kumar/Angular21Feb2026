/*

let : Block scope variable declaration
     cannot redeclare the same variable in the same scope
     update the value of a variable

const : Block scope variable declaration
        cannot redeclare the same variable in the same scope
        cannot update the value of a variable
        must be initialized at the time of declaration
*/
let userName = "Sushma";
console.log(userName); // Output: Sushma

if(userName) {
   // let address = "Kathmandu";
}
//console.log(address); // Output: ReferenceError: address is not defined

const family = {
    father: "John",
    mother: "Jane",
    brother: "Jack"
};
console.log(family); // Output: { father: 'John', mother: 'Jane', brother: 'Jack' }
//update
family.father = "Michael";
console.log(family); // Output: { father: 'Michael', mother: 'Jane', brother: 'Jack' }
//redeclare
//family = {father: "Michael", mother: "Jane", brother: "Jack"}; // Output: TypeError: Assignment to constant variable.
